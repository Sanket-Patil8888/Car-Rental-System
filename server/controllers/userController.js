import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Car from "../models/Car.js";

// Generate JWT Token
const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET || 'secret@2025')
}

// Register User
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, role = 'user', phone = '' } = req.body;

        if (!name || !email || !password) {
            return res.json({ success: false, message: "Fill all the required fields" })
        }

        const userExists = await User.findOne({ email: email.toLowerCase().trim() })
        if (userExists) {
            return res.json({ success: false, message: "User with this email already exists" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({
            name,
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role: role === 'owner' ? 'owner' : 'user',
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400'
        })

        const token = generateToken(user._id.toString())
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
        if (!email || !password) {
            return res.json({ success: false, message: "Please provide both identifier and password" });
        }

        const input = email.toLowerCase().trim();

        // Search by email OR name (e.g. "sanket" or "prateek")
        let user = await User.findOne({
            $or: [
                { email: input },
                { email: { $regex: new RegExp(`^${input}@`, 'i') } },
                { name: { $regex: new RegExp(`^${input}`, 'i') } }
            ]
        });

        if (!user) {
            return res.json({ success: false, message: "User not found" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid credentials" })
        }

        const token = generateToken(user._id.toString())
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