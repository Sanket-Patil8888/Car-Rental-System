# Car Rental System

OpenRide is a React/Vite rental-car client backed by an Express API and MongoDB. The client includes customer and fleet-owner pages; the API handles users, cars, owner operations, and bookings.

## Requirements

- Node.js 22 or newer
- MongoDB running locally, or a reachable MongoDB URI
- ImageKit credentials only if you want to upload car/profile images

## Local setup

From the repository root in PowerShell:

```powershell
Copy-Item server\.env.example server\.env
Copy-Item Client\.env.example Client\.env
npm ci --prefix server
npm ci --prefix Client
```

Edit `server\.env` and set a unique, long `JWT_SECRET` and a private `OWNER_REGISTRATION_CODE`. Keep these values out of source control. `MONGODB_URI` defaults to local MongoDB; the server adds the `car-rental` database name if it is not already present. The client base URL defaults to `http://localhost:5000`.

To create the sample owner, customer, cars, and bookings, set unique `SEED_OWNER_PASSWORD` and `SEED_CUSTOMER_PASSWORD` values in `server\.env`. Seeding is skipped when either value is missing. The sample accounts use `sanket@openride.in` and `prateek@openride.in`; their passwords are the values you set. An owner invite code is required before a customer can become a fleet owner.

Set all three `IMAGEKIT_*` variables in `server\.env` to enable uploads. The API can start without them, but upload endpoints return a configuration error until they are set.

Start the backend and frontend in separate terminals:

```powershell
npm --prefix server start
npm --prefix Client run dev
```

## Checks

```powershell
npm --prefix Client run lint
npm --prefix Client run build
npm --prefix server test
```

GitHub Actions runs the same client lint/build and server tests on pushes and pull requests.

## API overview

- `POST /api/user/register`, `POST /api/user/login`: account creation and login
- `GET /api/user/data`, `GET /api/user/cars`: current user and available cars
- `/api/owner/*`: owner-only fleet, image, and dashboard operations; `POST /api/owner/change-role` requires a valid owner invite code
- `POST /api/bookings/check-availability`, `POST /api/bookings/create`: date availability and booking requests
- `GET /api/bookings/user`: current user's bookings
- `GET /api/bookings/owner`, `POST /api/bookings/change-status`: owner booking management

Send the JWT from login in the `Authorization` header (either as the token or `Bearer <token>`). Tokens expire after one day. Booking dates must be within the next year, and a rental cannot exceed 30 days. Booking totals are calculated by the server from stored car rates and selected options; client-submitted prices are not used.

Uploads accept JPEG, PNG, and WebP files up to 5 MB; the server checks both the declared type and file signature.

The checkout currently records a booking request only. No payment provider is integrated, so selecting a payment method does not charge a card or transfer funds.
