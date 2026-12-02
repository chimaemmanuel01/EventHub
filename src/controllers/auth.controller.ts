import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/user.model";
import { RegisterInput, LoginInput } from "../validators/auth.validator";
import jwt from "jsonwebtoken";

export const register = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
   const { name, email, password } = req.body as RegisterInput;
  
   const existingUser = await User.findOne({ email });

if (existingUser) {
    res.status(409).json({
        message: "Email is already registered"
    });
    return;
}
const hashedPassword = await bcrypt.hash(password, 10);

const newUser = await User.create({
    name,
    email,
    password: hashedPassword
});

res.status(201).json({
    message: "User registered successfully",
    user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
    }
    });
}   catch (error) {
        console.error("Registration error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};
        export const login = async (
    req: Request,
    res: Response
): Promise<void> => {
const { email, password } = req.body as LoginInput;
const user = await User.findOne({ email });

if (!user) {
    res.status(401).json({
        message: "Invalid email or password"
    });
    return;
}
const isPasswordValid = await bcrypt.compare(
    password,
    user.password
);
if (!isPasswordValid) {
    res.status(401).json({
        message: "Invalid email or password"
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
const token = jwt.sign(
    {
        userId: user._id.toString(),
        role: user.role
    },
    jwtSecret,
    {
        expiresIn: "1d"
    }
);
res.status(200).json({
    message: "Login successful",
    token,
    user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    }
});
};
    


