import mongoose, { Schema, type Document, type Types } from "mongoose";

export interface IIdempotencyKey extends Document {
  key: string;                          // server-generated finalization key
  clientKey: string;                    // client-provided key (makes createBooking idempotent)
  bookingId: Types.ObjectId;
  finalized: boolean;
  cachedResponse: Record<string, any>;  // cached create response for idempotent replays
  createdAt: Date;
  updatedAt: Date;
}

const IdempotencyKeySchema = new Schema<IIdempotencyKey>(
  {
    key:       { type: String, required: true, unique: true },
    clientKey: { type: String, required: true, unique: true }, // unique prevents duplicate creates
    bookingId: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
    finalized: { type: Boolean, default: false },
    cachedResponse: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

// Index for fast finalization lookups
IdempotencyKeySchema.index({ key: 1, finalized: 1 });

export const IdempotencyKeyModel = mongoose.model<IIdempotencyKey>(
  "IdempotencyKey",
  IdempotencyKeySchema
);