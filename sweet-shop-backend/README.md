# Sweet Shop Backend

## Project Overview
Authentication and Sweet Management API built with Node.js, Express, and MongoDB.

## Prerequisite
**MongoDB must be running locally.**
If you are on a Mac with Homebrew, you can start it with:
```bash
brew services start mongodb-community
```
Or run `mongod` manually.

## Setup & Run

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   The `.env` file has been configured for you:
   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/sweetshop
   JWT_SECRET=sweet-shop-secret-key-2024-change-in-production
   PORT=3000
   ```

3. **Start Server**
   ```bash
   npm run dev
   ```

4. **Run Tests**
   ```bash
   npm test
   ```
   *Note: Requires MongoDB to be running.*

5. **Seed Database**
   ```bash
   node seed.js
   ```
   *Note: Requires MongoDB to be running.*

## Troubleshooting
**"connect ECONNREFUSED 127.0.0.1:27017"**
- This means MongoDB is not running. Start it and try again.
