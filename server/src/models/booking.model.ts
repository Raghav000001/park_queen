import mongoose, { Schema, type Document } from "mongoose";

export type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED";
export type RoomType = "STANDARD" | "DELUXE" | "SUITE";

export interface IBooking extends Document {
  // Guest
  guestName:  string;
  phone:      string;
  email:      string;
  // Room
  roomNumber: number;
  roomType:   RoomType;
  // Stay
  checkIn:    Date;
  checkOut:   Date;
  guests:     number;
  totalPrice: number;
  // Status
  bookingStatus: BookingStatus;
  createdAt:  Date;
  updatedAt:  Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    guestName:  { type: String,  required: true, trim: true },
    phone:      { type: String,  required: true, trim: true },
    email:      { type: String,  required: true, trim: true, lowercase: true },

    roomNumber: { type: Number,  required: true },
    roomType:   { type: String,  required: true, enum: ["STANDARD", "DELUXE", "SUITE"] },

    checkIn:    { type: Date,    required: true },
    checkOut:   { type: Date,    required: true },
    guests:     { type: Number,  required: true, min: 1 },
    totalPrice: { type: Number,  required: true, min: 0 },

    bookingStatus: { type: String, enum: ["PENDING", "CONFIRMED", "CANCELLED"], default: "PENDING" },
  },
  { timestamps: true }
);

export const BookingModel = mongoose.model<IBooking>("Booking", BookingSchema);