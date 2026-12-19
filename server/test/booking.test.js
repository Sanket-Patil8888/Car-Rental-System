import test from "node:test";
import assert from "node:assert/strict";
import {
    bookingRangesOverlap,
    calculateBookingQuote,
    validateBookingDates
} from "../utils/booking.js";

const fixedNow = new Date("2026-12-19T12:00:00.000Z");
const car = {
    pricePerDay: 1000,
    insurance: 100,
    driverAvailable: true,
    driverPricePerDay: 500,
    dailyKmLimit: 100,
    extraKmCharge: 10,
    oneWayDropCharge: 300,
    securityDeposit: 1000
};

test("validates a future rental range and calculates billable days", () => {
    const dates = validateBookingDates("2026-12-20", "2026-12-22", fixedNow);
    assert.equal(dates.error, undefined);
    assert.equal(dates.days, 2);
});

test("rejects malformed, past, and non-positive date ranges", () => {
    assert.match(validateBookingDates("not-a-date", "2026-12-22", fixedNow).error, /valid/);
    assert.match(validateBookingDates("2026-12-18", "2026-12-22", fixedNow).error, /past/);
    assert.match(validateBookingDates("2026-12-20", "2026-12-20", fixedNow).error, /after/);
});

test("limits rentals to 30 days and pickup dates to one year ahead", () => {
    assert.match(validateBookingDates("2026-12-20", "2027-01-20", fixedNow).error, /cannot exceed 30 days/);
    assert.match(validateBookingDates("2027-12-20", "2027-12-21", fixedNow).error, /one year away/);
});

test("detects overlaps while allowing adjacent reservations", () => {
    const existing = { pickupDate: "2026-12-20", returnDate: "2026-12-22" };
    assert.equal(bookingRangesOverlap(existing, "2026-12-21", "2026-12-23"), true);
    assert.equal(bookingRangesOverlap(existing, "2026-12-22", "2026-12-24"), false);
});

test("calculates every booking charge using car-stored rates", () => {
    const quote = calculateBookingQuote({
        car,
        days: 2,
        pickupLocation: "Pune",
        dropLocation: "Mumbai",
        withInsurance: true,
        withDriver: true,
        withChildSeat: true,
        estimatedDistance: 250
    });

    assert.deepEqual(quote, {
        days: 2,
        rentalCost: 2000,
        insuranceCost: 200,
        driverCost: 1000,
        childSeatCost: 400,
        oneWayCharge: 300,
        extraKmCharge: 500,
        taxAmount: 220,
        securityDeposit: 1000,
        price: 4620
    });
});

test("rejects unavailable options and invalid estimated distances", () => {
    assert.match(calculateBookingQuote({
        car: { ...car, driverAvailable: false },
        days: 1,
        pickupLocation: "Pune",
        dropLocation: "Pune",
        withDriver: true
    }).error, /not available/);
    assert.match(calculateBookingQuote({
        car,
        days: 1,
        pickupLocation: "Pune",
        dropLocation: "Pune",
        estimatedDistance: -1
    }).error, /non-negative/);
});
