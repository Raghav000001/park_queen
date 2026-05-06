import { z } from "zod";
import mongoose from "mongoose";

export const createBookingSchema = z.object({
  // Guest
  guestName: z
    .string({ error: (issue) => issue.input === undefined ? "Guest name is required" : "Guest name must be a string" })
    .trim()
    .min(2, { error: "Name must be at least 2 characters" })
    .max(100, { error: "Name must be at most 100 characters" }),

  phone: z
    .string({ error: (issue) => issue.input === undefined ? "Phone number is required" : "Phone must be a string" })
    .trim()
    .regex(/^\+?[1-9]\d{7,14}$/, { error: "Invalid phone number" }),

  email: z
    .email({ error: (issue) => issue.input === undefined ? "Email is required" : "Invalid email address" })
    .trim()
    .toLowerCase(),

  // Room
  roomNumber: z
    .number({ error: (issue) => issue.input === undefined ? "Room number is required" : "Room number must be a number" })
    .int({ error: "Room number must be an integer" })
    .positive({ error: "Room number must be positive" }),

  roomType: z.enum(["STANDARD", "DELUXE", "SUITE"], {
    error: (issue) => issue.input === undefined
      ? "Room type is required"
      : "Room type must be STANDARD, DELUXE or SUITE",
  }),

  // Stay
  checkIn: z
    .coerce
    .date({ error: (issue) => issue.input === undefined ? "Check-in date is required" : "Invalid check-in date" })
    .refine((d) => d >= new Date(new Date().setHours(0, 0, 0, 0)), {
      error: "Check-in date cannot be in the past",
    }),

  checkOut: z
    .coerce
    .date({ error: (issue) => issue.input === undefined ? "Check-out date is required" : "Invalid check-out date" }),

  guests: z
    .number({ error: (issue) => issue.input === undefined ? "Number of guests is required" : "Guests must be a number" })
    .int({ error: "Guests must be a whole number" })
    .min(1, { error: "At least 1 guest is required" })
    .max(10, { error: "Maximum 10 guests allowed" }),

  totalPrice: z
    .number({ error: (issue) => issue.input === undefined ? "Total price is required" : "Total price must be a number" })
    .min(0, { error: "Total price cannot be negative" }),
})
.refine((data) => data.checkOut > data.checkIn, {
  error: "Check-out date must be after check-in date",
  path: ["checkOut"],
});


export const cancelBookingSchema = z.object({
  bookingId: z.string().refine((id) => mongoose.Types.ObjectId.isValid(id), {
    message: "Invalid Booking ID format",
  }),
});

export type CreateBookingDto = z.infer<typeof createBookingSchema>;