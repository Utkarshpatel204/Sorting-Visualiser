# MERN Sorting Visualiser

A full-stack sorting visualiser built with React, Vite, Express, and MongoDB.

## Features

- Animated sorting bars with adjustable array size and speed
- Multiple algorithms: Bubble, Selection, Insertion, Merge, and Quick Sort
- Live metrics for comparisons and swaps
- Recent run history stored in MongoDB when `MONGO_URI` is configured
- Automatic in-memory fallback when MongoDB is unavailable

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Optional: add MongoDB config in `server/.env` using `server/.env.example`.

3. Start the client and server together:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173`.

The Express API runs on `http://localhost:5000`.
