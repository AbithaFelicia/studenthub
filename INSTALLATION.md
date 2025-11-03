# Installation Guide - Student Hub Resources

## Quick Start Guide

Follow these steps to get the application running on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (local installation or MongoDB Atlas account) - [Download](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js)

## Step-by-Step Installation

### 1. Clone or Download the Project

Navigate to the project directory:
```bash
cd student-hub-resources
```

### 2. Backend Setup

#### 2.1 Install Backend Dependencies

```bash
cd server
npm install
```

#### 2.2 Configure Environment Variables

Create a `.env` file in the `server` directory with the following content:

```env
MONGO_URI=mongodb://localhost:27017/student-hub
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

**Important Notes:**
- If using MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string
- Change `JWT_SECRET` to a strong random string for production
- For local MongoDB, ensure MongoDB service is running

#### 2.3 Start MongoDB (if using local installation)

**Windows:**
```bash
net start MongoDB
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
# or
sudo service mongod start
```

#### 2.4 Seed the Database (Optional but Recommended)

This will create test users and sample resources:

```bash
node seed.js
```

You should see output confirming:
- 1 Admin user created
- 2 Student users created
- 5 Sample resources created

**Test Credentials:**
- Admin: `admin@studenthub.com` / `admin123`
- Student 1: `john@studenthub.com` / `student123`
- Student 2: `jane@studenthub.com` / `student123`

#### 2.5 Start the Backend Server

```bash
npm start
```

You should see:
```
MongoDB Connected: localhost
Server running in development mode on port 5000
```

The backend API is now running at `http://localhost:5000`

### 3. Frontend Setup

Open a **NEW terminal window** (keep the backend running).

#### 3.1 Install Frontend Dependencies

```bash
cd client
npm install
```

This will install React, React Router, Bootstrap, Axios, and other dependencies.

#### 3.2 Start the React Development Server

```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

If it doesn't open automatically, manually navigate to `http://localhost:3000`

## Verification

### Check if Everything is Working

1. **Backend Check:**
   - Open `http://localhost:5000` in your browser
   - You should see: `{"message":"Student Hub Resources API"}`

2. **Frontend Check:**
   - Open `http://localhost:3000`
   - You should see the Student Hub Resources home page

3. **Login Test:**
   - Click "Login"
   - Use admin credentials: `admin@studenthub.com` / `admin123`
   - You should be redirected to the Admin Dashboard

## Common Issues and Solutions

### Issue: MongoDB Connection Failed

**Error:** `MongoNetworkError: connect ECONNREFUSED`

**Solutions:**
1. Ensure MongoDB is running:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl status mongod
   ```

2. Check if MongoDB is listening on port 27017:
   ```bash
   netstat -an | findstr 27017
   ```

3. Verify MONGO_URI in `.env` file

### Issue: Port 5000 Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solutions:**
1. Change PORT in `server/.env` to another port (e.g., 5001)
2. Or kill the process using port 5000:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # macOS/Linux
   lsof -ti:5000 | xargs kill -9
   ```

### Issue: Port 3000 Already in Use

**Solution:**
- When prompted, press `Y` to run on another port
- Or kill the process using port 3000

### Issue: Module Not Found

**Error:** `Cannot find module 'express'` or similar

**Solution:**
```bash
# In server directory
cd server
npm install

# In client directory
cd client
npm install
```

### Issue: JWT Token Errors

**Error:** `jwt malformed` or authentication issues

**Solutions:**
1. Clear browser localStorage
2. Logout and login again
3. Check JWT_SECRET is set in `.env`

### Issue: CORS Errors

**Solution:**
- Ensure `"proxy": "http://localhost:5000"` is in `client/package.json`
- Restart both servers

## Production Deployment

### Backend Deployment (Example: Heroku)

1. Create a Heroku app
2. Set environment variables in Heroku dashboard
3. Deploy using Git:
   ```bash
   git push heroku main
   ```

### Frontend Deployment (Example: Netlify)

1. Build the React app:
   ```bash
   cd client
   npm run build
   ```

2. Deploy the `build` folder to Netlify

3. Update API base URL in production

## Database Management

### View Database Contents

Using MongoDB Compass (GUI):
1. Download MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. Select `student-hub` database

Using MongoDB Shell:
```bash
mongosh
use student-hub
db.users.find()
db.resources.find()
```

### Reset Database

To clear all data and reseed:
```bash
cd server
node seed.js
```

## Development Tips

### Hot Reload
Both servers support hot reload:
- Backend: Changes to `.js` files restart the server (if using nodemon)
- Frontend: Changes automatically refresh the browser

### Debugging

**Backend:**
- Check terminal logs where `npm start` is running
- Add `console.log()` statements in controllers

**Frontend:**
- Open browser DevTools (F12)
- Check Console tab for errors
- Check Network tab for API calls

## Next Steps

1. Login with test credentials
2. Explore the Admin Dashboard
3. Create new resources
4. Test student account features
5. Customize the application for your needs

## Support

If you encounter issues not covered here:
1. Check the main README.md
2. Verify all prerequisites are installed
3. Ensure all commands were run in correct directories
4. Check for typos in configuration files

## Summary of Commands

```bash
# Backend
cd server
npm install
# Create .env file
node seed.js
npm start

# Frontend (new terminal)
cd client
npm install
npm start
```

**That's it! Your application should now be running successfully.**
