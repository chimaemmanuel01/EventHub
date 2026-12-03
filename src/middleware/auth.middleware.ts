import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
    userId: string;
    role: "admin" | "organizer" | "attendee";
}

declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload;
        }
    }
}

export const authenticate = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        res.status(401).json({
            message: "Authentication token required"
        });
        return;
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        res.status(401).json({
            message: "Invalid authentication token"
        });
        return;
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
        res.status(500).json({
            message: "Server configuration error"
        });
        return;
    }

    try {
        const decoded = jwt.verify(token, jwtSecret) as JwtPayload;

        req.user = decoded;
        next();
    } catch {
        res.status(401).json({
            message: "Invalid or expired token"
        });
    };
};

export const authorizeRole = (...roles: JwtPayload["role"][]) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        if (!req.user || !roles.includes(req.user.role)) {
            res.status(403).json({
                message: "You do not have permission to access this resource"
            });
            return;
        }

        next();
    };
};