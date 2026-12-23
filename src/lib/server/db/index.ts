import { createClient } from "redis";

export * from "./schema";
export * from "./connect";
export * from "./views";

export const redis = createClient({
    url: `redis://${process.env.REDIS_USERNAME}:${process.env.REDIS_PASSWORD}@${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`,
});
await redis.connect();
