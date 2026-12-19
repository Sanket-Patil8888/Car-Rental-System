import { timingSafeEqual } from "node:crypto";

export const isValidOwnerInvite = (candidate) => {
    const configuredCode = process.env.OWNER_REGISTRATION_CODE;
    if (typeof candidate !== "string" || !configuredCode) return false;

    const candidateBuffer = Buffer.from(candidate);
    const configuredBuffer = Buffer.from(configuredCode);
    return candidateBuffer.length === configuredBuffer.length
        && timingSafeEqual(candidateBuffer, configuredBuffer);
};
