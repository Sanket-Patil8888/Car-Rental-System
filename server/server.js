import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import connectDB from './configs/db.js';
import { seedDatabase } from './seed.js';
import userRouter from './routes/userRoutes.js';
import ownerRouter from './routes/ownerRoutes.js';
import bookingRouter from './routes/bookingRoutes.js';

// Initialize Express App
const app = express()

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database (non-blocking) & Seed if empty
connectDB().then(async (connected) => {
    if (connected) {
        console.log('🎉 Server running with database connection');
        await seedDatabase();
    } else {
        console.log('⚠️ Server running WITHOUT database (check MongoDB connection)');
    }
});

app.get('/', (req, res) => res.json({ success: true, message: "OpenRide API Server is running" }))
app.use('/api/user', userRouter)
app.use('/api/owner', ownerRouter)
app.use('/api/bookings', bookingRouter)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`\n🚀 OpenRide Backend running on http://localhost:${PORT}\n`))