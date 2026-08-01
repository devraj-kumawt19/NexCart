import mongoose from 'mongoose';

const connectDB = async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://mongo:27017';
    const databaseName = 'e-commerce';
    const connectionString = `${mongoUri.replace(/\/$/, '')}/${databaseName}`;

    mongoose.connection.on('connected', () => {
        console.log(`MongoDB connected successfully to ${connectionString}`);
    });

    mongoose.connection.on('error', (error) => {
        console.error('MongoDB connection error:', error);
    });

    await mongoose.connect(connectionString, {
        serverSelectionTimeoutMS: 8000,
    });
};

export default connectDB;