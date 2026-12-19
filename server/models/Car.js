import mongoose from "mongoose";
const {ObjectId} = mongoose.Schema.Types

const carSchema = new mongoose.Schema({
    owner: {type: ObjectId, ref: 'User'},
    brand: {type: String, required: true},
    model: {type: String, required: true},
    image: {type: String},
    images: [{type: String}], // Multiple images for gallery
    year: {type: Number, required: true},
    category: {type: String, required: true},
    seating_capacity: {type: Number, required: true},
    fuel_type: {type: String, required: true},
    transmission: {type: String, required: true},
    pricePerDay: {type: Number, required: true},
    location: {type: String, required: true},
    description: {type: String, required: true},
    isAvailable: {type: Boolean, default: true},
    bookingLockToken: {type: String, select: false},
    bookingLockExpiresAt: {type: Date, select: false},
    // New fields for advanced features
    mileage: {type: Number, default: 15}, // km per liter
    dailyKmLimit: {type: Number, default: 200}, // daily km limit
    extraKmCharge: {type: Number, default: 10}, // charge per extra km
    securityDeposit: {type: Number, default: 5000}, // security deposit
    fuelPolicy: {type: String, default: 'Full to Full'}, // fuel policy
    driverAvailable: {type: Boolean, default: true}, // driver option available
    driverPricePerDay: {type: Number, default: 500}, // driver cost per day
    insurance: {type: Number, default: 200}, // insurance per day
    oneWayDropCharge: {type: Number, default: 1000}, // one way drop charge
    carType: {type: String, default: 'Sedan'}, // Hatchback, Sedan, SUV, Luxury
    features: [{type: String}], // Car features array
}, {timestamps: true})

// Delete existing model if it exists to prevent caching issues
if (mongoose.models.Car) {
    delete mongoose.models.Car;
}

const Car = mongoose.model("Car", carSchema)

export default Car;