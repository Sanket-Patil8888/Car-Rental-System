# OpenRide — Car Rental System

OpenRide is a full-stack car rental application where customers can browse vehicles and submit booking requests, while fleet owners manage cars and reservations.

Repository: [Sanket-Patil8888/Car-Rental-System](https://github.com/Sanket-Patil8888/Car-Rental-System)

## Features

- Browse and search cars by location and vehicle details.
- View car information, choose rental dates and options, and submit a booking request.
- Calculate booking totals on the server using stored car rates.
- View customer bookings and booking status.
- Give fleet owners tools to list cars, manage availability, review bookings, and view dashboard data.
- Restrict owner operations with role checks and an owner invite code.
- Upload car and profile images through ImageKit.

> Checkout creates a booking request. No payment provider is integrated, so the selected payment method does not charge a card or transfer funds.

## Technologies

- **Frontend:** React 19, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB
- **Authentication and uploads:** JSON Web Tokens, bcrypt, Multer, ImageKit
- **Quality and automation:** ESLint, Node.js test runner, GitHub Actions

## Architecture

```text
React browser application
          │ HTTP/JSON + JWT
          ▼
Express API ─────── ImageKit (optional image uploads)
          │
          ▼
       MongoDB
```
## Screenshot 

<img width="1897" height="860" alt="Screenshot 2026-12-19 163232" src="https://github.com/user-attachments/assets/4e63b576-8007-4cde-a5f4-e3d2688c8928" />
<img width="1910" height="876" alt="Screenshot 2026-12-19 163156" src="https://github.com/user-attachments/assets/ba51df27-db14-4083-b300-206aee159775" />
<img width="1885" height="843" alt="Screenshot 2026-12-19 163119" src="https://github.com/user-attachments/assets/f13dfa23-f28f-4418-b40f-a51e09aedb50" />




The client uses React pages and a shared context for application state. The Express API organizes endpoints into routes, authentication middleware, controllers, and Mongoose models. The server validates booking dates and calculates prices using database car data rather than client-submitted totals.

## Setup and installation

### Requirements

- Node.js 22 or newer
- MongoDB running locally or a reachable MongoDB instance
- ImageKit account and credentials if image uploads are needed

### Install

From the repository root in PowerShell:

```powershell
Copy-Item server\.env.example server\.env
Copy-Item Client\.env.example Client\.env
npm ci --prefix server
npm ci --prefix Client
```

Edit `server\.env`:

- Set a unique, long `JWT_SECRET` and a private `OWNER_REGISTRATION_CODE`.
- For local sample data, set unique `SEED_OWNER_PASSWORD` and `SEED_CUSTOMER_PASSWORD` values. Seeding is skipped if either is missing. Sample accounts are `sanket@openride.in` and `prateek@openride.in`; use the passwords you set.
- `MONGODB_URI` defaults to local MongoDB. The server adds the `car-rental` database name if it is not already present.
- Set `IMAGEKIT_PUBLIC_KEY`, `IMAGEKIT_PRIVATE_KEY`, and `IMAGEKIT_URL_ENDPOINT` to enable image uploads. They are optional for starting the API.

Keep private environment values out of source control. The client API URL defaults to `http://localhost:5000`; adjust `Client\.env` if your API runs elsewhere.

## Run the application

Start the backend and frontend in separate PowerShell terminals from the repository root:

```powershell
npm --prefix server start
npm --prefix Client run dev
```

Open the local URL printed by Vite. To try the owner dashboard, sign in with the seeded owner account and the `SEED_OWNER_PASSWORD` configured above. Customer accounts use `SEED_CUSTOMER_PASSWORD`.

## Demonstration

1. Browse the car list and open a vehicle's details.
2. Choose pickup and return dates, review the calculated estimate, and submit a booking request.
3. Open **My Bookings** to view the submitted request and its status.
4. Sign in as the seeded fleet owner to review bookings and manage the fleet. Adding cars or uploading profile images requires ImageKit configuration.

No screenshots are included yet; these steps provide a short walkthrough of the main customer and owner flows.

## Tests and checks

```powershell
npm --prefix Client run lint
npm --prefix Client run build
npm --prefix server test
```

GitHub Actions runs the client lint/build and server tests on pushes and pull requests.

## API overview

- `POST /api/user/register`, `POST /api/user/login`: account creation and login
- `GET /api/user/data`, `GET /api/user/cars`: current user and available cars
- `/api/owner/*`: owner-only fleet, image, and dashboard operations; `POST /api/owner/change-role` requires a valid owner invite code
- `POST /api/bookings/check-availability`, `POST /api/bookings/create`: date availability and booking requests
- `GET /api/bookings/user`: current user's bookings
- `GET /api/bookings/owner`, `POST /api/bookings/change-status`: owner booking management

Send the JWT from login in the `Authorization` header (either as the token or `Bearer <token>`). Tokens expire after one day. Bookings must start within one year and cannot exceed 30 days. Image uploads accept JPEG, PNG, and WebP files up to 5 MB; the server checks both declared MIME type and file signature.

## AI development experience

I used Code0 to analyze, implement, and verify improvements to this project, including:

- Reviewing the existing frontend/backend structure and identifying startup, lint, and security gaps.
- Hardening authentication and owner authorization, including invite-code protection and expiring JWTs.
- Implementing server-side booking price calculation, date validation, and protection against overlapping reservations.
- Adding backend regression tests, CI workflow, environment examples, and project setup documentation.
