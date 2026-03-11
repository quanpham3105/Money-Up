import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try {
        const userId = req.user?.id || req.ip;

        const { success } = await ratelimit.limit(`rate-limit-${userId}`);

        if (!success) {
            return res.status(429).json({ message: "Too many requests, please try again later.", userId })
        }

        next();
    } catch (error) {
        console.log("Rate limit error", error);
        next(error)
    }
}

export default rateLimiter