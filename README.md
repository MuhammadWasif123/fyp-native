# FYP Expo App (React Native + Expo)

This is a **ready-to-run** Expo app that mirrors a typical MERN frontend and talks to your existing Node/MySQL backend.

## 1) Prerequisites
- Install **Node.js 18+** and **Expo CLI** (`npm i -g expo@latest`).
- Install the Expo Go app on your phone (Android/iOS).

## 2) Install deps
```bash
npm install
# or: pnpm i / yarn
```

## 3) Configure backend URL
Set the base URL your backend already exposes:
- Open `src/api/client.js` and replace `http://YOUR-BACKEND-URL:PORT/api`
  with your real URL (e.g., `http://192.168.10.5:3000/api`).

Optional (Expo env var):
- Run with `EXPO_PUBLIC_API_BASE_URL=http://192.168.10.5:3000/api npm start`

## 4) Start app
```bash
npm start
```
Scan the QR with Expo Go.

## 5) What to map from your web React (FYP_Frontend) to native:
- **Routing**: React Router -> React Navigation (`App.js` shows Stack + Tabs).
- **Auth flow**: Reuse your login/register endpoints inside `AuthContext.js`.
- **List pages**: Replace `HomeScreen` API path (`/items`) with your actual endpoint (`/posts` or `/students`, etc.).
- **Detail page**: `DetailScreen` receives an `item` object; render fields you need.
- **Create form**: `CreateItemScreen` posts to your create route.
- **Global styles**: Convert CSS classes to React Native `StyleSheet` objects.

> Tip: Start by copying the data-fetching logic from your web components into the corresponding screens.

## 6) Token storage
Tokens are stored in **SecureStore**. If your backend uses cookies/sessions, consider switching to a Bearer token or adjust API client accordingly.

## 7) Common conversions
- `<div>` -> `<View>`
- `<span>/<p>/text` -> `<Text>`
- `<input>` -> `<TextInput>`
- `<button>` -> `<Pressable>` or a custom Button
- Images: use `<Image source={{ uri }} />` (remote) or `require()` for local

## 8) Folder structure
```
src/
  api/client.js            # Axios instance
  context/AuthContext.js   # login/register/logout
  screens/
    auth/LoginScreen.js
    auth/RegisterScreen.js
    HomeScreen.js
    DetailScreen.js
    CreateItemScreen.js
    ProfileScreen.js
  components/
    Button.js
```

## 9) Troubleshooting
- Android emulator can't reach `localhost` of your PC. Use the **machine IP** (e.g., 192.168.x.x) or `10.0.2.2` for Android emulator.
- CORS: If your backend served the web app, you may need to enable CORS headers for the mobile origin.

---

### How to port your **exact** web app
1. Identify pages and routes in your web React (`src/pages`, `src/routes`, etc.).
2. Create matching screens in `src/screens/` and wire them in `App.js` navigation.
3. For each page:
   - Move API calls (axios/fetch) into the screen (or a hook).
   - Convert HTML to React Native primitives (`View/Text/TextInput/Pressable/Image`).
   - Replace CSS with `StyleSheet.create(...)`.
4. Components shared across pages: add to `src/components/`.
5. Test each flow (login, list, detail, create/edit) directly against your backend.

Good luck!