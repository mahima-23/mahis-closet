# Mahi’s Closet 🎀

A pink, mobile-friendly digital wardrobe built with React, Tailwind CSS and Firebase.

## Features
- 17 categories, photo upload, search, favourites
- Wear counter and laundry status
- Outfit stylist: describe an occasion, get a colour-matched look
- Trip packing: day-by-day outfits and a packing checklist
- Shopping check: will a new piece go with what you own?
- Saved looks and weekly planner
- Insights and JSON backup
- Demo mode with drawn test clothes (no Firebase needed)

## Run it
1. Install [Node.js LTS](https://nodejs.org).
2. Unzip, open the `mahis-closet` folder in a terminal.
3. `npm install`
4. `npm run dev` and open http://localhost:5173

## Connect Firebase (for your real clothes)
1. https://console.firebase.google.com → Add project (free Spark plan).
2. Add a **Web app** and keep the config values.
3. Authentication → Sign-in method → enable **Google**.
4. Firestore Database → Create → production mode. In **Rules**, paste `firestore.rules` and Publish.
5. Copy `.env.example` to `.env` (Windows: `copy .env.example .env`, Mac: `cp .env.example .env`) and fill in the values.
6. Restart `npm run dev` and sign in.

## Put it on GitHub
Create an empty repo, then:

    git init
    git add .
    git status        # .env must NOT be listed
    git commit -m "Mahi's Closet"
    git branch -M main
    git remote add origin https://github.com/YOUR_NAME/mahis-closet.git
    git push -u origin main

## Deploy on Vercel
1. vercel.com → Add New Project → import the repo (Vite is auto-detected).
2. Add the four `VITE_FIREBASE_*` environment variables, then Deploy.
3. Firebase → Authentication → Settings → Authorized domains → add your `.vercel.app` domain.

## Privacy
Real clothes are stored in your Firestore account, never in this repo. Each signed-in user can only read their own data.
Do not commit real photos or backup files.
