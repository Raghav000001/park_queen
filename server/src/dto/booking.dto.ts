import mongoose from "mongoose";


export type CreateBookingDto = {
        guestName:string;
        guestEmail:string;
        guestPhone:string;
        totalGuest:number;
        roomNumber:number;
        checkInDate:Date;
        checkOutDate:Date;
        totalAmount:number;
        bookingStatus:string;
}       

export type ConfirmBookingDto = {
     idempotencyKey:string;
     bookingId:string;
     paymentStatus:string;
}


export interface IIdempotencyKeyCreate {
  key:            string;
  clientKey:      string;
  bookingId:      mongoose.Types.ObjectId;
  finalized:      boolean;
  cachedResponse: Record<string, any>;
}