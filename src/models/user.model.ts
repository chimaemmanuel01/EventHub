import mongoose, { Schema, Document } from "mongoose";
export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: "admin" | "organizer" | "attendee";
    isApproved: boolean;
}

const userSchema = new Schema<IUser>({
    name: {
    type: String,
    required: true,
    trim: true
},

    email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
},

    password: {
    type: String,
    required: true,
    minlength: 8
},

    role: {
    type: String,
    enum: ["admin", "organizer", "attendee"],
    default: "attendee"
},

    isApproved: {
    type: Boolean,
    default: false
}
});

const User = mongoose.model<IUser>("User", userSchema);

export default User;