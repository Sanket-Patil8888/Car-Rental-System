const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_BOOKING_DAYS = 30;
const MAX_BOOKING_ADVANCE_DAYS = 365;
const CHILD_SEAT_PRICE_PER_DAY = 200;
const TAX_RATE = 0.05;

export const bookingRangesOverlap = (existing, pickupDate, returnDate) => (
    new Date(existing.pickupDate) < new Date(returnDate)
    && new Date(existing.returnDate) > new Date(pickupDate)
);

export const validateBookingDates = (pickupDate, returnDate, now = new Date()) => {
    const pickup = new Date(pickupDate);
    const returned = new Date(returnDate);
    const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());

    if (!Number.isFinite(pickup.getTime()) || !Number.isFinite(returned.getTime())) {
        return { error: "Pickup and return dates must be valid" };
    }

    if (pickup.getTime() < today) {
        return { error: "Pickup date cannot be in the past" };
    }

    if (pickup.getTime() > today + MAX_BOOKING_ADVANCE_DAYS * DAY_MS) {
        return { error: "Pickup date cannot be more than one year away" };
    }

    if (returned <= pickup) {
        return { error: "Return date must be after pickup date" };
    }

    const days = Math.ceil((returned.getTime() - pickup.getTime()) / DAY_MS);
    if (days > MAX_BOOKING_DAYS) {
        return { error: `Bookings cannot exceed ${MAX_BOOKING_DAYS} days` };
    }

    return {
        pickup,
        returned,
        days
    };
};

export const calculateBookingQuote = ({
    car,
    days,
    pickupLocation,
    dropLocation,
    withInsurance = true,
    withDriver = false,
    withChildSeat = false,
    estimatedDistance = 0
}) => {
    if (typeof withInsurance !== "boolean" || typeof withDriver !== "boolean" || typeof withChildSeat !== "boolean") {
        return { error: "Booking options must be boolean values" };
    }

    if (!Number.isFinite(estimatedDistance) || estimatedDistance < 0) {
        return { error: "Estimated distance must be a non-negative number" };
    }

    if (withDriver && !car.driverAvailable) {
        return { error: "A driver is not available for this car" };
    }

    const rentalCost = car.pricePerDay * days;
    const insuranceCost = withInsurance ? (car.insurance || 0) * days : 0;
    const driverCost = withDriver ? (car.driverPricePerDay || 0) * days : 0;
    const childSeatCost = withChildSeat ? CHILD_SEAT_PRICE_PER_DAY * days : 0;
    const oneWayCharge = pickupLocation !== dropLocation ? (car.oneWayDropCharge || 0) : 0;
    const includedDistance = (car.dailyKmLimit || 0) * days;
    const extraKmCharge = Math.max(0, estimatedDistance - includedDistance) * (car.extraKmCharge || 0);
    const subtotal = rentalCost + insuranceCost + driverCost + childSeatCost + oneWayCharge + extraKmCharge;
    const taxAmount = Math.round(subtotal * TAX_RATE);

    return {
        days,
        rentalCost,
        insuranceCost,
        driverCost,
        childSeatCost,
        oneWayCharge,
        extraKmCharge,
        taxAmount,
        securityDeposit: car.securityDeposit || 0,
        price: subtotal + taxAmount
    };
};
