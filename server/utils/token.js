import jwt from "jsonwebtoken";

export const createAuthToken = (userId) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET must be configured before issuing authentication tokens");
    }

    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

export const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
