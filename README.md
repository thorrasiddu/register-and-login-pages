# 🔐 Login & Register System

A simple full-stack Login and Registration web application built using **HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB**.

The project allows users to register an account, securely store their password using bcrypt, log in, and access a protected profile using JWT authentication.

---

## 🚀 Features

- User registration
- Username and email duplicate checking
- Password hashing using bcrypt
- User login
- JWT-based authentication
- Protected profile route
- Logout functionality
- MongoDB database integration
- Frontend and backend communication using Fetch API
- CORS support
- Environment variables for sensitive information

---

## 🛠️ Technologies Used

### Frontend
- HTML
- CSS
- JavaScript
- Fetch API
- LocalStorage

### Backend
- Node.js
- Express.js
- JWT
- bcrypt
- dotenv
- CORS

### Database
- MongoDB
- MongoDB Native Node.js Driver

> Mongoose is not used in this project.

---

## 📁 Project Structure

```text
login-and-register/
│
├── backend/
│   ├── server.js
│   ├── .env
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   │
│   ├── login/
│   │   ├── login.html
│   │   └── login.js
│   │
│   ├── register/
│   │   ├── register.html
│   │   └── register.js
│   │
│   └── profile/
│       ├── profile.html
│       └── profile.js
│
└── README.md
