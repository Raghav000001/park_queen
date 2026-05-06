import mongoose from "mongoose";
import { validate as validateKey } from "uuid";
import { badRequest , notFound} from "../errors/app.errors.ts";
import { generateIdempotencykey } from "../helpers/generate_idempotencykey.ts";
import { serverConfig } from "../config/index.ts";
import type { CreateBookingDto } from "../dto/booking.dto.ts";
import { redlock } from "../config/redis.config.ts";
import {
  createBooking,
  createIdempotencyKey,
  findIdempotencyKeyByClientKey,
  findIdempotencyKeyByFinalizationKey,  
  claimIdempotencyKey,
  updateBookingStatus,
  getBookingById,
} from "../repositories/booking.repositories.ts";

export async function createBookingService(
  bookingInput: CreateBookingDto,
  clientIdempotencyKey: string
) {
  if (!validateKey(clientIdempotencyKey)) {
    throw new badRequest("Idempotency-Key must be a valid UUID v4");
  }

  const resource = `lock:booking:room:${bookingInput.roomNumber}`;
  const lock = await redlock.acquire([resource], serverConfig.lockTTL).catch(() => {
    throw new badRequest("Room is currently being booked, please retry in a moment");
  });

  const session = await mongoose.startSession();
  let result: any;

  try {
    await session.withTransaction(async () => {
      const existing = await findIdempotencyKeyByClientKey(clientIdempotencyKey, session);
      if (existing) {
        result = { ...existing.cachedResponse, cached: true };
        return;
      }

      const booking = await createBooking(bookingInput, session);
      const finalizationKey = await generateIdempotencykey();

      const cachedResponse = {
        bookingId: booking._id,
        finalizationKey,
      };

      await createIdempotencyKey(
        {
          key:            finalizationKey,
          clientKey:      clientIdempotencyKey,
          finalized:      false,
          bookingId:      booking._id,
          cachedResponse,
        },
        session
      );

      result = { ...cachedResponse, cached: false };
    });
  } finally {
    await session.endSession();
    await lock.release(); 
  }

  return result;
}

export async function finalizeBookingService(finalizationKey: string) {
  if (!validateKey(finalizationKey)) {
    throw new badRequest("Finalization key must be a valid UUID v4");
  }

  const session = await mongoose.startSession();
  let result: any;

  try {
    await session.withTransaction(async () => {
      const keyData = await claimIdempotencyKey(finalizationKey, session);

      if (!keyData) {
        const existing = await findIdempotencyKeyByFinalizationKey(finalizationKey, session);

        if (!existing) {
          throw new notFound("Finalization key not found");
        }

        const booking = await getBookingById(existing.bookingId.toString());
        result = { booking, cached: true };
        return;
      }
      const booking = await updateBookingStatus(keyData.bookingId, "CONFIRMED", session);
      result = { booking, cached: false };
    });
  } finally {
    await session.endSession();
  }

  return result;
}

export async function cancelBookingService(bookingId: string) {
  const booking = await getBookingById(bookingId);

  if (!booking) {
    throw new notFound("Booking not found");
  }

  if (booking.bookingStatus === "CANCELLED") {
    throw new badRequest("Booking is already cancelled");
  }

  const now = new Date();
  const bookingCreatedAt = new Date(booking.createdAt || booking._id.getTimestamp()); 
  const checkInTime = new Date(booking.checkIn);

  const twentyFourHoursInMs = 24 * 60 * 60 * 1000;

  // Rule 1: Booking must be cancelled within 24 hours of creation
  const timeSinceCreation = now.getTime() - bookingCreatedAt.getTime();
  if (timeSinceCreation > twentyFourHoursInMs) {
    throw new badRequest(
      "Cancellation failed: Booking can only be cancelled within 24 hours of creation."
    );
  }

  // Rule 2: Conflict Check - If check-in is within 24 hours from NOW, block cancellation
  const timeUntilCheckIn = checkInTime.getTime() - now.getTime();
  if (timeUntilCheckIn < twentyFourHoursInMs) {
    throw new badRequest(
      "Cancellation failed: Cannot cancel booking if check-in is within 24 hours."
    );
  }

  // Proceed with cancellation
  const session = await mongoose.startSession();
  let result: any;

  try {
    await session.withTransaction(async () => {
      result = await updateBookingStatus(
        new mongoose.Types.ObjectId(bookingId),
        "CANCELLED",
        session
      );
    });
  } finally {
    await session.endSession();
  }

  return result;
}