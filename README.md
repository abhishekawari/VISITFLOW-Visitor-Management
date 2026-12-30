# VISITFLOW – Visitor Pass Management System

A professional MERN Stack based Visitor Pass Management System designed to simplify visitor registration and tracking.

## Features

- Visitor Registration
- Live Visitor Dashboard
- Check-In Management
- Check-Out Management
- Visitor Status Tracking
- MongoDB Database Integration
- Responsive and Modern UI

## Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
Visitor_Pass_Management/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .gitignore
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── .gitignore
└── README.md
```

## Installation & Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd backend
npm install
npm start
```

Create a `.env` file inside backend:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/visitors | Get all visitors |
| POST | /api/visitors | Register visitor |
| PUT | /api/visitors/:id/status | Update visitor status |

## Developer

VISITFLOW – Visitor Pass Management System

## License

This project is created for educational purposes.