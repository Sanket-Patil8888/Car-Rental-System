import mongoose from "mongoose";
const {ObjectId} = mongoose.Schema.Types

const bookingSchema = new mongoose.Schema({
    car: {type: ObjectId, ref: "Car", required: true},
    user: {type: ObjectId, ref: "User", required: true},
    owner: {type: ObjectId, ref: "User", required: true},
    pickupDate: {type: Date, required: true},
    returnDate: {type: Date, required: true},
    status: {type: String, enum: ["pending", "confirmed", "completed", "cancelled"], default: "pending"},
    price: {type: Number, required: true},
    // New fields for enhanced booking
    pickupLocation: {type: String, default: ''},
    dropLocation: {type: String, default: ''},
    withDriver: {type: Boolean, default: false},
    withChildSeat: {type: Boolean, default: false},
    childSeatCost: {type: Number, default: 0},
    numberOfTravelers: {type: Number, default: 1},
    estimatedDistance: {type: Number, default: 0},
    // Price breakdown
    rentalCost: {type: Number, default: 0},
    driverCost: {type: Number, default: 0},
    insuranceCost: {type: Number, default: 0},
    oneWayCharge: {type: Number, default: 0},
    extraKmCharge: {type: Number, default: 0},
    taxAmount: {type: Number, default: 0},
    securityDeposit: {type: Number, default: 0},
}, {timestamps: true})

const Booking = mongoose.model("Booking", bookingSchema)

export default Booking; 