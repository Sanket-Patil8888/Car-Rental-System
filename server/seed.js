import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Car from './models/Car.js';
import Booking from './models/Booking.js';

export const seedDatabase = async () => {
    try {
        console.log('🌱 Starting OpenRide Database Auto-Seeding...');

        const ownerPassword = process.env.SEED_OWNER_PASSWORD;
        const customerPassword = process.env.SEED_CUSTOMER_PASSWORD;
        if (!ownerPassword || !customerPassword) {
            console.log('ℹ️ Database seeding skipped: set SEED_OWNER_PASSWORD and SEED_CUSTOMER_PASSWORD to create demo accounts.');
            return;
        }

        // 1. Create or Find Users
        const hashedOwnerPass = await bcrypt.hash(ownerPassword, 10);
        const hashedCustomerPass = await bcrypt.hash(customerPassword, 10);

        let owner = await User.findOne({ email: 'sanket@openride.in' });
        if (!owner) {
            owner = await User.create({
                name: 'Sanket Patil',
                email: 'sanket@openride.in',
                password: hashedOwnerPass,
                role: 'owner',
                image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
            });
            console.log('  ✅ Created Owner User: Sanket Patil (sanket@openride.in)');
        }

        let customer = await User.findOne({ email: 'prateek@openride.in' });
        if (!customer) {
            customer = await User.create({
                name: 'Prateek Khese',
                email: 'prateek@openride.in',
                password: hashedCustomerPass,
                role: 'user',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
            });
            console.log('  ✅ Created Customer User: Prateek Khese (prateek@openride.in)');
        }

        // 2. Check if Cars already exist
        const carCount = await Car.countDocuments();
        if (carCount === 0) {
            const carsData = [
                {
                    owner: owner._id,
                    brand: 'Tesla',
                    model: 'Model 3',
                    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800',
                    images: ['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800'],
                    year: 2024,
                    category: 'Electric',
                    seating_capacity: 5,
                    fuel_type: 'Electric',
                    transmission: 'Automatic',
                    pricePerDay: 4500,
                    location: 'Pune',
                    description: 'All-electric sedan with autopilot, 500km range, premium interior audio system.',
                    isAvailable: true,
                    mileage: 120,
                    dailyKmLimit: 250,
                    extraKmCharge: 15,
                    securityDeposit: 5000,
                    features: ['Autopilot', 'Glass Roof', '15" Touchscreen', 'Premium Sound', 'Wireless Charging'],
                },
                {
                    owner: owner._id,
                    brand: 'BMW',
                    model: '3 Series',
                    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
                    images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800'],
                    year: 2023,
                    category: 'Luxury',
                    seating_capacity: 5,
                    fuel_type: 'Petrol',
                    transmission: 'Automatic',
                    pricePerDay: 5200,
                    location: 'Mumbai',
                    description: 'Ultimate driving machine with twin-turbo engine and M-Sport dynamics.',
                    isAvailable: true,
                    mileage: 14,
                    dailyKmLimit: 200,
                    extraKmCharge: 20,
                    securityDeposit: 10000,
                    features: ['Harman Kardon Audio', 'Leather Seats', 'Sunroof', 'Ambient Lighting', 'HUD'],
                },
                {
                    owner: owner._id,
                    brand: 'Toyota',
                    model: 'Fortuner Legender',
                    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800',
                    images: ['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800'],
                    year: 2024,
                    category: 'SUV',
                    seating_capacity: 7,
                    fuel_type: 'Diesel',
                    transmission: 'Automatic',
                    pricePerDay: 6000,
                    location: 'Pune',
                    description: '4x4 heavy-duty SUV for rough terrain and long-distance comfort with 7 seats.',
                    isAvailable: true,
                    mileage: 12,
                    dailyKmLimit: 300,
                    extraKmCharge: 18,
                    securityDeposit: 8000,
                    features: ['4x4 Drive', '7 Seats', 'JBL Sound', 'Ventilated Seats', 'Power Tailgate'],
                },
                {
                    owner: owner._id,
                    brand: 'Hyundai',
                    model: 'Creta SX',
                    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800',
                    images: ['https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800'],
                    year: 2023,
                    category: 'SUV',
                    seating_capacity: 5,
                    fuel_type: 'Petrol',
                    transmission: 'Automatic',
                    pricePerDay: 2800,
                    location: 'Bangalore',
                    description: 'Popular compact SUV with panoramic sunroof, Bose 8-speaker sound system.',
                    isAvailable: true,
                    mileage: 16,
                    dailyKmLimit: 200,
                    extraKmCharge: 12,
                    securityDeposit: 4000,
                    features: ['Panoramic Sunroof', 'Bose Audio', 'ADAS Level 2', 'Wireless Android Auto', 'Air Purifier'],
                },
                {
                    owner: owner._id,
                    brand: 'Audi',
                    model: 'A4 Technology',
                    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
                    images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800'],
                    year: 2023,
                    category: 'Luxury',
                    seating_capacity: 5,
                    fuel_type: 'Petrol',
                    transmission: 'Automatic',
                    pricePerDay: 5800,
                    location: 'Delhi',
                    description: 'Luxury German sedan with Virtual Cockpit, quattro all-wheel drive performance.',
                    isAvailable: true,
                    mileage: 15,
                    dailyKmLimit: 200,
                    extraKmCharge: 22,
                    securityDeposit: 10000,
                    features: ['Virtual Cockpit', 'Quattro AWD', 'Bang & Olufsen 3D', 'Matrix LED', '3-Zone AC'],
                },
                {
                    owner: owner._id,
                    brand: 'Mahindra',
                    model: 'Thar 4x4',
                    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
                    images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800'],
                    year: 2024,
                    category: 'SUV',
                    seating_capacity: 4,
                    fuel_type: 'Diesel',
                    transmission: 'Manual',
                    pricePerDay: 3200,
                    location: 'Pune',
                    description: 'Iconic off-roader convertible hardtop with low-range transfer case.',
                    isAvailable: true,
                    mileage: 13,
                    dailyKmLimit: 250,
                    extraKmCharge: 14,
                    securityDeposit: 5000,
                    features: ['4x4 Low Range', 'Removable Roof', 'Touchscreen Infotainment', 'All-Terrain Tyres'],
                },
                {
                    owner: owner._id,
                    brand: 'Tata',
                    model: 'Nexon EV Max',
                    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800',
                    images: ['https://images.unsplash.com/photo-1563720223185-11003d516935?w=800'],
                    year: 2024,
                    category: 'Electric',
                    seating_capacity: 5,
                    fuel_type: 'Electric',
                    transmission: 'Automatic',
                    pricePerDay: 2600,
                    location: 'Hyderabad',
                    description: 'Best-selling Indian electric SUV with 453km claimed range and fast charging.',
                    isAvailable: true,
                    mileage: 100,
                    dailyKmLimit: 200,
                    extraKmCharge: 10,
                    securityDeposit: 3500,
                    features: ['40.5kWh Battery', 'Fast Charging', 'Harman Audio', 'Electronic Parking Brake', 'Air Purifier'],
                },
                {
                    owner: owner._id,
                    brand: 'Mercedes-Benz',
                    model: 'C-Class',
                    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
                    images: ['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800'],
                    year: 2024,
                    category: 'Luxury',
                    seating_capacity: 5,
                    fuel_type: 'Petrol',
                    transmission: 'Automatic',
                    pricePerDay: 6500,
                    location: 'Mumbai',
                    description: 'S-Class luxury scaled into a compact executive sedan with MBUX AI assistant.',
                    isAvailable: true,
                    mileage: 14,
                    dailyKmLimit: 200,
                    extraKmCharge: 25,
                    securityDeposit: 12000,
                    features: ['MBUX Portrait Touchscreen', 'Burmester 3D Sound', '64-Color Ambient Lighting', 'Digital Light'],
                },
            ];

            const createdCars = await Car.insertMany(carsData);
            console.log(`  ✅ Seeded ${createdCars.length} Cars into database assigned to owner Sanket Patil.`);

            // 3. Create Sample Bookings
            const sampleBookings = [
                {
                    car: createdCars[0]._id,
                    user: customer._id,
                    owner: owner._id,
                    pickupDate: new Date('2026-08-15'),
                    returnDate: new Date('2026-08-18'),
                    status: 'confirmed',
                    price: 13500,
                    pickupLocation: 'Pune Airport Hub',
                    dropLocation: 'Pune Airport Hub',
                    withDriver: false,
                    numberOfTravelers: 2,
                    rentalCost: 13500,
                    taxAmount: 1620,
                    securityDeposit: 5000,
                },
                {
                    car: createdCars[1]._id,
                    user: customer._id,
                    owner: owner._id,
                    pickupDate: new Date('2026-07-10'),
                    returnDate: new Date('2026-07-12'),
                    status: 'completed',
                    price: 10400,
                    pickupLocation: 'Mumbai BKC Hub',
                    dropLocation: 'Mumbai BKC Hub',
                    withDriver: true,
                    numberOfTravelers: 4,
                    rentalCost: 10400,
                    taxAmount: 1248,
                    securityDeposit: 5000,
                },
            ];

            await Booking.insertMany(sampleBookings);
            console.log('  ✅ Seeded 2 Sample Bookings into database.');
        } else {
            console.log(`  ℹ️ Cars collection already contains ${carCount} documents. Skipping car seeding.`);
        }

        console.log('🎉 OpenRide Auto-Seeding Complete!');
    } catch (error) {
        console.error('❌ Error during auto-seeding:', error.message);
    }
};
