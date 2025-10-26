import mongoose from 'mongoose';
import 'dotenv/config'; 
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error("MONGO_URI is not defined in the .env file");
    }
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected successfully!.');
  } catch (error) {
    console.error('Could not connect to MongoDB:', error);
    process.exit(1);
  }
};

export default connectDB;