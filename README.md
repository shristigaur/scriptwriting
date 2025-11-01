# The Scriptorium — The Cursive Alchemist

An interactive handwriting practice web application with beautiful cursive styling. Practice individual letters, full alphabet sequences, and complete sentences with real-time feedback and progress tracking.

## Features

### 🎨 Interactive Practice
- **Letter Practice**: Practice all 26 lowercase and uppercase letters individually
- **All Letters Mode**: Cycle through the entire alphabet in one practice box with auto-advance
- **Sentence Practice**: Practice writing complete sentences on a larger canvas
- **Smooth Drawing**: Quadratic curve smoothing for natural handwriting with mouse/trackpad
- **Adjustable Pen Size**: Customize pen thickness (4-16px for letters, 3-12px for sentences)
- **Real-time Scoring**: Get instant feedback based on coverage, stroke count, and accuracy

### 👤 User Authentication
- Register and login to save progress to the cloud
- Practice data synced to MongoDB Atlas
- Local progress tracking with localStorage (works without login too)

### 📊 Progress Tracking
- Track practice count per letter (uppercase and lowercase separately)
- View average scores and last score for each letter
- Sentence practice statistics
- Progress persists across sessions

### 🎯 Modern Tech Stack
- **Frontend**: React 19.1.1 + Vite 7.1.12
- **Backend**: Express 4.18.2 + MongoDB/Mongoose
- **Authentication**: JWT + bcryptjs
- **Styling**: Custom CSS with ornate cursive theme
- **Fonts**: Google Fonts (Cormorant Garamond, Great Vibes)

## How to Run Locally

### Prerequisites
- Node.js installed
- MongoDB Atlas account (or local MongoDB)

### Installation

1. **Install frontend dependencies:**
```bash
npm install
```

2. **Install backend dependencies:**
```bash
cd backend
npm install
```

3. **Configure environment variables:**
```bash
cd backend
cp .env.example .env
# Edit .env and add your MongoDB connection string
```

### Running the Application

You need to run both the backend and frontend servers:

**Terminal 1 - Backend Server:**
```bash
cd backend
node server.js
```
Backend will start on `http://localhost:5000`

**Terminal 2 - Frontend Dev Server:**
```bash
npm run dev
```
Frontend will start on `http://localhost:5173`

Open `http://localhost:5173` in your browser to use the app.

## Usage

1. **Home Page**: View all letter lessons with progress indicators
2. **Practice Letter**: Click "Practice" on any letter card to start tracing
3. **All Letters**: Practice the entire alphabet in sequence with auto-advance
4. **Sentences**: Practice writing complete sentences for fluency
5. **Login/Register**: Create an account to save progress to the cloud
6. **Adjust Settings**: Toggle uppercase/lowercase, adjust pen size, enable auto-advance

## Project Structure

```
/
├── src/
│   ├── App.jsx          # Main React component with all practice features
│   ├── App.css          # Ornate cursive styling
│   ├── api.js           # Backend API integration
│   ├── main.jsx         # React entry point
│   └── assets/
├── backend/
│   ├── server.js        # Express server entry
│   ├── config/
│   │   └── db.js        # MongoDB connection
│   ├── models/          # Mongoose schemas (User, PracticeSession, Badge)
│   ├── routes/          # API routes (auth, practice)
│   ├── controllers/     # Business logic
│   ├── services/        # Handwriting analysis algorithm
│   └── middleware/      # JWT authentication
├── index.html
├── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login

### Practice
- `POST /api/practice/submit` - Save practice session
- `GET /api/practice/history` - Get practice history
- `GET /api/practice/stats` - Get user statistics

## Technologies Used

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Express** - Backend API framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **SVG** - Drawing canvas and letter rendering

## Tips for Best Experience

- Use a mouse, trackpad, or touch screen for drawing
- Adjust pen size for your comfort
- Enable auto-advance in "All Letters" mode for faster practice
- Practice each letter multiple times to improve your average score
- Login to track progress across devices

Enjoy the Scriptorium and happy writing! ✍️
