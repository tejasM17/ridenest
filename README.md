# RideNest

RideNest is a full-stack ride booking app built with Expo and React Native. It includes account authentication, location and place search, nearby driver selection, ride history, and a Stripe payment flow.

## Tech stack

- React Native, Expo, and Expo Router
- Clerk authentication
- Neon serverless Postgres
- Google Places and Directions APIs
- Stripe payments
- Zustand state management and NativeWind styling

## Features

- Sign up and sign in with Clerk
- Search for destinations with Google Places autocomplete
- View the current location and nearby drivers on a map
- Compare driver estimates and confirm a ride
- Pay with Stripe and view recent rides

## Quick start

### Prerequisites

- Node.js 20 LTS or newer and npm
- Expo Go on a physical device, or an Android/iOS simulator
- Accounts and API keys for the services used by the features you want to run

### Install dependencies

```bash
npm install
```

### Configure environment variables

Copy `.env.example` to `.env` in the project root and fill in the credentials you need:

```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=
EXPO_PUBLIC_PLACES_API_KEY=
EXPO_PUBLIC_DIRECTIONS_API_KEY=
EXPO_PUBLIC_GEOAPIFY_API_KEY=
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Use your computer's LAN IP for a physical phone; localhost works in a simulator.
EXPO_PUBLIC_SERVER_URL=http://localhost:8081

# Server-only credentials. Do not add the EXPO_PUBLIC_ prefix.
DATABASE_URL=
STRIPE_SECRET_KEY=
```

The public Clerk key is required to start the app. Ride and driver API endpoints need `DATABASE_URL` and the `users`, `drivers`, and `rides` tables. Payment endpoints also need `STRIPE_SECRET_KEY`. Place search, directions, and ride card map images use their corresponding public API keys. Values prefixed with `EXPO_PUBLIC_` are bundled into the client; never put server secrets under that prefix. Keep `.env` local and do not commit it.

Create the database tables by running [`database/schema.sql`](./database/schema.sql) in the Neon SQL Editor (or against your Postgres database with `psql`). To add the sample drivers shown in the map flow, run [`database/seed.sql`](./database/seed.sql) after the schema. The seed can be run more than once.

Create credentials in the provider dashboards:

- [Clerk](https://clerk.com/) — create an Expo application and use its publishable key.
- [Neon](https://neon.tech/) — create a Postgres database and copy its connection string into `DATABASE_URL`.
- [Google Cloud](https://console.cloud.google.com/) — enable Places and Directions APIs and create a key for `EXPO_PUBLIC_PLACES_API_KEY` and `EXPO_PUBLIC_DIRECTIONS_API_KEY`.
- [Geoapify](https://www.geoapify.com/) — create a key for ride card map images.
- [Stripe](https://dashboard.stripe.com/) — use test keys while developing; the publishable key goes in `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY` and the secret key goes in `STRIPE_SECRET_KEY`.

### Start Expo

```bash
npm start
```

Scan the QR code with Expo Go, or press `a` or `i` to launch an Android or iOS simulator. To run in a browser, use `npm run web` or press `w` in the Expo terminal.

Expo Router API endpoints run through the Expo development server. Open the app from that server; a static preview does not provide the API endpoints. If requests fail, confirm the server is running and check the URL:

- **Physical phone:** set `EXPO_PUBLIC_SERVER_URL` to your computer's Wi-Fi IP, such as `http://192.168.1.25:8081`. Connect both devices to the same network, allow local network access through your firewall, and restart Expo after changing `.env`.
- **Simulator:** `http://localhost:8081` normally reaches the development server on the same computer.
- **Web:** use the URL opened by `npm run web` while Expo is running.

For a quick API connectivity check while Expo is running, open `http://localhost:8081/driver` in a browser. A JSON response (including a database error if `DATABASE_URL` is not configured) means the request reached the API route. A browser network error usually means Expo is stopped or the configured host/port cannot be reached.

Current location also requires location services to be enabled and permission granted to Expo Go or the browser. Browser location access requires a secure context, such as `localhost`, and browser permission.

## Project structure

```text
app/
  (auth)/       Authentication routes
  (root)/       Ride booking and tab screens
  (api)/        Expo Router API endpoints
components/     Shared UI components
constants/      App assets and constants
lib/            API, authentication, map, and utility helpers
store/          Zustand state
types/          Shared TypeScript declarations
database/       Postgres schema and sample driver data
```

## Code resources

- [`tailwind.config.js`](./tailwind.config.js) — NativeWind theme, colors, and font families.
- [`types/type.d.ts`](./types/type.d.ts) — shared app and API data types.
- [`lib/fetch.ts`](./lib/fetch.ts) — API URL resolution and fetch hook.
- [`lib/map.ts`](./lib/map.ts) — map region, driver markers, and route estimates.
- [`store/index.ts`](./store/index.ts) — shared location and driver state.
- [`assets/`](./assets/) — app images, icons, and Plus Jakarta Sans fonts.
- [`project-memory.md`](./project-memory.md) — Expo SDK baseline, platform notes, and official documentation.

## Useful commands

```bash
npm start       # Start the Expo development server
npm run android # Start Expo for Android
npm run ios     # Start Expo for iOS
npm run web     # Start Expo for web
npm run lint    # Run Expo ESLint
npm test        # Start Jest in watch mode
```

