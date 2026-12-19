import User from "../models/User.js";
import bcrypt from "bcryptjs";
import Car from "../models/Car.js";
import { isValidOwnerInvite } from "../configs/ownerInvite.js";
import { createAuthToken, escapeRegex } from "../utils/token.js";

// Register User
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, role = 'user', phone = '' } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "Fill all the required fields" })
        }

        if (role === 'owner' && !isValidOwnerInvite(req.body.ownerCode)) {
            return res.status(403).json({ success: false, message: "A valid owner invite code is required" })
        }
        if (!process.env.JWT_SECRET) {
            return res.status(500).json({success: false, message: "Server authentication is not configured"})
        }

        const userExists = await User.findOne({ email: email.toLowerCase().trim() })
        if (userExists) {
            return res.status(409).json({ success: false, message: "User with this email already exists" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({
            name,
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role: role === 'owner' ? 'owner' : 'user',
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400'
        })

        const token = createAuthToken(user._id.toString())
        const userObj = user.toObject();
        delete userObj.password;

        res.json({ success: true, token, user: userObj, message: "Account created successfully" })
    } catch (error) {
        console.error("Register Error:", error.message);
        res.json({ success: false, message: error.message })
    }
}

// Login User
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (typeof email !== "string" || email.trim().length === 0 || email.length > 254 || !password) {
            return res.status(400).json({ success: false, message: "Please provide a valid email or username and password" });
        }
        if (!process.env.JWT_SECRET) {
            return res.status(500).json({success: false, message: "Server authentication is not configured"})
        }

        const input = email.toLowerCase().trim();

        // Search by email OR name (e.g. "sanket" or "prateek")
        let user = await User.findOne({
            $or: [
                { email: input },
                { email: { $regex: new RegExp(`^${escapeRegex(input)}@`, 'i') } },
                { name: { $regex: new RegExp(`^${escapeRegex(input)}`, 'i') } }
            ]
        });

        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid credentials" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials" })
        }

        const token = createAuthToken(user._id.toString())
        const userObj = user.toObject();
        delete userObj.password;

        res.json({ success: true, token, user: userObj, message: "Logged in successfully" })
    } catch (error) {
        console.error("Login Error:", error.message);
        res.json({ success: false, message: error.message })
    }
}

// Get User data using Token (JWT)
export const getUserData = async (req, res) => {
    try {
        const { user } = req;
        res.json({ success: true, user })
    } catch (error) {
        console.error("GetUserData Error:", error.message);
        res.json({ success: false, message: error.message })
    }
}

// Get All Available Cars for the Frontend 
export const getCars = async (req, res) => {
    try {
        const cars = await Car.find({ isAvailable: true }).populate('owner', 'name email image');
        res.json({ success: true, cars })
    } catch (error) {
        console.error("GetCars Error:", error.message);
        res.json({ success: false, message: error.message })
    }
}