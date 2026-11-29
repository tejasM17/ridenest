# RideNest Project Memory

## Project and SDK baseline

RideNest is an Expo Router React Native app. The lockfile resolves these core
versions in this checkout:

| Package | Declared range | Locked version |
| --- | --- | --- |
| Expo SDK (`expo`) | `~51.0.22` | `51.0.26` |
| React Native | `^0.74.3` | `0.74.3` |
| React | `18.2.0` | `18.2.0` |
| React DOM | `18.2.0` | `18.2.0` |
| Expo Router | `~3.5.18` | `3.5.21` |
| Expo Metro runtime | `~3.2.1` | `3.2.1` |
| React Native Web | `~0.19.10` | `0.19.12` |
| Stripe React Native | `^0.38.4` | `0.38.4` |
| TypeScript | `~5.3.3` | `5.3.3` |

Other Expo modules and their locked versions: `expo-constants 16.0.2`,
`expo-font 12.0.9`, `expo-linking 6.3.1`,
`expo-local-authentication 14.0.1`, `expo-location 17.0.1`,
`expo-secure-store 13.0.2`, `expo-splash-screen 0.27.5`,
`expo-status-bar 1.12.1`, `expo-system-ui 3.0.7`, and
`expo-web-browser 13.0.3`.

Other platform and service integrations: Clerk Expo `2.1.0`, Neon Serverless
`0.9.4`, Stripe JS `16.7.0`, React Native Maps `1.14.0`, Maps Directions
`1.9.0`, Google Places Autocomplete `2.5.6`, Reanimated `3.10.1`, Gesture
Handler `2.16.2`, Safe Area Context `4.10.5`, Screens `3.31.1`, NativeWind
`2.0.11`, and Zustand `4.5.4`.

Treat `package-lock.json` as the installed dependency source of truth. Keep
Expo modules aligned with the SDK 51 compatibility table when changing the
dependency set. Recheck that table before upgrading the Expo SDK.

## Web bundling issue and project fix

The Stripe React Native helper imports React Native's private
`react-native/Libraries/Components/TextInput/TextInputState` module, which
imports a native-only `Libraries/Utilities/Platform` implementation that Metro
cannot resolve for web. RideNest keeps Stripe imports inside
`components/Payment.tsx` and `components/StripeProvider.tsx`; Metro selects the
web files for web builds. The native `react-native-maps` package also has no
web map implementation here, so `components/Map.web.tsx` supplies a platform
fallback. The native payment sheet and live map remain available on iOS and
Android.

Keep Stripe and native map imports out of shared route and UI modules that are
included on web. Avoid editing files inside `node_modules`; those changes are
lost on reinstall. If the Stripe or React Native versions change, verify the
platform specific component resolution and build both web and native targets.

## Official documentation

- [Expo SDK 51 documentation](https://docs.expo.dev/versions/v51.0.0/)
- [Expo SDK 51 compatibility list](https://docs.expo.dev/versions/v51.0.0/)
- [Expo Router documentation](https://docs.expo.dev/router/introduction/)
- [Expo Metro configuration](https://docs.expo.dev/guides/customizing-metro/)
- [Metro custom resolver](https://metrobundler.dev/docs/resolution/)
- [Expo platform-specific modules](https://docs.expo.dev/router/advanced/platform-specific-modules/)
- [React Native 0.74 documentation](https://reactnative.dev/docs/0.74/getting-started)
- [React Native platform-specific code](https://reactnative.dev/docs/platform-specific-code)
- [React Native Web documentation](https://necolas.github.io/react-native-web/)
- [Stripe React Native SDK documentation](https://stripe.dev/stripe-react-native/)
- [React Native Maps platform support](https://github.com/react-native-maps/react-native-maps)
- [Clerk Expo documentation](https://clerk.com/docs/expo/getting-started/quickstart)
- [Neon Serverless driver documentation](https://neon.tech/docs/serverless/serverless-driver)
- [Expo web setup](https://docs.expo.dev/workflow/web/)
- [Expo environment variables](https://docs.expo.dev/guides/environment-variables/)
- [Expo Router static rendering](https://docs.expo.dev/router/reference/static-rendering/)

## API routes and JSON contracts

Expo Router API route groups are omitted from the public URL. The client helper
in `lib/fetch.ts` removes `(api)` and `(stripe)` from paths, so requests such as
`/(api)/(stripe)/create` reach `/create`. The development server base URL comes
from `EXPO_PUBLIC_SERVER_URL`, then Expo's Metro host, then `http://localhost:8081`.

These are the app's own API routes. There are currently no update (`PUT` or
`PATCH`) or delete (`DELETE`) handlers; the write operations create records or
Stripe payment objects.

| Method and URL | Operation | Request JSON | Successful response JSON |
| --- | --- | --- | --- |
| `GET /driver` | Read all driver rows from `drivers`. | None | `{ "data": Driver[] }`. Driver rows include `id`, `first_name`, `last_name`, `profile_image_url`, `car_image_url`, `car_seats`, and `rating`. |
| `POST /user` | Create a user row. Called after email sign-up verification or Google OAuth sign-up. | `{ "name": string, "email": string, "clerkId": string }` | HTTP 201: `{ "data": ... }` with the database insert result. |
| `GET /ride/:id` | Read rides for the user ID in the path, newest first. | None; `:id` is the user ID (Clerk ID as used by the client). | `{ "data": Ride[] }`. Each ride includes `ride_id`, origin/destination address and coordinates, `ride_time`, `fare_price`, `payment_status`, `created_at`, and a `driver` object with driver ID, name, profile/car image URLs, seat count, and rating. |
| `POST /ride/create` | Create a ride row after payment confirmation. | `{ "origin_address": string, "destination_address": string, "origin_latitude": number, "origin_longitude": number, "destination_latitude": number, "destination_longitude": number, "ride_time": string, "fare_price": number, "payment_status": string, "driver_id": number, "user_id": string }` | HTTP 201: `{ "data": Ride }` with the inserted row (`RETURNING *`). |
| `POST /create` | Find or create a Stripe customer, then create an ephemeral key and PaymentIntent. | `{ "name": string, "email": string, "amount": string | number }`. The app also sends `paymentMethodId`, but this handler does not use it. Amount is interpreted as whole USD and multiplied by 100 cents. | `{ "paymentIntent": Stripe PaymentIntent, "ephemeralKey": Stripe EphemeralKey, "customer": string }` where `customer` is the Stripe customer ID. |
| `POST /pay` | Attach a payment method to a Stripe customer and confirm a PaymentIntent. | `{ "payment_method_id": string, "payment_intent_id": string, "customer_id": string, "client_secret"?: string }`. `client_secret` is accepted in the body but unused by the handler. | `{ "success": true, "message": "Payment successful", "result": Stripe PaymentIntent }`. |

The user and ride creation handlers return `{ "error": "Missing required fields" }`
with HTTP 400 when required values are missing; database/server failures return
`{ "error": "Internal Server Error" }` with HTTP 500. `/driver` and
`/ride/:id` also return the generic 500 body on failure. `/pay` catches
Stripe failures and returns the same 500 body. `/create` validates required
fields with HTTP 400 but does not wrap Stripe calls in a catch handler.

### External API requests

- Google Maps Directions API: `GET https://maps.googleapis.com/maps/api/directions/json`
  is called in `lib/map.ts` for driver-to-user and user-to-destination routes.
  Query parameters are `origin=latitude,longitude`,
  `destination=latitude,longitude`, and the configured `key`. The app reads
  `routes[0].legs[0].duration.value` (seconds); it does not send a JSON body.
- Google Places Autocomplete is used by the location input component; its
  autocomplete and place-details requests are made by the dependency. The app
  consumes the selected place's address and coordinates.
- Geoapify Static Maps is requested by ride cards as an image URL with map
  style, dimensions, destination longitude/latitude, zoom, and API key. It is
  an image request rather than a JSON API call.
- Clerk handles authentication and account verification through its SDK; it is
  not an app-owned route. Neon is accessed by the route handlers through SQL,
  not through additional HTTP endpoints.

## Project commands

- `npm install` installs the lockfile dependencies.
- `npm start` starts Expo; use `npm run web` for web development.
- `npm run lint` runs Expo ESLint.
- `npm test` starts Jest in watch mode.

Credentials belong in the local `.env` file and must not be committed.
