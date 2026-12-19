import test from "node:test";
import assert from "node:assert/strict";
import { requireOwner } from "../middleware/auth.js";
import { isValidOwnerInvite } from "../configs/ownerInvite.js";
import { createAuthToken, escapeRegex } from "../utils/token.js";
import jwt from "jsonwebtoken";
import { isAllowedImageMime, isSupportedImageBuffer } from "../middleware/multer.js";

test("requires owner role for owner-only operations", () => {
    let advanced = false;
    requireOwner({ user: { role: "owner" } }, {}, () => {
        advanced = true;
    });
    assert.equal(advanced, true);
});

test("rejects non-owners with HTTP 403", () => {
    let responseStatus;
    let responseBody;
    const res = {
        status(status) {
            responseStatus = status;
            return this;
        },
        json(body) {
            responseBody = body;
            return this;
        }
    };

    requireOwner({ user: { role: "user" } }, res, () => {
        assert.fail("non-owner must not continue");
    });

    assert.equal(responseStatus, 403);
    assert.equal(responseBody.success, false);
});

test("accepts only a configured owner invite code", () => {
    const previousCode = process.env.OWNER_REGISTRATION_CODE;
    process.env.OWNER_REGISTRATION_CODE = "private-code";
    try {
        assert.equal(isValidOwnerInvite("private-code"), true);
        assert.equal(isValidOwnerInvite("wrong-code"), false);
        assert.equal(isValidOwnerInvite(undefined), false);
    } finally {
        if (previousCode === undefined) delete process.env.OWNER_REGISTRATION_CODE;
        else process.env.OWNER_REGISTRATION_CODE = previousCode;
    }
});

test("escapes regex input and rejects unsafe upload file types", () => {
    assert.equal(escapeRegex("a.+(b)"), "a\\.\\+\\(b\\)");
    assert.equal(isAllowedImageMime("image/png"), true);
    assert.equal(isAllowedImageMime("text/html"), false);
    assert.equal(isSupportedImageBuffer(Buffer.from([0xff, 0xd8, 0xff, 0x00])), true);
    assert.equal(isSupportedImageBuffer(Buffer.from("not an image")), false);
});

test("signs authentication tokens with a one-day expiration", () => {
    const previousSecret = process.env.JWT_SECRET;
    process.env.JWT_SECRET = "test-secret-for-token-expiry";
    try {
        const token = createAuthToken("user-id");
        const decoded = jwt.decode(token);
        assert.equal(decoded.exp - decoded.iat, 24 * 60 * 60);
    } finally {
        if (previousSecret === undefined) delete process.env.JWT_SECRET;
        else process.env.JWT_SECRET = previousSecret;
    }
});
