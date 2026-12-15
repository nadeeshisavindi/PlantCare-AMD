

## Features
- email/password authentication (firebase Auth)
- full CRUD for Plants and Care Tasks (firestore, real-time updates)
- recurring tasks (daily / weekly / monthly) - completing one creates the next
- camera photo for each plant (expo-image-picker)
- local reminder notifications on the task due date (expo-notifications)
- Ddashboard with due today / overdue counters, search and filters
- tab + stack navigation
- global state with react context (auth, data, Lloader)

## tech Stack
expo SDK 58, Expo Router, ts, nativeWind, firebase authentication, firestore

## setup
1. Create a Firebase project, enable authentication > email/password and create a firestore database.
2. copy your Firebase web config into `src/config/firebaseConfig.ts`.
3. paste the contents of `firestore.rules` into Firestore > Rules and publish.
4. install and run:
   
 npm install
 
   $env:EXPO_TOKEN="we_2rNH9XKkON09QH6-S2Wda6bflZA5YjVxoBBp-"
   
   npm expo whoami
   
   npx expo start
   
5. Scan the QR code with Expo Go.

## android APK
download: https://expo.dev/accounts/nadeeshi/projects/plantcare-mobile/builds/1890bb61-6e27-4e70-8d5d-bda555dc4762

build command: `eas build -p android --profile preview`

## project structure

src/app        screens (auth, dashboard: home, plants, tasks, profile)
src/context    AuthContext, DataContext, LoaderContext
src/service    firebase, auth, plant, task, notification services
src/components reusable UI components
src/types      TypeScript types
src/utils      date and image helpers
