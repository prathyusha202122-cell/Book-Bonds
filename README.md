# 📚 BookBonds – Book Sharing Platform

**BookBonds** is a web-based book-sharing platform designed to connect book lovers and encourage the sharing and reuse of books. It provides a convenient way for users to explore books, manage book listings, and send or respond to book requests.

## 🌟 Project Overview

BookBonds aims to build a community where readers can connect through books. Instead of letting books remain unused, users can share them with others and make reading more accessible.

## ✨ Features

- **User Authentication:** Register and log in to access the platform.
- **Book Management:** Add, view, and manage book listings.
- **Book Discovery:** Browse available books.
- **Book Requests:** Send requests for books and manage received requests.
- **Request Management:** Respond to book-sharing requests.
- **Admin Management:** Dedicated admin-related functionality.
- **Image Uploads:** Upload and display book images.
- **Notifications:** User-friendly notifications and alerts.
- **Responsive Interface:** Interactive web interface.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- React Icons
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- REST API

## 📂 Project Structure

```text
Book-Bonds/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
│
├── routes/
│   ├── authRoutes.js
│   ├── bookRoutes.js
│   ├── adminRoutes.js
│   └── requestRoutes.js
│
├── models/
├── controllers/
├── uploads/
│
├── index.html
├── index.js
├── server.js
├── package.json
├── vite.config.js
└── README.md
```

*Note: The structure above is illustrative. Adjust folder names to match your actual project.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/prathyusha202122-cell/Book-Bonds.git
```

### 2. Navigate to the Project Folder

```bash
cd Book-Bonds
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend directory.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the MongoDB connection string with your own database URL.

### 5. Start the Backend Server

```bash
node server.js
```

### 6. Start the Frontend

Open another terminal and run:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔗 Repository

GitHub: https://github.com/prathyusha202122-cell/Book-Bonds

## 🎯 Future Enhancements

- Real-time chat between users.
- Book ratings and reviews.
- Advanced search and filtering.
- Book recommendations.
- Location-based book sharing.
- Improved user dashboard.

## 👩‍💻 Developer

**Arepalli Venkata Lakshmi Prathyusha**

B.Tech – Computer Science and Engineering

Interested in Python Full Stack Development, Web Technologies, and Building Real-World Applications.

---

⭐ If you find this project interesting, feel free to explore the repository!
