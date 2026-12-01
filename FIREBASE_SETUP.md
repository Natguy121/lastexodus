# Turning on accounts & cloud save (about 3 minutes)

Without this, the game still works — everyone plays as a guest with a save on their device.

1. Go to https://console.firebase.google.com → **Add project** → any name → finish (Analytics can be off).
2. **Build → Authentication → Get started → Email/Password → Enable → Save.**
3. **Build → Firestore Database → Create database → Production mode → any location.**
   Open the **Rules** tab, paste the contents of `firestore.rules` from this repo, **Publish**.
4. **Project settings (⚙) → General → Your apps → Web (`</>`)** → register the app (no hosting needed).
   Copy the `apiKey`, `authDomain`, `projectId` and `appId` values.
5. In `index.html`, search for `FIREBASE_CONFIG` and paste those four values in.
6. If you host the game (e.g. GitHub Pages), add that domain under **Authentication → Settings → Authorized domains**.
7. Rebuild the offline copy: `node tools/build-standalone.mjs`.

The Firebase web config is meant to be public; the Firestore rules above are what keep each player's save private.
