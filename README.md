# 🔐 Full Stack Auth System

A complete authentication system built using **React, Node.js, Express, and MongoDB** with JWT-based authentication and optional OAuth integration.

---

## 🚀 Features

* ✅ User Signup & Login
* 🔐 JWT Authentication
* 🛡️ Protected Routes
* 🔑 Password Hashing using bcrypt
* 🌐 REST API (Express)
* ⚛️ React Frontend
* 📦 Redux Toolkit (State Management)
* 🎨 Responsive UI (Tailwind CSS)
* 🔄 Persistent Login (localStorage)
* 🔐 OAuth (Google/GitHub - optional)

---

## 🛠️ Tech Stack

### Frontend

* React
* Redux Toolkit
* Axios
* React Router

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT (jsonwebtoken)
* bcryptjs

---

## 📁 Project Structure

auth-system/
│
├── client/        # React frontend
├── server/        # Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/auth-system.git
cd auth-system
```

---

### 2️⃣ Setup Backend

```bash
cd server
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key

GOOGLE_CLIENT_ID=your_google_id
GOOGLE_CLIENT_SECRET=your_google_secret
```

Run backend:

```bash
npm start
```

---

### 3️⃣ Setup Frontend

```bash
cd client
npm install
npm run dev
```

---

## 🔐 API Endpoints

### Auth Routes

| Method | Endpoint          | Description          |
| ------ | ----------------- | -------------------- |
| POST   | /api/auth/signup  | Register user        |
| POST   | /api/auth/login   | Login user           |
| GET    | /api/auth/profile | Get user (Protected) |

---

## 🧪 Example Request

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

---

## 🛡️ Authentication Flow

1. User logs in
2. Server returns JWT token
3. Token stored in localStorage
4. Token sent in headers
5. Protected routes verify token

---

## 🚀 Future Improvements

* Refresh Tokens
* Role-based authentication (Admin/User)
* Email verification
* Password reset system

---

## 👨‍💻 Author

Vivek
GitHub: https://github.com/saivivekanand27

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!
