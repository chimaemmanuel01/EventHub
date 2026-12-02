import dotenv from "dotenv";
import connectDB from "./config/database";
import app from "./app";
dotenv.config();
const startServer = async (): Promise<void> => {
    try {
        await connectDB();
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log(`EventHub server is running on port ${PORT}`)   
        });

    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};
startServer();