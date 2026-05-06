import type { Request, Response } from "express";
import { createBookingService, finalizeBookingService, cancelBookingService } from "../services/booking.service.ts";

export const createBookingController = async (req: Request, res: Response) => {
  const clientIdempotencyKey = req.headers["idempotency-key"] as string;

  if (!clientIdempotencyKey) {
    return res.status(400).json({
      success: false,
      message: "Idempotency-Key header is required",
    });
  }

  const response = await createBookingService(req.body, clientIdempotencyKey);

  return res.status(response.cached ? 200 : 201).json({
    success: true,
    message: response.cached ? "Booking already exists" : "Booking created successfully",
    data: {
      bookingId:       response.bookingId,
      finalizationKey: response.finalizationKey,
    },
  });
};

export const confirmBookingController = async (req: Request, res: Response) => {
  const { finalizationKey } = req.params;

  const response = await finalizeBookingService(finalizationKey as string);

  return res.status(200).json({
    success: true,
    message: response.cached ? "Booking already confirmed" : "Booking confirmed successfully",
    data: response.booking,
  });
};


export const cancelBookingController = async (req: Request, res: Response) => {
  const { bookingId } = req.params;
  
  const response = await cancelBookingService(bookingId as string);

  return res.status(200).json({
    success: true,
    message: "Booking cancelled successfully",
    data: response,
  });
};
