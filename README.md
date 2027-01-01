# AirVault

AirVault is a React storefront and Express API starter for Advanced Air Parts Pty Ltd. The storefront includes a responsive product browsing experience, category filtering, cart interactions, trade-account registration and sign-in, customer account views, trade support, and a sample staff dashboard.

## Run locally

Requirements: Node.js 20.19+ and MongoDB.

1. Copy `backend/.env.example` to `backend/.env` and set `JWT_SECRET` to a random secret of at least 32 characters.
2. Install dependencies with `npm install`.
3. Start the frontend and API with `npm run dev`.
4. Open `http://localhost:5173`. The API listens on `http://localhost:4000`.

The API provides `GET /api/health`, `POST /api/auth/register`, `POST /api/auth/login`, and authenticated `GET /api/auth/me`. Set `CLIENT_ORIGINS` to a comma-separated allowlist when deploying. The staff dashboard and sample product/order data are frontend preview content; connect them to authorized backend endpoints and real inventory/fulfillment data before production use.
