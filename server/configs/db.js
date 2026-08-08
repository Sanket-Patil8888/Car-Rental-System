import mongoose from "mongoose"; 

const connectDB = async () => {
    console.log("######## Connecting to MongoDB...");
    
    mongoose.connection.on('connected', () => console.log("✅ Database Connected Successfully"));
    mongoose.connection.on('error', (err) => console.error("❌ Database Connection Error:", err.message));
    mongoose.connection.on('disconnected', () => console.log('⚠️ Database Disconnected'));
    
    const uri = process.env.MONGODB_URI 
        ? (process.env.MONGODB_URI.endsWith('/car-rental') ? process.env.MONGODB_URI : `${process.env.MONGODB_URI}/car-rental`)
        : 'mongodb://127.0.0.1:27017/car-rental';

    try {
        console.log(`🔄 Connecting to Primary MongoDB: ${uri.replace(/:[^:@]+@/, ':****@')}`);
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });
        console.log("✅ Primary MongoDB connection established");
        return true;
    } catch (primaryError) {
        console.error(`⚠️ Primary connection failed (${primaryError.message}).`);
        console.log(`🔄 Attempting Fallback to Local MongoDB (mongodb://127.0.0.1:27017/car-rental)...`);
        
        try {
            await mongoose.connect('mongodb://127.0.0.1:27017/car-rental', {
                serverSelectionTimeoutMS: 3000,
            });
            console.log("🎉 Fallback to Local MongoDB succeeded!");
            return true;
        } catch (localError) {
            console.error("❌ Local MongoDB connection also failed:", localError.message);
            console.error("\n💡 FIXES:");
            console.error("1. If using MongoDB Atlas, resume your cluster in cloud.mongodb.com (Atlas pauses inactive clusters)");
            console.error("2. Check Atlas Network Access IP Whitelist (0.0.0.0/0)");
            console.error("3. Ensure local MongoDB service is running if using local DB\n");
            return false;
        }
    }
}


export default connectDB;