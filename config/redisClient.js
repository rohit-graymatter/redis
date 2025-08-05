import Redis from "ioredis";

const redis = new Redis();

redis.on('connect', () => {
    console.log("Connected successfully");
});

redis.on('error', (err) => {
    console.error("Failed to connect:", err);
});

export default redis;
