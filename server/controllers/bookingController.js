import Booking from "../models/Booking.js";
import Car from "../models/Car.js";

// Function to check Availability of car for a given Date
const checkAvailability = async (car, pickupDate, returnDate) => {
    const bookings = await Booking.find({
        car,
        pickupDate: {$lt: returnDate},
        returnDate: {$gt: pickupDate},
    })
    return bookings.length === 0
}


// API check Availability of cars for the given Date and location
export const checkAvailabilityOfCar = async (req, res) => {
    try {
        const {location, pickupDate, returnDate} = req.body;

        // Fetch all available cars for the given location
        const cars = await Car.find({location, isAvailable: true})

        // check car availability for the given date range using promise
        const availableCarsPromises = cars.map(async (car) => {
            const isAvailable = await checkAvailability(car._id, pickupDate, returnDate)
            return {...car.toObject(), isAvailable: isAvailable}
        })

        let availableCars = await Promise.all(availableCarsPromises)
        availableCars = availableCars.filter(car => car.isAvailable === true)

        res.json({success: true, availableCars})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

// API to create Booking
export const createBooking = async (req, res) => {
    try {
        const {_id} = req.user;
        const {
            car, 
            pickupDate, 
            returnDate,
            pickupLocation,
            dropLocation,
            withDriver,
            numberOfTravelers,
            estimatedDistance,
            rentalCost,
            driverCost,
            insuranceCost,
            oneWayCharge,
            extraKmCharge,
            taxAmount,
            securityDeposit,
            price
        } = req.body;

        const isAvailable = await checkAvailability(car, pickupDate, returnDate)
        if (!isAvailable) {
            return res.status(404).json({message: "Car is not available"})
        }
        
        const carData = await Car.findById(car)
        if (!carData) {
            return res.status(404).json({message: "Car not found"})
        }

        // Use the price from frontend calculation if provided, otherwise calculate
        let finalPrice = price
        if (!finalPrice) {
            const picked = new Date(pickupDate);
            const returned = new Date(returnDate);
            const noOfDays = Math.ceil((returned - picked) / (1000 * 60 * 60 * 24));
            finalPrice = noOfDays * carData.pricePerDay;
        }

        await Booking.create({
            car,
            owner: carData.owner, 
            user: _id, 
            pickupDate, 
            returnDate, 
            price: finalPrice,
            pickupLocation: pickupLocation || '',
            dropLocation: dropLocation || pickupLocation || '',
            withDriver: withDriver || false,
            numberOfTravelers: numberOfTravelers || 1,
            estimatedDistance: estimatedDistance || 0,
            rentalCost: rentalCost || finalPrice,
            driverCost: driverCost || 0,
            insuranceCost: insuranceCost || 0,
            oneWayCharge: oneWayCharge || 0,
            extraKmCharge: extraKmCharge || 0,
            taxAmount: taxAmount || 0,
            securityDeposit: securityDeposit || carData.securityDeposit || 5000
        })

        res.json({success: true, message: "Booking Created"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

// API to List User Bookings
export const getUserBookings = async (req, res) => {
    try {
        const {_id} = req.user;
        const bookings = await Booking.find({user: _id}).populate("car").sort({createdAt: -1});
        res.json({success: true, bookings})
    } catch (error) {
        res.json({success: false, message: error.message})
    }
}

// API to List Owner Bookings
export const getOwnerBookings = async (req, res) => {
    try {
        if(req.user.role !== "owner") {
            return res.json({success: false, message: "Unauthorized"})
        }
        const bookings = await Booking.find({owner: req.user._id}).populate("car user").sort({createdAt: -1});
        res.json({success: true, bookings})
    } catch (error) {
        res.json({success: false, message: error.message})
    }
}

// API to change booking Status
export const changeBookingStatus = async (req, res) => {
    try {
        const {_id} = req.user;
        const {bookingId, status} = req.body;
        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.json({success: false, message: "Booking not found"})
        }

        if (booking.owner.toString() !== _id.toString()) {
            return res.json({success: false, message: "Unauthorized"})
        }

        booking.status = status;
        await booking.save();

        res.json({success: true, message: "Status Updated"})
    } catch (error) {
        res.json({success: false, message: error.message})
    }
}