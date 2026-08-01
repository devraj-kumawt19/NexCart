import { createClient } from 'redis';

const redisUrl = process.env.REDIS_URL || 'redis://redis:6379';
let redisClient = null;

try {
    redisClient = createClient({ url: redisUrl });
    redisClient.on('error', (error) => {
        console.warn('Redis unavailable, continuing without rate limiting:', error.message);
    });
    await redisClient.connect();
    console.log(`Redis connected successfully to ${redisUrl}`);
} catch (error) {
    console.warn('Redis not available; continuing without rate limiting.', error.message);
}

export default redisClient;