# feedback-board

Vue + Firebase Feedback Demo

Features

User Authentication:     Google Sign‑In via Firebase Auth (popup on desktop, redirect on mobile). Standard email registration is also possible.

Post Feedback:	    Authenticated users can add a feedback entry (text + timestamp).

View Feedback:       Posts desplayed in reverse chronological order

Real‑time Feed:	    Uses Firestore listeners (onSnapshot) to render new posts instantly.

Upvote System:	    Users can toggle a like on each post. The UI shows a thumbs‑up count and a check‑mark when the current user has liked the post.

Responsive Layout:	Header (title + logout) switches between row (desktop) and stacked column (mobile)

Website Gating:      Auth state is tracked via onAuthStateChanged and posts are only visible with active authentication state

-------------------------------------------------------------------

Deployment          Current version hosted live on Firebase https://feedback-board-53cf5.web.app/

Tools
Node.js	18.x (LTS)
npm	9.x (comes with Node)
Git	any recent version
Firebase CLI	npm i -g firebase-tools (v13+)
Browser	Modern (Chrome, Firefox, Safari, Edge)

Setup & Run Locally
Clone the repo

git clone https://github.com/nolanperu1/feedback-board.git
cd feedback-board
Install dependencies

npm ci
Create a Firebase project

Go to https://console.firebase.google.com → Add project.
Enable Authentication → Sign‑in method → Google.
Enable Cloud Firestore
Copy the env template and fill in your keys
Enable email/password for additional sign in method functionality

cp .env.example .env.local
Edit .env.local and paste the values from Project settings → General → Your apps → Firebase SDK snippet (the apiKey, authDomain, etc.).
Do not commit .env.local; it’s already ignored.

Start the development server

npm run dev
Open http://localhost:5173 (or the URL printed in the console).

Sign in with a Google account → you can now add feedback, like posts, and watch the real‑time updates.

-------------------------------------------------------------------

Architecture Overview

1 - Front‑end (Vue 3 + Vite)

Main entry – main.js mounts the Vue app

Root component – App.vue holds the header (title + logout) and the feedback list.

Composable pattern – All reusable logic lives in /src/composables

useAuth – wraps Firebase Auth, exposes user, signInWithGoogle, logout.

useFeedback – Handles posts and listener for real-time updates

useLike – utilities for like button handling

2 - Data layer (Firebase)
Authentication  Google OAuth and email sign in

Firestore	Collection feedback holds each post

Realtime listeners	onSnapshot streams new/updated posts instantly to all connected clients.

All Firebase config values are client‑exposed (they’re required by the SDK) but are kept out of source control:

Variable (must exist in .env.local)

Example

VITE_FIREBASE_API_KEY	AIzaSy...

VITE_FIREBASE_AUTH_DOMAIN	my‑app.firebaseapp.com

VITE_FIREBASE_PROJECT_ID	my‑app
VITE_FIREBASE_STORAGE_BUCKET	my‑app.appspot.com

VITE_FIREBASE_MESSAGING_SENDER_ID	1234567890

VITE_FIREBASE_APP_ID	1:1234567890:web:abcdef

Only variables prefixed with VITE_ are exposed to the client bundle (Vite security model).