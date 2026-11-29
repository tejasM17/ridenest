# Repository Guidelines

For the app's SDK and dependency baseline, official documentation links, and
the recorded Metro web bundling fix, see [project-memory.md](./project-memory.md).

## Project Structure

This repository is a React Native app built with Expo Router. Route screens and API handlers live under `app/`: `(auth)` contains authentication routes, `(root)` contains the main ride flow, and `(api)` contains server endpoints. Shared UI belongs in `components/`; reusable helpers in `lib/`; app constants in `constants/`; Zustand state in `store/`; and shared TypeScript declarations in `types/`. Images, icons, and fonts are under `assets/`. Keep route-specific code with its route and extract genuinely reusable behavior into the shared directories.

## Development Commands

- `npm install` installs dependencies from `package-lock.json`.
- `npm start` starts the Expo development server; use `npm run android`, `npm run ios`, or `npm run web` to launch a target.
- `npm run lint` runs Expo ESLint checks.
- `npm test` starts Jest in watch mode (`jest-expo` preset); use the interactive controls to run or filter tests.

Set local service credentials in `.env` as documented in `README.md`. Never commit `.env` or real credentials.

## Coding Style

Use TypeScript for application code, with strict type checking and the `@/*` path alias configured in `tsconfig.json`. Follow the existing two-space formatting. Components use PascalCase filenames (for example, `RideCard.tsx`); hooks and utilities use camelCase. Keep imports alphabetized within groups and separated by blank lines. ESLint enforces Expo and Prettier rules, including import ordering and formatting; run `npm run lint` before submitting.

## Testing

Jest with `jest-expo` is configured, but no dedicated test directory or coverage threshold is currently defined. Name tests after the behavior or module under test (for example, `lib/utils.test.ts`) and place them near the related code or in a `__tests__` directory. Add focused tests for changed logic and run `npm test` when relevant.

## Commits and Pull Requests

Git history is unavailable in this checkout, so no established commit convention could be confirmed. Use short, imperative commit subjects (for example, `Add ride confirmation validation`) and keep each commit focused. Pull requests should explain the user-visible change, note setup or configuration changes, link any related issue, and include screenshots for UI changes. Mention lint and test results, including any checks that could not be run.


run on emulator : 
```
export ANDROID_HOME=/home/tej/Android/Sdk
export ANDROID_SDK_ROOT=$ANDROID_HOME
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator
npx expo start --clear
```