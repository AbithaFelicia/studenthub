# Student Hub Resources - MERN Full-Stack Application

A comprehensive role-based student resource management system built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

### Authentication & Authorization
- Secure JWT-based authentication
- Role-based access control (Admin/Student)
- Password hashing with bcrypt
- Change password functionality
- Protected routes with middleware

### Admin Capabilities
- **Dashboard**: View statistics (total students, resources, recent activities)
- **Resource Management**: Full CRUD operations for resources
- **User Management**: Create, update, deactivate, and delete users
- **Search & Filter**: Advanced filtering for resources and users
- **Pagination**: Efficient data handling with paginated views

### Student Capabilities
- **Dashboard**: View all available resources and statistics
- **Browse Resources**: Search, filter by subject/type, and download materials
- **Profile Management**: Change password and view profile
- **Responsive UI**: Mobile-friendly Bootstrap cards and layouts

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation

### Frontend
- React.js 18
- React Router v6
- Bootstrap 5
- Axios for API calls
- Context API for state management

## Project Structure

```
student-hub-resources/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── adminController.js
│   │   └── studentController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Resource.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── adminRoutes.js
│   │   └── studentRoutes.js
│   ├── .env.example
│   ├── server.js
│   ├── seed.js
│   └── package.json
└── client/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── ChangePassword.js
    │   │   ├── StudentDashboard.js
    │   │   ├── StudentResources.js
    │   │   ├── AdminDashboard.js
    │   │   ├── ManageResources.js
    │   │   └── ManageUsers.js
    │   ├── routes/
    │   │   └── ProtectedRoute.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```
MONGO_URI=mongodb://localhost:27017/student-hub
JWT_SECRET=your_jwt_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
```

5. (Optional) Seed the database with dummy data:
```bash
node seed.js
```

6. Start the backend server:
```bash
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Default Test Accounts

After running the seed script, you can use these accounts:

### Admin Account
- Email: `admin@studenthub.com`
- Password: `admin123`

### Student Accounts
- Email: `john@studenthub.com`
- Password: `student123`

- Email: `jane@studenthub.com`
- Password: `student123`

## API Endpoints

### Authentication Routes
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/change-password` - Change password (Protected)

### Admin Routes (Protected - Admin Only)
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get all users (with pagination & filters)
- `POST /api/admin/users` - Create new user
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/resources` - Get all resources (with pagination & filters)
- `POST /api/admin/resources` - Create new resource
- `PUT /api/admin/resources/:id` - Update resource
- `DELETE /api/admin/resources/:id` - Delete resource

### Student Routes (Protected - Student & Admin)
- `GET /api/student/stats` - Get student dashboard statistics
- `GET /api/student/resources` - Get all resources (with pagination & filters)
- `GET /api/student/resources/:id` - Get single resource

## Features Implemented

✅ JWT-based authentication with token expiry
✅ Password hashing with bcrypt
✅ Role-based access control (Admin/Student)
✅ Protected routes with authentication middleware
✅ CRUD operations for users and resources
✅ Search and filter functionality
✅ Pagination for large datasets
✅ Responsive Bootstrap UI
✅ Form validation (client & server side)
✅ Error handling with user-friendly messages
✅ Change password functionality
✅ User activation/deactivation
✅ Dashboard with statistics
✅ File download links for resources

## Usage Guide

### For Students
1. Sign up or login with student credentials
2. View dashboard with available resources
3. Browse resources with search and filter options
4. Download study materials
5. Change password from profile menu

### For Admins
1. Login with admin credentials
2. View dashboard with system statistics
3. Manage resources: Add, edit, delete resources
4. Manage users: Create, update, deactivate users
5. Search and filter users/resources
6. Change password from profile menu

## Security Features

- Password hashing using bcrypt
- JWT token-based authentication
- Protected API routes with middleware
- Role-based authorization
- Input validation on both client and server
- Secure password change functionality
- Account deactivation instead of deletion

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check MONGO_URI in .env file
- Verify network connectivity

### Port Already in Use
- Change PORT in server/.env
- Kill process using the port

### CORS Issues
- Ensure proxy is set in client/package.json
- Check CORS configuration in server.js

## Future Enhancements

- File upload functionality
- Email notifications
- Advanced analytics
- Resource categories
- User profiles with avatars
- Comments and ratings
- Export functionality

## License

This project is created for educational purposes.

## Support

For issues and questions, please create an issue in the repository.
