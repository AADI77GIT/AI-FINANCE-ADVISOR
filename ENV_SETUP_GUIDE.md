# FinBot Environment Setup Guide

Use this guide to create your real local `.env.local` file. Do not commit real API keys to GitHub.

## OPENAI_API_KEY

Step 1: Go to https://platform.openai.com/api-keys

Step 2: Click "Create new secret key"

Step 3: Copy the key. It starts with `sk-...`

Step 4: Paste it into `.env.local`:

```bash
OPENAI_API_KEY=sk-your-key-here
```

## Firebase Variables

Step 1: Go to https://console.firebase.google.com

Step 2: Create a new project called `finbot-app`

Step 3: Click "Add app" -> Web app -> Register with name `FinBot Web`

Step 4: Firebase will show you a config object. Map each value:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=firebaseConfig.apiKey
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=firebaseConfig.authDomain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=firebaseConfig.projectId
```

Step 5: In Firebase Console -> Authentication -> Sign-in methods -> Enable "Google" and "Email/Password"

Step 6: In Firebase Console -> Firestore Database -> Create database -> Start in test mode

Step 7: Copy `.env.example` to `.env.local` and fill in all values:

```bash
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4o
NEXT_PUBLIC_FIREBASE_API_KEY=your-firebase-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_APP_URL=http://localhost:3000
```
