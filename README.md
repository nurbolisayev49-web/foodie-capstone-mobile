# Foodie Capstone Mobile App

Expo / React Native recipe app with local account registration and sign-in, a TheMealDB recipe feed, detail pages, favorites, personal recipe CRUD, settings, a local-storage inspection screen, and configurable local notifications.

## Start

1. Install Node.js and Expo Go.
2. Run `npm install` in this folder.
3. Run `npx expo start` and scan the QR code.

The recipe feed uses the public TheMealDB API (search, categories, and recipe lookup). Favorites, personal recipes, settings, and a local demo session are saved with AsyncStorage. `USER_STORIES.md` contains all nine user stories.

This is a course demo: authentication is local to the device and is not a production account service. Expo local notifications work in Expo Go; remote push notifications on Android require a development build.
