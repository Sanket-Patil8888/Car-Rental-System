import User from "../models/User.js";
import fs from "fs";
import imagekit from "../configs/imageKit.js";
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";

export const changeRoleToOwner = async (req, res) => {
    try {
        const {_id} = req.user;
        await User.findByIdAndUpdate(_id, {role: "owner"})
        res.json({success: true, message: "Now you can list cars"})
    }
    catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// API to List Car

export const addCar = async (req, res) => {
    try{
        const {_id} = req.user;
        let car = JSON.parse(req.body.carData);
        const imageFile = req.file;

        console.log("Car Data received:", car);
        console.log("Image file received:", imageFile ? "Yes" : "No");

        if (!imageFile) {
            return res.json({success: false, message: "Image file is required"});
        }

        // Upload Image to ImageKit
        console.log("Starting ImageKit upload...");
        const fileBuffer = fs.readFileSync(imageFile.path);
        const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: "/cars"
        })

        console.log("ImageKit response:", response);

        // Clean up the temporary file
        fs.unlinkSync(imageFile.path);

        if (!response || !response.url) {
            return res.json({success: false, message: "Image upload failed"});
        }

        // Use direct URL from imagekit
        const image = response.url;
        
        // Ensure isAvailable is set
        const carData = {
            ...car,
            owner: _id,
            image,
            isAvailable: true
        };
        
        console.log("Creating car with data:", carData);
        await Car.create(carData)

        res.json({success: true, message: "Car Added"})


    } catch(error) {
        console.log("Error in addCar:", error);
        res.json({success: false, message: error.message})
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
            return res.json({success: false, message: "Image file is required"});
        }

        // Upload Image to ImageKit
        const fileBuffer = fs.readFileSync(imageFile.path);
        const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: "/users"
        })

        // Clean up the temporary file
        fs.unlinkSync(imageFile.path);

        // optimization through imagekit URL transformation
        var optimizedImageUrl = imagekit.url({
            path: response.filePath,
            transformation: [
               {width: '400'},  // Width resizing
               {quality: 'auto'}, // Auto compression
               {format: 'webp'}  // Convert to modern format
            ]
        });

        const image = optimizedImageUrl;
        await User.findByIdAndUpdate(_id, {image})

        res.json({success: true, message: "Image Updated"})

    } catch(error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}
