import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import mongoose from "mongoose";
import { randomUUID } from "node:crypto";
import { bookingRangesOverlap, calculateBookingQuote, validateBookingDates } from "../utils/booking.js";

// Function to check Availability of car for a given Date
const checkAvailability = async (car, pickupDate, returnDate) => {
    const bookings = await Booking.find({
        car,
        status: {$ne: "cancelled"},
        pickupDate: {$lt: returnDate},
        returnDate: {$gt: pickupDate}
    }).select("pickupDate returnDate")
    return !bookings.some(booking => bookingRangesOverlap(booking, pickupDate, returnDate))
}


// API check Availability of cars for the given Date and location
export const checkAvailabilityOfCar = async (req, res) => {
    try {
        const {location, pickupDate, returnDate} = req.body;
        const dates = validateBookingDates(pickupDate, returnDate);
        if (dates.error) {
            return res.status(400).json({success: false, message: dates.error});
        }

        // Fetch all available cars for the given location
        const cars = await Car.find({location, isAvailable: true})

        // check car availability for the given date range using promise
        const availableCarsPromises = cars.map(async (car) => {
            const isAvailable = await checkAvailability(car._id, dates.pickup, dates.returned)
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
            pickupLocation = "",
            dropLocation = pickupLocation,
            withInsurance = true,
            withDriver = false,
            withChildSeat = false,
            numberOfTravelers = 1,
            estimatedDistance = 0
        } = req.body;
        const dates = validateBookingDates(pickupDate, returnDate);
        if (dates.error) {
            return res.status(400).json({success: false, message: dates.error});
        }
        if (!mongoose.isValidObjectId(car)) {
            return res.status(400).json({success: false, message: "A valid car is required"});
        }
        if (![pickupLocation, dropLocation].every(value => typeof value === "string" && value.trim().length <= 120)) {
            return res.status(400).json({success: false, message: "Locations must be text no longer than 120 characters"});
        }
        if (!Number.isInteger(numberOfTravelers) || numberOfTravelers < 1) {
            return res.status(400).json({success: false, message: "Number of travelers must be a positive integer"});
        }
        if (!Number.isFinite(estimatedDistance) || estimatedDistance < 0) {
            return res.status(400).json({success: false, message: "Estimated distance must be a non-negative number"});
        }
        
        const carData = await Car.findById(car)
        if (!carData) {
            return res.status(404).json({success: false, message: "Car not found"})
        }
        if (!carData.isAvailable || !carData.owner) {
            return res.status(409).json({success: false, message: "Car is not available"});
        }
        const lockToken = randomUUID();
        const lockedCar = await Car.findOneAndUpdate({
            _id: car,
            isAvailable: true,
            owner: {$ne: null},
            $or: [
                {bookingLockExpiresAt: {$exists: false}},
                {bookingLockExpiresAt: null},
                {bookingLockExpiresAt: {$lt: new Date()}}
            ]
        }, {
            $set: {
                bookingLockToken: lockToken,
                bookingLockExpiresAt: new Date(Date.now() + 120_000)
            }
        }, {new: true});

        if (!lockedCar) {
            return res.status(409).json({success: false, message: "Car is not available; please retry"})
        }

        try {
            if (numberOfTravelers > lockedCar.seating_capacity) {
                return res.status(400).json({success: false, message: "Number of travelers exceeds car capacity"});
            }

            const quote = calculateBookingQuote({
                car: lockedCar,
                days: dates.days,
                pickupLocation: pickupLocation.trim(),
                dropLocation: dropLocation.trim(),
                withInsurance,
                withDriver,
                withChildSeat,
                estimatedDistance
            });
            if (quote.error) {
                return res.status(400).json({success: false, message: quote.error});
            }

            const isAvailable = await checkAvailability(lockedCar._id, dates.pickup, dates.returned)
            if (!isAvailable) {
                return res.status(409).json({success: false, message: "Car is not available for these dates"})
            }

            const [booking] = await Booking.create([{
                car,
                owner: lockedCar.owner,
                user: _id,
                pickupDate: dates.pickup,
                returnDate: dates.returned,
                price: quote.price,
                pickupLocation: pickupLocation.trim(),
                dropLocation: dropLocation.trim(),
                withDriver,
                withChildSeat,
                numberOfTravelers,
                estimatedDistance,
                rentalCost: quote.rentalCost,
                driverCost: quote.driverCost,
                childSeatCost: quote.childSeatCost,
                insuranceCost: quote.insuranceCost,
                oneWayCharge: quote.oneWayCharge,
                extraKmCharge: quote.extraKmCharge,
                taxAmount: quote.taxAmount,
                securityDeposit: quote.securityDeposit
            }]);

            res.json({success: true, message: "Booking Created", booking})
        } finally {
            await Car.updateOne(
                {_id: lockedCar._id, bookingLockToken: lockToken},
                {$unset: {bookingLockToken: 1, bookingLockExpiresAt: 1}}
            ).catch(error => console.error("Unable to release booking lock:", error.message));
        }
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
        if (!["confirmed", "completed", "cancelled"].includes(status)) {
            return res.status(400).json({success: false, message: "Invalid booking status"})
        }
        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({success: false, message: "Booking not found"})
        }

        if (booking.owner.toString() !== _id.toString()) {
            return res.status(403).json({success: false, message: "Unauthorized"})
        }

        booking.status = status;
        await booking.save();

        res.json({success: true, message: "Status Updated"})
    } catch (error) {
        res.json({success: false, message: error.message})
    }
}