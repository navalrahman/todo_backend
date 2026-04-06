import mongoose from 'mongoose';
import env from 'dotenv';
env.config()


const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('✅ Database connected');
    } catch (error) {
        console.error('❌ DB connection failed:', error.message);
        process.exit(1);
    }
};

export default connectDB;