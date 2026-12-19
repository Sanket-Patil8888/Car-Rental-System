import User from "../models/User.js";
import fs from "fs";
import { getImageKit } from "../configs/imageKit.js";
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";
import { isValidOwnerInvite } from "../configs/ownerInvite.js";
import { isSupportedImageBuffer } from "../middleware/multer.js";

const removeTemporaryUpload = (file) => {
    if (!file?.path) return;
    try {
        fs.unlinkSync(file.path);
    } catch (error) {
        if (error.code !== "ENOENT") {
            console.error("Unable to remove temporary upload:", error.message);
        }
    }
};

export const changeRoleToOwner = async (req, res) => {
    try {
        if (!isValidOwnerInvite(req.body.ownerCode)) {
            return res.status(403).json({success: false, message: "A valid owner invite code is required"})
        }

        const {_id} = req.user;
        await User.findByIdAndUpdate(_id, {role: "owner"})
        res.json({success: true, message: "Now you can list cars"})
    }
    catch (error) {
        console.log(error.message);
        res.status(500).json({success: false, message: error.message})
    }
}

// API to List Car

export const addCar = async (req, res) => {
    try{
        if (req.user.role !== "owner") {
            return res.status(403).json({success: false, message: "Owner access required"});
        }
        const {_id} = req.user;
        const imageFile = req.file;

        console.log("Image file received:", imageFile ? "Yes" : "No");

        if (!imageFile) {
            return res.status(400).json({success: false, message: "Image file is required"});
        }

        try {
            const car = JSON.parse(req.body.carData);
            const fileBuffer = fs.readFileSync(imageFile.path);
            if (!isSupportedImageBuffer(fileBuffer)) {
                return res.status(415).json({success: false, message: "Uploaded file is not a supported image"});
            }

            const response = await getImageKit().upload({
                file: fileBuffer,
                fileName: imageFile.originalname,
                folder: "/cars"
            });
            if (!response?.url) {
                return res.status(502).json({success: false, message: "Image upload failed"});
            }

            await Car.create({
                ...car,
                owner: _id,
                image: response.url,
                isAvailable: true
            });
            res.json({success: true, message: "Car Added"});
        } finally {
            removeTemporaryUpload(imageFile);
        }
    } catch(error) {
        removeTemporaryUpload(req.file);
        console.error("Error in addCar:", error);
        const status = error.message.startsWith("Image uploads require") ? 503 : 500;
        res.status(status).json({success: false, message: error.message})
    }
}

// API to List Car
export const getOwnerCars = async (req, res) => {
    try {
        const {_id} = req.user;
        const cars = await Car.find({owner: _id});
        res.json({success: true, cars})
    } catch(error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// API to Toggle Car Availability
export const toggleCarAvailability = async (req, res) => {
    try {
        const {_id} = req.user;
        const {carId} = req.body;
        const car = await Car.findById(carId);
        if (!car) {
            return res.json({success: false, message: "Car not found"})
        }

        // Checking is car belong to the user
        if (car.owner.toString() !== _id.toString()) {
            return res.json({success: false, message: "Unauthorized"})
        }

        car.isAvailable = !car.isAvailable;
        await car.save()

        res.json({success: true, message: "Availability Toggled"})
    } catch(error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// API to Delete Car
export const deleteCar = async (req, res) => {
    try {
        const {_id} = req.user;
        const {carId} = req.body;
        const car = await Car.findById(carId);
        if (!car) {
            return res.json({success: false, message: "Car not found"})
        }

        // Checking is car belong to the user
        if (car.owner.toString() !== _id.toString()) {
            return res.json({success: false, message: "Unauthorized"})
        }

        car.owner = null; // Set owner to null instead of deleting
        car.isAvailable = false;

        await car.save()

        res.json({success: true, message: "Car Removed"})
    } catch(error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// API to get Dashboard Data
export const getDashboardData = async (req, res) => {
    try {
        const {_id, role} = req.user;

        if (role !== "owner") {
            return res.json({success: false, message: "Unauthorized"})
        }

        const cars = await Car.find({owner: _id});
        const bookings = await Booking.find({owner: _id}).populate("car").sort({createdAt: -1});

        const pendingBookings = await Booking.find({owner: _id, status: "pending"})
        const completedBookings = await Booking.find({owner: _id, status: "completed"})

        // Calculate monthlyRevenue from bookings where status is completed
        const monthlyRevenue = bookings.slice().filter(booking => booking.status === "completed").reduce((acc, booking) => acc + booking.price, 0)

        const dashboardData = {
            totalCars: cars.length,
            totalBookings: bookings.length,
            pendingBookings: pendingBookings.length,
            completedBookings: completedBookings.length,
            recentBookings: bookings.slice(0, 3), // Get recent 5 bookings
            monthlyRevenue
        }

        res.json({success: true, dashboardData});

    } catch(error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// API to update user image
export const updateUserImage = async (req,res) => {
    try{
        const {_id} = req.user;
        const imageFile = req.file;

        if (!imageFile) {
            return res.status(400).json({success: false, message: "Image file is required"});
        }

        try {
            const fileBuffer = fs.readFileSync(imageFile.path);
            if (!isSupportedImageBuffer(fileBuffer)) {
                return res.status(415).json({success: false, message: "Uploaded file is not a supported image"});
            }

            const imagekit = getImageKit();
            const response = await imagekit.upload({
                file: fileBuffer,
                fileName: imageFile.originalname,
                folder: "/users"
            });
            if (!response?.filePath) {
                return res.status(502).json({success: false, message: "Image upload failed"});
            }

            const image = imagekit.url({
                path: response.filePath,
                transformation: [
                    {width: '400'},
                    {quality: 'auto'},
                    {format: 'webp'}
                ]
            });
            await User.findByIdAndUpdate(_id, {image});
            res.json({success: true, message: "Image Updated"});
        } finally {
            removeTemporaryUpload(imageFile);
        }

    } catch(error) {
        removeTemporaryUpload(req.file);
        console.error(error.message);
        const status = error.message.startsWith("Image uploads require") ? 503 : 500;
        res.status(status).json({success: false, message: error.message})
    }
}
