# LuxeStay - Premium Room Booking System

A full-stack web application designed for booking luxurious hotel rooms with a modern, dynamic user interface.

## 🚀 Tech Stack
- **Frontend**: React.js (via Vite), React Router, Lucide Icons, Custom Vanilla CSS (Glassmorphism design)
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB

## ✨ Features
- **Premium UI/UX**: Stunning design featuring glassmorphism cards, vibrant gradients, and smooth micro-animations.
- **Browse Rooms**: View a curated list of luxury suites and rooms with dynamic pricing and amenities.
- **Seamless Booking**: Easy-to-use booking form with date and time slot selection.
- **RESTful API**: Robust backend to handle data fetching and booking creation.

## 🛠️ Local Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally on default port `27017`.

### 1. Initialize the Database
Open a terminal and populate the initial room data:
```bash
cd server
npm install
node seed.js
```

### 2. Start the Backend Server
In the same terminal (or a new one), start the API server:
```bash
cd server
npm start
```
*The backend API will run on `http://localhost:5000`*

### 3. Start the Frontend Application
Open a new terminal window:
```bash
cd client
npm install
npm run dev
```
*The application will open at `http://localhost:5173`*

## 📁 Project Structure
- `/client` - React frontend application
- `/server` - Node.js Express API and MongoDB models

---
*Developed for academic submission.*
