import { Router } from "express";
import { validate } from "../../middlewares/zod.middleware.ts";
import { createBookingSchema, cancelBookingSchema } from "../../validators/validator.ts";
import { confirmBookingController, createBookingController, cancelBookingController } from "../../controllers/booking.controller.ts";

const bookingRouter = Router()

bookingRouter.route('/')
.post(validate(createBookingSchema), createBookingController)

bookingRouter.route('/confirm/:finalizationKey')
.get(confirmBookingController)

bookingRouter.route('/cancel/:bookingId')
.delete(cancelBookingController)

export default bookingRouter