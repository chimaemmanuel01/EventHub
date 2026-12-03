import mongoose, { Schema, Document } from "mongoose";

export interface IBooking extends Document {
    attendee: mongoose.Types.ObjectId;
    event: mongoose.Types.ObjectId;
    quantity: number;
    totalAmount: number;
    ticketCode: string;
    status: "confirmed" | "used";
}

const bookingSchema = new Schema<IBooking>(
    {
        attendee: { type: Schema.Types.ObjectId, ref: "User", required: true },
        event: { type: Schema.Types.ObjectId, ref: "Event", required: true },
        quantity: { type: Number, required: true, min: 1 },
        totalAmount: { type: Number, required: true, min: 0 },
        ticketCode: { type: String, required: true, unique: true },
        status: { type: String, enum: ["confirmed", "used"], default: "confirmed" }
    },
    { timestamps: true }
);

const Booking = mongoose.model<IBooking>("Booking", bookingSchema);

export default Booking;