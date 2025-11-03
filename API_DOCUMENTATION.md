# API Documentation - Student Hub Resources

Base URL: `http://localhost:5000/api`

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Routes

### 1. Sign Up
**POST** `/auth/signup`

Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "Student"
}
```

**Response (201):**
```json
{
  "_id": "64abc123...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "Student",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Validation:**
- Name: Required
- Email: Valid email format
- Password: Minimum 6 characters
- Role: "Student" or "Admin" (default: "Student")

---

### 2. Login
**POST** `/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "admin@studenthub.com",
  "password": "admin123"
}
```

**Response (200):**
```json
{
  "_id": "64abc123...",
  "name": "Admin User",
  "email": "admin@studenthub.com",
  "role": "Admin",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errors:**
- 401: Invalid credentials
- 401: Account deactivated

---

### 3. Get Current User
**GET** `/auth/me`

Get currently authenticated user's information.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "_id": "64abc123...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "Student",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

### 4. Change Password
**PUT** `/auth/change-password`

Change password for authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword123"
}
```

**Response (200):**
```json
{
  "message": "Password changed successfully"
}
```

**Errors:**
- 401: Current password incorrect
- 400: New password too short

---

## Admin Routes

All admin routes require authentication and Admin role.

### 5. Get Dashboard Statistics
**GET** `/admin/stats`

Get overview statistics for admin dashboard.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "totalStudents": 25,
  "totalResources": 48,
  "totalAdmins": 3,
  "recentResources": [
    {
      "_id": "64abc...",
      "title": "Data Structures Notes",
      "subject": "Computer Science",
      "type": "Notes",
      "uploadedBy": {
        "_id": "64xyz...",
        "name": "Admin User",
        "email": "admin@studenthub.com"
      },
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "recentUsers": [
    {
      "_id": "64def...",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "role": "Student",
      "isActive": true,
      "createdAt": "2024-01-14T09:20:00.000Z"
    }
  ]
}
```

---

### 6. Get All Users
**GET** `/admin/users`

Get paginated list of users with search and filter.

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 10)
- `search` (string): Search by name or email
- `role` (string): Filter by role ("Student" or "Admin")

**Example:**
```
GET /admin/users?page=1&limit=10&search=john&role=Student
```

**Response (200):**
```json
{
  "users": [
    {
      "_id": "64abc...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "Student",
      "isActive": true,
      "createdAt": "2024-01-10T08:00:00.000Z",
      "updatedAt": "2024-01-10T08:00:00.000Z"
    }
  ],
  "currentPage": 1,
  "totalPages": 3,
  "total": 25
}
```

---

### 7. Create User
**POST** `/admin/users`

Create a new user (admin can add faculty/students).

**Request Body:**
```json
{
  "name": "New Student",
  "email": "newstudent@example.com",
  "password": "password123",
  "role": "Student"
}
```

**Response (201):**
```json
{
  "_id": "64new...",
  "name": "New Student",
  "email": "newstudent@example.com",
  "role": "Student"
}
```

---

### 8. Update User
**PUT** `/admin/users/:id`

Update user information.

**Request Body:**
```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "role": "Admin",
  "isActive": false
}
```

**Response (200):**
```json
{
  "_id": "64abc...",
  "name": "Updated Name",
  "email": "updated@example.com",
  "role": "Admin",
  "isActive": false
}
```

---

### 9. Delete User
**DELETE** `/admin/users/:id`

Delete a user account.

**Response (200):**
```json
{
  "message": "User removed successfully"
}
```

**Errors:**
- 400: Cannot delete your own account
- 404: User not found

---

### 10. Get All Resources (Admin)
**GET** `/admin/resources`

Get paginated list of resources with search and filter.

**Query Parameters:**
- `page` (number): Page number
- `limit` (number): Items per page
- `search` (string): Search by title or description
- `subject` (string): Filter by subject
- `type` (string): Filter by type

**Response (200):**
```json
{
  "resources": [
    {
      "_id": "64res...",
      "title": "Introduction to Algorithms",
      "subject": "Computer Science",
      "type": "Notes",
      "description": "Comprehensive algorithm notes",
      "fileUrl": "https://example.com/file.pdf",
      "uploadedBy": {
        "_id": "64adm...",
        "name": "Admin User",
        "email": "admin@studenthub.com"
      },
      "uploaderName": "Admin User",
      "createdAt": "2024-01-12T14:30:00.000Z",
      "updatedAt": "2024-01-12T14:30:00.000Z"
    }
  ],
  "currentPage": 1,
  "totalPages": 5,
  "total": 48
}
```

---

### 11. Create Resource
**POST** `/admin/resources`

Create a new resource.

**Request Body:**
```json
{
  "title": "Calculus Textbook",
  "subject": "Mathematics",
  "type": "Book",
  "description": "Complete calculus reference book",
  "fileUrl": "https://example.com/calculus.pdf"
}
```

**Response (201):**
```json
{
  "_id": "64new...",
  "title": "Calculus Textbook",
  "subject": "Mathematics",
  "type": "Book",
  "description": "Complete calculus reference book",
  "fileUrl": "https://example.com/calculus.pdf",
  "uploadedBy": "64adm...",
  "uploaderName": "Admin User",
  "createdAt": "2024-01-15T16:00:00.000Z",
  "updatedAt": "2024-01-15T16:00:00.000Z"
}
```

**Resource Types:**
- Notes
- Assignment
- Question Paper
- Book
- Video
- Other

---

### 12. Update Resource
**PUT** `/admin/resources/:id`

Update resource information.

**Request Body:**
```json
{
  "title": "Updated Title",
  "subject": "Physics",
  "type": "Notes",
  "description": "Updated description",
  "fileUrl": "https://example.com/updated.pdf"
}
```

**Response (200):**
```json
{
  "_id": "64res...",
  "title": "Updated Title",
  "subject": "Physics",
  "type": "Notes",
  "description": "Updated description",
  "fileUrl": "https://example.com/updated.pdf",
  "uploadedBy": "64adm...",
  "uploaderName": "Admin User",
  "createdAt": "2024-01-12T14:30:00.000Z",
  "updatedAt": "2024-01-15T17:00:00.000Z"
}
```

---

### 13. Delete Resource
**DELETE** `/admin/resources/:id`

Delete a resource.

**Response (200):**
```json
{
  "message": "Resource removed successfully"
}
```

---

## Student Routes

All student routes require authentication. Both Students and Admins can access these routes.

### 14. Get Student Dashboard Stats
**GET** `/student/stats`

Get statistics for student dashboard.

**Response (200):**
```json
{
  "totalResources": 48,
  "recentResources": [
    {
      "_id": "64res...",
      "title": "Data Structures Notes",
      "subject": "Computer Science",
      "type": "Notes",
      "description": "Comprehensive notes...",
      "fileUrl": "https://example.com/file.pdf",
      "uploadedBy": {
        "_id": "64adm...",
        "name": "Admin User",
        "email": "admin@studenthub.com"
      },
      "uploaderName": "Admin User",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "resourcesByType": [
    {
      "_id": "Notes",
      "count": 20
    },
    {
      "_id": "Assignment",
      "count": 15
    },
    {
      "_id": "Book",
      "count": 8
    }
  ]
}
```

---

### 15. Get All Resources (Student)
**GET** `/student/resources`

Get paginated list of resources for students.

**Query Parameters:**
- `page` (number): Page number (default: 1)
- `limit` (number): Items per page (default: 12)
- `search` (string): Search by title, description, or uploader
- `subject` (string): Filter by subject
- `type` (string): Filter by type

**Example:**
```
GET /student/resources?page=1&limit=12&subject=Mathematics&type=Notes
```

**Response (200):**
```json
{
  "resources": [
    {
      "_id": "64res...",
      "title": "Calculus Notes",
      "subject": "Mathematics",
      "type": "Notes",
      "description": "Complete calculus notes",
      "fileUrl": "https://example.com/calculus.pdf",
      "uploadedBy": {
        "_id": "64adm...",
        "name": "Admin User",
        "email": "admin@studenthub.com"
      },
      "uploaderName": "Admin User",
      "createdAt": "2024-01-10T12:00:00.000Z",
      "updatedAt": "2024-01-10T12:00:00.000Z"
    }
  ],
  "currentPage": 1,
  "totalPages": 4,
  "total": 48
}
```

---

### 16. Get Single Resource
**GET** `/student/resources/:id`

Get detailed information about a specific resource.

**Response (200):**
```json
{
  "_id": "64res...",
  "title": "Data Structures Notes",
  "subject": "Computer Science",
  "type": "Notes",
  "description": "Comprehensive notes covering arrays, linked lists, stacks, and queues",
  "fileUrl": "https://example.com/ds-notes.pdf",
  "uploadedBy": {
    "_id": "64adm...",
    "name": "Admin User",
    "email": "admin@studenthub.com"
  },
  "uploaderName": "Admin User",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid user data"
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, no token"
}
```

### 403 Forbidden
```json
{
  "message": "User role 'Student' is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Something went wrong!"
}
```

---

## Rate Limiting

Currently, no rate limiting is implemented. For production, consider adding rate limiting middleware.

## CORS

CORS is enabled for all origins in development. Configure appropriately for production.

## Testing with Postman/Thunder Client

1. **Login** to get token:
   - POST `/api/auth/login`
   - Copy the token from response

2. **Set Authorization Header** for protected routes:
   - Key: `Authorization`
   - Value: `Bearer <your_token>`

3. **Test endpoints** according to role permissions

---

## Pagination Best Practices

- Default page: 1
- Default limit: 10 (admin), 12 (student)
- Maximum limit: 100
- Always include total count in response

## Search Best Practices

- Case-insensitive search
- Partial matching supported
- Multiple field search (title, description, name, email)
- Combine with filters for better results
