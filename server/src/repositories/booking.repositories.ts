import mongoose, { type ClientSession } from "mongoose";
import { BookingModel } from "../models/booking.model.ts";
import { IdempotencyKeyModel } from "../models/idempotency-key.model.ts";
import type { CreateBookingDto, IIdempotencyKeyCreate } from "../dto/booking.dto.ts";

export async function createBooking(data: CreateBookingDto, session: ClientSession) {
  const booking = new BookingModel(data);
  return booking.save({ session });
}

export async function getBookingById(bookingId: string) {
  return BookingModel.findById(bookingId);
}

export async function updateBookingStatus(
  bookingId: mongoose.Types.ObjectId,
  status: "CONFIRMED" | "CANCELLED",
  session: ClientSession
) {
  return BookingModel.findByIdAndUpdate(
    bookingId,
    { $set: { bookingStatus: status } },
    { session, new: true }
  );
}

export async function findIdempotencyKeyByClientKey(clientKey: string, session: ClientSession) {
  return IdempotencyKeyModel.findOne({ clientKey }).session(session);
}

export async function findIdempotencyKeyByFinalizationKey(key: string, session: ClientSession) {
  return IdempotencyKeyModel.findOne({ key }).session(session);
}

export async function createIdempotencyKey(data: IIdempotencyKeyCreate, session: ClientSession) {
  const [idempotencyKey] = await IdempotencyKeyModel.create([data], { session });
  return idempotencyKey;
}

export async function claimIdempotencyKey(key: string, session: ClientSession) {
  return IdempotencyKeyModel.findOneAndUpdate(
    { key, finalized: false },
    { $set: { finalized: true } },
    { session, new: true }
  );
}