import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';
import { rateLimiter } from './middleware/rateLimiter.js';

// App Config
const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

const allowedOrigins = (process.env.CORS_ALLOWED_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174,http://localhost:4000,http://127.0.0.1:4000').split(',').map((origin) => origin.trim()).filter(Boolean);

app.use(express.json({ limit: '10mb' }));
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
            return;
        }
        callback(null, false);
    },
    credentials: true,
}));

app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
});

// Global Rate Limiting using Redis (fails open if Redis is unavailable)
app.use(rateLimiter({
    keyPrefix: 'global-api',
    limit: 500,
    windowSeconds: 15 * 60
}));

// API Endpoints
app.use('/api/users', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);

app.get('/', (req, res) => {
    res.json({ success: true, message: 'Buyora API is running.' });
});

export default app;
