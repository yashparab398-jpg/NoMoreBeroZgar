# NoMoreBerojgar 🚀

A full-stack job recruitment platform built with the MERN stack. NoMoreBerojgar connects job seekers with recruiters, allowing users to discover jobs, apply for positions, manage profiles, and communicate through real-time chat.

## 📌 About the Project

NoMoreBerojgar is designed to simplify the job-search and recruitment process by providing a single platform for both candidates and recruiters.

Job seekers can browse and search for available opportunities, view job details, apply for positions, and track their applications. Recruiters can create company profiles, publish job openings, manage listings, and review applicants.

The platform also includes a real-time messaging system powered by Socket.IO, allowing users to communicate within the application.

## ✨ Features

### 👨‍💼 Job Seekers

- User registration and login
- Secure authentication using JWT
- Browse available jobs
- Search and filter job listings
- View detailed job descriptions
- Apply for jobs
- Track applied jobs
- Update user profile
- Upload profile information/files
- Real-time communication with other users

### 🏢 Recruiters / Admin

- Recruiter authentication
- Create and manage company profiles
- Update company information
- Post new job opportunities
- Manage existing job postings
- View job applicants
- Review applications
- Protected admin routes

### 💬 Real-Time Chat

- Real-time messaging using Socket.IO
- Online user tracking
- Message delivery status
- Seen/read status
- Typing indicators
- Conversation management
- Persistent messages using MongoDB

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- React Router
- Redux Toolkit
- Redux Persist
- Tailwind CSS
- Axios
- Socket.IO Client
- Framer Motion
- Radix UI
- Lucide React
- Sonner

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Socket.IO
- Multer
- Cloudinary
- CORS
- Cookie Parser
- dotenv

## 🏗️ Project Architecture

```text
NoMoreBerojgar/
│
├── backend/
│   ├── controllers/
│   │   ├── application.controller.js
│   │   ├── company.controller.js
│   │   ├── job.controller.js
│   │   ├── message.controller.js
│   │   └── user.controller.js
│   │
│   ├── middlewares/
│   │   ├── isAuthenticated.js
│   │   └── mutler.js
│   │
│   ├── models/
│   │   ├── application.model.js
│   │   ├── company.model.js
│   │   ├── conversation.model.js
│   │   ├── job.model.js
│   │   ├── message.model.js
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   ├── application.route.js
│   │   ├── company.route.js
│   │   ├── job.route.js
│   │   ├── message.route.js
│   │   └── user.route.js
│   │
│   ├── utils/
│   │   ├── cloudinary.js
│   │   ├── datauri.js
│   │   └── db.js
│   │
│   ├── index.js
│   ├── seed.js
│   └── package.json
│
└── frontend/
    ├── public/
    └── src/
        ├── assets/
        ├── components/
        │   ├── admin/
        │   ├── auth/
        │   ├── shared/
        │   └── ui/
        │
        ├── hooks/
        ├── lib/
        ├── pages/
        ├── redux/
        ├── utils/
        ├── App.jsx
        ├── App.css
        ├── index.css
        ├── main.jsx
        └── socket.js
```

## 🔄 Application Flow

```text
                ┌──────────────────┐
                │     Frontend     │
                │ React + Vite     │
                └────────┬─────────┘
                         │
                    REST API
                         │
                         ▼
                ┌──────────────────┐
                │     Backend      │
                │ Node + Express   │
                └────────┬─────────┘
                         │
              ┌──────────┴──────────┐
              │                     │
              ▼                     ▼
       ┌─────────────┐       ┌─────────────┐
       │   MongoDB   │       │  Cloudinary │
       │   Database  │       │    Files    │
       └─────────────┘       └─────────────┘

                         │
                         ▼
                  ┌─────────────┐
                  │  Socket.IO  │
                  │ Real-Time   │
                  │    Chat     │
                  └─────────────┘
```

## 🔐 Authentication

The application uses JWT-based authentication with protected routes.

Authentication includes:

- User registration
- User login
- JWT token handling
- HTTP-only cookies
- Protected API routes
- Protected recruiter/admin routes
- Password hashing with bcryptjs

## 🗄️ Database Models

The backend uses MongoDB with Mongoose.

The main models include:

- **User** – Stores user and profile information
- **Company** – Stores recruiter/company information
- **Job** – Stores job listings
- **Application** – Stores job applications
- **Conversation** – Stores chat conversations
- **Message** – Stores individual messages

## 🔌 API Routes

The backend exposes the following API groups:

```text
/api/v1/user
/api/v1/company
/api/v1/job
/api/v1/application
/api/v1/message
```

These APIs handle authentication, users, companies, jobs, applications, and messaging.

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/NoMoreBerojgar.git
cd NoMoreBerojgar
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

## 🔑 Environment Variables

Create a `.env` file inside the `backend` directory.

Example:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret

CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

> **Important:** Never commit your actual `.env` file, database credentials, JWT secrets, Cloudinary credentials, or other private keys to GitHub.

## ▶️ Running the Application

### Start the Backend

```bash
cd backend
npm run dev
```

The backend will run on:

```text
http://localhost:3000
```

### Start the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

Open the frontend URL in your browser.

## 📱 Main Application Pages

### Public Pages

- Home
- Login
- Signup
- Jobs
- Job Description
- Browse Jobs

### User Pages

- Profile
- Applied Jobs
- Chat

### Recruiter/Admin Pages

- Companies
- Create Company
- Company Setup
- Manage Jobs
- Post Job
- Applicants

## 💬 Real-Time Messaging

NoMoreBerojgar uses **Socket.IO** for real-time communication.

```text
User A
   │
   │ Message
   ▼
Socket.IO Server
   │
   │ Real-time event
   ▼
User B
```

The chat system handles:

- Online/offline users
- New messages
- Message delivery
- Message seen status
- Typing indicators
- Stop typing events

## 📂 GitHub `.gitignore`

Make sure the following are not pushed to GitHub:

```gitignore
node_modules/
.env
.env.*
dist/
build/
*.log
```

Verify that `node_modules` and `.env` are excluded before committing.

## 🚀 Future Improvements

Potential improvements for future versions include:

- Advanced job recommendation system
- Resume parsing
- Email notifications
- Recruiter analytics dashboard
- Advanced search and filtering
- Job bookmarking
- Application status notifications
- Social login
- Production deployment
- Improved role-based authorization
- Automated testing

## 🎯 Learning Outcomes

This project demonstrates practical experience with:

- Full-stack MERN development
- REST API development
- MongoDB database design
- JWT authentication
- Protected routes
- File uploads
- Cloudinary integration
- State management with Redux Toolkit
- Real-time communication with Socket.IO
- React component architecture
- Responsive UI development
- Frontend/backend integration

## 👨‍💻 Author

**Yash Parab**

GitHub:  
https://github.com/yashparab398-jpg

---

## ⭐ If You Like This Project

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub.
