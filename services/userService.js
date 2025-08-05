import redis from '../config/redisClient.js';

export const setSessionToken = async (userId, token) => {
  await redis.set(`user:${userId}:token`, token);
};

export const setUserStatus = async (userId) => {
  await redis.set(`user:${userId}:status`, 'online', 'EX', 60); // 60s expiry
};

export const addRecentPage = async (userId, page) => {
  await redis.lpush(`user:${userId}:recent_pages`, page);
  await redis.ltrim(`user:${userId}:recent_pages`, 0, 4); // Keep last 5
};


export const setUserProfile = async (userId, profile) => {
  await redis.hset(`user:${userId}:profile`, profile);
};

export const addToActiveUsers = async (userId) => {
  await redis.sadd('active_users', userId);
};

export const getTTLForStatus = async (userId) => {
  const ttl = await redis.ttl(`user:${userId}:status`);
  console.log(`⌛ TTL for user:${userId}:status = ${ttl}s`);
};
