# Quick Start Guide - Student Hub Resources

Get up and running in 5 minutes!

## Prerequisites Checklist

- [ ] Node.js installed (v14+)
- [ ] MongoDB installed and running
- [ ] Terminal/Command Prompt open

## Setup Commands

### Step 1: Backend Setup (Terminal 1)

```bash
# Navigate to server directory
cd student-hub-resources/server

# Install dependencies
npm install

# Create environment file
# Copy .env.example to .env and update values
# Windows:
copy .env.example .env
# macOS/Linux:
cp .env.example .env

# Edit .env file with your settings:
# MONGO_URI=mongodb://localhost:27017/student-hub
# JWT_SECRET=your_secret_key_here
# PORT=5000

# Seed database with test data
node seed.js

# Start backend server
npm start
```

**Expected Output:**
```
MongoDB Connected: localhost
Server running in development mode on port 5000
```

### Step 2: Frontend Setup (Terminal 2 - New Window)

```bash
# Navigate to client directory
cd student-hub-resources/client

# Install dependencies
npm install

# Start React app
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view student-hub-client in the browser.
Local: http://localhost:3000
```

## Test the Application

### 1. Open Browser
Navigate to: `http://localhost:3000`

### 2. Login with Test Accounts

**Admin Account:**
- Email: `admin@studenthub.com`
- Password: `admin123`

**Student Account:**
- Email: `john@studenthub.com`
- Password: `student123`

### 3. Explore Features

**As Admin:**
- View dashboard statistics
- Manage resources (Add/Edit/Delete)
- Manage users (Add/Edit/Delete)
- Change password

**As Student:**
- View all resources
- Search and filter resources
- Download materials
- Change password

## Troubleshooting

### MongoDB Not Running?

**Windows:**
```bash
net start MongoDB
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
```

### Port Already in Use?

**Change Backend Port:**
Edit `server/.env` and change `PORT=5000` to `PORT=5001`

**Change Frontend Port:**
When prompted, press `Y` to run on another port

### Dependencies Not Installing?

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

## Project Structure Overview

```
student-hub-resources/
├── server/              # Backend (Node.js + Express)
│   ├── config/         # Database configuration
│   ├── controllers/    # Business logic
│   ├── middleware/     # Auth & role middleware
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API endpoints
│   ├── .env           # Environment variables (create this)
│   ├── server.js      # Entry point
│   └── seed.js        # Test data seeder
│
└── client/             # Frontend (React)
    ├── public/         # Static files
    ├── src/
    │   ├── components/ # Reusable components
    │   ├── context/    # Auth context
    │   ├── pages/      # Page components
    │   ├── routes/     # Protected routes
    │   ├── utils/      # API utilities
    │   └── App.js      # Main app component
    └── package.json

```

## Key Features Implemented

✅ JWT Authentication
✅ Role-Based Access Control
✅ Admin Dashboard with Statistics
✅ Resource Management (CRUD)
✅ User Management (CRUD)
✅ Search & Filter Functionality
✅ Pagination
✅ Responsive Bootstrap UI
✅ Change Password
✅ Protected Routes

## API Endpoints

**Base URL:** `http://localhost:5000/api`

### Public
- POST `/auth/signup` - Register
- POST `/auth/login` - Login

### Protected (All Users)
- GET `/auth/me` - Get current user
- PUT `/auth/change-password` - Change password

### Admin Only
- GET `/admin/stats` - Dashboard stats
- GET `/admin/users` - List users
- POST `/admin/users` - Create user
- PUT `/admin/users/:id` - Update user
- DELETE `/admin/users/:id` - Delete user
- GET `/admin/resources` - List resources
- POST `/admin/resources` - Create resource
- PUT `/admin/resources/:id` - Update resource
- DELETE `/admin/resources/:id` - Delete resource

### Student (& Admin)
- GET `/student/stats` - Dashboard stats
- GET `/student/resources` - List resources
- GET `/student/resources/:id` - Get resource

## Default Test Data

After running `node seed.js`:

**Users:**
- 1 Admin: admin@studenthub.com / admin123
- 2 Students: john@studenthub.com / student123, jane@studenthub.com / student123

**Resources:**
- 5 sample resources across different subjects

## Next Steps

1. ✅ Complete setup
2. ✅ Login and explore
3. 📝 Customize for your needs
4. 🚀 Deploy to production

## Need Help?

- Check `README.md` for detailed documentation
- Check `INSTALLATION.md` for troubleshooting
- Check `API_DOCUMENTATION.md` for API details

## Development Mode

Both servers support hot reload:
- Backend: Auto-restarts on file changes (with nodemon)
- Frontend: Auto-refreshes browser on file changes

## Production Build

### Backend
```bash
cd server
npm start
```

### Frontend
```bash
cd client
npm run build
# Deploy the 'build' folder
```

---

**You're all set! Happy coding! 🎉**
