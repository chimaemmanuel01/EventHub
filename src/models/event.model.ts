import mongoose, { Schema, Document } from "mongoose";

export interface IEvent extends Document {
    title: string;
    description: string;
    date: Date;
    venue: string;
    price: number;
    totalTickets: number;
    availableTickets: number;
    organizer: mongoose.Types.ObjectId;
    status: "pending" | "approved" | "rejected";
}

const eventSchema = new Schema<IEvent>(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true
        },
        date: {
            type: Date,
            required: true
        },
        venue: {
            type: String,
            required: true
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        totalTickets: {
            type: Number,
            required: true,
            min: 1
        },
        availableTickets: {
            type: Number,
            required: true,
            min: 0
        },
        organizer: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        status: {
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending"
        }
    },
    { timestamps: true }
);

const Event = mongoose.model<IEvent>("Event", eventSchema);

export default Event;