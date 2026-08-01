import app from './app.js';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';

const PORT = Number(process.env.PORT || 4000);
const requiredEnvVars = ['JWT_SECRET', 'ADMIN_EMAIL', 'ADMIN_PASSWORD'];
const missingEnvVars = requiredEnvVars.filter((name) => !process.env[name] || process.env[name].trim() === '');

if (missingEnvVars.length > 0) {
    console.error(`Missing required environment variables: ${missingEnvVars.join(', ')}`);
    process.exit(1);
}

const startServer = async () => {
    try {
        await connectDB();
        await connectCloudinary();
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Buyora backend listening on http://0.0.0.0:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start Buyora backend:', error);
        process.exit(1);
    }
};

startServer();