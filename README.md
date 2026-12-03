
# ebd-bnb 🏡

An Airbnb-style web application developed as part of the EBD course at the German International University (GIU).

## 📌 About the Project

ebd-bnb is a web application that allows users to browse accommodation listings, view prices per night, and save their favorite properties.

The application consists of a React frontend and a Node.js/Express backend connected to MongoDB.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## 📂 Project Structure

```text
ebd-bnb/
├── backend/
│   ├── controllers/
│   │   └── listingController.js
│   ├── models/
│   │   └── Listing.js
│   ├── routes/
│   │   └── listingRoutes.js
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   └── ListingCard.jsx
│   │   ├── data/
│   │   │   └── listings.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## ✨ Features

- Display accommodation listings.
- View property prices per night.
- Save and unsave individual listings.
- Interactive React components.
- Backend API for managing listings.
- MongoDB database integration.

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Yehiasherif06/ebd-bnb.git
cd ebd-bnb
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file containing your MongoDB connection string and any required environment variables.

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a second terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 👨‍💻 Author

**Yehia Sherif**

German International University (GIU)

EBD Course
