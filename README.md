# 🔐 Express TypeScript Authentication System

A production-ready authentication system built using **Express.js**, **TypeScript**, **MongoDB**, **JWT**, **Google OAuth**, and **Email Verification**.

---

## 🚀 Features

✅ User Registration  
✅ User Login  
✅ JWT Authentication  
✅ Google OAuth Login  
✅ Password Hashing (bcrypt)  
✅ MongoDB (Mongoose)   
✅ Protected Routes  
✅ TypeScript Strict Mode  

---

## 🛠 Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB + Mongoose
- JWT
- Nodemailer
- Google OAuth
- bcrypt

---

## 📂 Project Structure
app/
├── config/
├── middleware/
├── modules/
│ ├── auth/
│ └── user/
├── routes/
├── utils/
├── emails/
server.ts

---

## ⚙️ Environment Variables

Create `.env` file in root:
PORT=5000

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d

MONGO_URI=your_mongodb_uri

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_app_password

FRONTEND_URL=http://localhost:5173

GOOGLE_CLIENT_ID=your_google_client_id


---

## 📦 Installation

### Clone Repo

```bash
git clone <your-repo-url>
cd project
```
## Install Dependencies
npm install

## Run Server
npm run dev


