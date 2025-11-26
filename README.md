# 📚 Student Attendance Dashboard - MERN Stack

A full-stack web application for teachers to manage student attendance with real-time analytics and beautiful visualizations.

![Tech Stack](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

## ✨ Features

- 🔐 **JWT Authentication** - Secure teacher login with token-based authentication
- 👥 **Student Management** - View and manage students in your class
- ✅ **Attendance Marking** - Mark students as Present/Absent with intuitive toggle switches
- 📊 **Visual Analytics** - Interactive charts showing attendance trends and statistics
- 🎨 **Modern UI** - Premium glassmorphism design with smooth animations
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- ♻️ **Reusable Components** - Well-documented, modular React components

## 🛠️ Tech Stack

### Frontend

- **React.js** (with Vite) - Modern, fast development experience
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client with interceptors
- **Recharts** - Beautiful, responsive charts
- **CSS3** - Modern styling with CSS variables and glassmorphism

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** - Package manager

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd "Student Attendance System"
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (already provided, but you can modify if needed)
# MONGODB_URI=mongodb://localhost:27017/attendance_db
# JWT_SECRET=your_jwt_secret_key_change_this_in_production
# PORT=5000

# Start MongoDB service (if not running)
# Windows: Start MongoDB service from Services
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Start the backend server
npm start

# For development with auto-reload
npm run dev
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start on `http://localhost:5173`

### 4. Create Initial Data

To test the application, you'll need to create a teacher account and add students. You can use the following methods:

#### Option A: Use the API directly

**Register a Teacher:**

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "teacher@school.com",
    "password": "password123",
    "className": "10-A"
  }'
```

**Add Students (after login, use the token):**

```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Alice Johnson",
    "rollNumber": "001"
  }'
```

#### Option B: Use the seed script (recommended)

Create a file `backend/seed.js` and run it to populate sample data.

## 📱 Usage

### 1. Login

- Navigate to `http://localhost:5173`
- Use your registered credentials to login
- Example: `teacher@school.com` / `password123`

### 2. Mark Attendance

- After login, you'll see the student list
- Use the toggle switches to mark each student as Present or Absent
- Click "Submit Attendance" to save

### 3. View Summary

- Click "View Summary" to see attendance analytics
- View pie charts, bar charts, and student-wise statistics
- Track attendance percentages and trends

## 📁 Project Structure

```
Student Attendance System/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── middleware/
│   │   └── auth.js               # JWT authentication middleware
│   ├── models/
│   │   ├── User.js               # Teacher model
│   │   ├── Student.js            # Student model
│   │   └── Attendance.js         # Attendance model
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── students.js           # Student routes
│   │   └── attendance.js         # Attendance routes
│   ├── .env                      # Environment variables
│   ├── server.js                 # Express server
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/           # Reusable components
    │   │   ├── Input.jsx         # Input component
    │   │   ├── Button.jsx        # Button component
    │   │   ├── Card.jsx          # Card component
    │   │   ├── Toggle.jsx        # Toggle switch component
    │   │   └── ProtectedRoute.jsx # Route protection
    │   ├── pages/                # Page components
    │   │   ├── Login.jsx         # Login page
    │   │   ├── StudentList.jsx   # Student list & attendance marking
    │   │   └── AttendanceSummary.jsx # Analytics dashboard
    │   ├── services/
    │   │   └── api.js            # API service with axios
    │   ├── App.jsx               # Main app component
    │   ├── main.jsx              # Entry point
    │   └── index.css             # Global styles
    ├── package.json
    └── vite.config.js
```

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new teacher
- `POST /api/auth/login` - Login and get JWT token

### Students

- `GET /api/students` - Get all students (Protected)
- `POST /api/students` - Add a new student (Protected)

### Attendance

- `POST /api/attendance` - Submit attendance records (Protected)
- `GET /api/attendance/summary` - Get attendance summary with statistics (Protected)
- `GET /api/attendance/date/:date` - Get attendance for a specific date (Protected)

## 🎨 Reusable Components

### Input Component

```jsx
<Input
  label="Email"
  type="email"
  value={email}
  onChange={handleChange}
  placeholder="Enter email"
  error={errorMessage}
  required
  icon="📧"
/>
```

### Button Component

```jsx
<Button
  variant="primary" // primary, secondary, success, danger
  size="lg" // sm, md, lg
  loading={isLoading}
  onClick={handleClick}
>
  Click Me
</Button>
```

### Card Component

```jsx
<Card title="Card Title" hover={true}>
  <p>Card content goes here</p>
</Card>
```

### Toggle Component

```jsx
<Toggle checked={isPresent} onChange={handleToggle} label="Student Name" />
```

## 🔒 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token-based authentication
- ✅ Protected API routes
- ✅ Token expiration (7 days)
- ✅ Automatic token refresh on API calls
- ✅ Input validation and sanitization

## 🎯 Key Highlights

### Bonus Features Implemented ✨

- ✅ **JWT Authentication** - Full implementation instead of dummy credentials
- ✅ **Well-documented Reusable Components** - All components have JSDoc comments
- ✅ **Premium UI/UX** - Glassmorphism effects, smooth animations, modern design
- ✅ **Comprehensive Analytics** - Multiple chart types and detailed statistics

### Code Quality

- Clean, modular code structure
- ES6+ syntax throughout
- Proper error handling
- Responsive design
- Component reusability
- API service abstraction

## 🐛 Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB service is running
- Check if the connection string in `.env` is correct
- Verify MongoDB is installed and accessible

### Port Already in Use

- Backend: Change `PORT` in `.env` file
- Frontend: Vite will automatically use next available port

### CORS Errors

- Ensure backend CORS is configured correctly
- Check if both servers are running

## 📝 License

MIT License - feel free to use this project for learning and development.

## 👨‍💻 Author

Created as a demonstration of full-stack MERN development skills.

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the flexible database
- Recharts for beautiful visualizations
- The open-source community

---

**Happy Coding! 🚀**
