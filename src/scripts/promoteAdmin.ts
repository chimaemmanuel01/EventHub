import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/database";
import User from "../models/user.model";

const promoteAdmin = async (): Promise<void> => {
    try {
        const email = process.argv[2]?.trim().toLowerCase();

        if (!email) {
            console.log("Please provide a registered user's email.");
            return;
        }

        await connectDB();

        const user = await User.findOne({ email });

        if (!user) {
            console.log("User not found. Register the account first.");
            return;
        }

        user.role = "admin";
        user.isApproved = true;

        await user.save();

        console.log(`${user.email} is now an admin.`);
    } catch (error) {
        console.error("Admin setup failed:", error);
    } finally {
        await mongoose.disconnect();
    }
};

promoteAdmin();