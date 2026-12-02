import express from "express";
import helmet from "helmet";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import authRoutes from "./routes/auth.routes";
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: "Too many requests, please try again later."
});
const app = express();
app.use(express.json());
app.use(helmet());
app.use(cors());
app.use(limiter);
app.use("/api/auth", authRoutes);

app.get("/", (_req, res) => {
    res.status(200).json({
        message: "EventHub API is running successfully"
    });
});
export default app;