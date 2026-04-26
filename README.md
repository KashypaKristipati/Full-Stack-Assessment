# 🚀 Team Apex – Student Team Members Management Application

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing student team members. Built for SRM Institute of Science and Technology – Full Stack Development (21CSS301T) CLAT-2 Assessment.

---

## 📋 Project Description

This app allows a student team to:
- Add new team members with profile photos
- View all team members in a card grid layout
- Click any member to see their full details

---

## 🗂 Project Structure

```
team-app/
├── backend/
│   ├── middleware/
│   │   └── upload.js        # Multer image upload config
│   ├── models/
│   │   └── Member.js        # Mongoose schema
│   ├── routes/
│   │   └── members.js       # API routes
│   ├── uploads/             # Uploaded profile images (auto-created)
│   ├── .env                 # Environment variables
│   ├── package.json
│   └── server.js            # Express app entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── HomePage.js
    │   │   ├── AddMemberPage.js
    │   │   ├── ViewMembersPage.js
    │   │   └── MemberDetailsPage.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

---

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally) or MongoDB Atlas
- [MongoDB Compass](https://www.mongodb.com/products/compass) (optional GUI)

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_TEAM_NAME/YOUR_REPO_NAME.git
cd team-app
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/teamapp
```

Create the uploads folder:
```bash
mkdir uploads
```

Start the backend:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

Backend will run on: `http://localhost:5000`

### 3. Setup Frontend
```bash
cd ../frontend
npm install
npm start
```

Frontend will run on: `http://localhost:3000`

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/members` | Retrieve all team members |
| GET | `/api/members/:id` | Get a single member by ID |
| POST | `/api/members` | Add a new team member (multipart/form-data) |

### POST /api/members – Request Body (form-data)
| Field | Type | Required |
|-------|------|----------|
| name | text | ✅ Yes |
| roll | text | ✅ Yes |
| year | text | ✅ Yes |
| degree | text | ✅ Yes |
| email | text | No |
| project | text | No |
| hobbies | text | No (comma separated) |
| certificate | text | No |
| internship | text | No |
| aboutYourAim | text | No |
| image | file | No |

### Test APIs in Browser
- All members: `http://localhost:5000/api/members`
- Single member: `http://localhost:5000/api/members/<member_id>`

---

## 🛠 How to Run the App

1. Start MongoDB locally (or use Atlas)
2. Run backend: `cd backend && npm start`
3. Run frontend: `cd frontend && npm start`
4. Open `http://localhost:3000` in your browser
5. Navigate to **Add Member** to add team members
6. Navigate to **View Members** to see all members
7. Click **View Details** on any card to see full profile

---

## 🧰 Technologies Used

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| File Upload | Multer |
| Styling | Custom CSS with Google Fonts |
| Editor | Visual Studio Code |
| DB GUI | MongoDB Compass |

---

## 👥 Team Members

> Add your team members here

---

*SRM Institute of Science and Technology — Full Stack Development (21CSS301T) — CLAT-2, 2024-25*
