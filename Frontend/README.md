# Mini-Message-Box

A cozy, full-stack community message board where users can register, log in securely, post warm notes, and manage their own messages.

## Features

- **User Authentication:** Register, Login, and Logout using JWT stored in HTTP-only cookies and `bcrypt` password hashing.
- **Community Message Wall:** View all posted messages in a soft, pastel-themed responsive grid.
- **Post Messages:** Share new notes in real time with instant UI updates.
- **Delete Own Messages:** Users can delete only the messages they authored.
- **Responsive UI:** Built with Tailwind CSS for clean desktop and mobile viewing.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express, CORS, Cookie-Parser
- **Authentication:** JWT (HTTP-only cookies), bcrypt
- **Database:** Prisma ORM, SQLite

## Getting Started (Run Locally)

### 1. Clone the repository

```bash
git clone [https://github.com/your-username/mini-message-box.git](https://github.com/your-username/mini-message-box.git)
cd mini-message-box
```
### 2.Backend Setup

Bashcd backend
npm install

### 3.Create a .env file inside the backend folder and add your variables:

DATABASE_URL="file:./dev.db"
JWT_SECRET="your_secret_key"

### 4.Run Prisma migrations and start the server:
Bashnpx prisma migrate dev
npm run dev
(The backend server runs on http://localhost:8000.)

### 5.Frontend SetupOpen a new terminal, go to the frontend folder, and start the app:
Bashcd frontend
npm install
npm run dev
(The frontend runs on http://localhost:5173.)

### API Endpoints

Method    Endpoint        Description
POST      /auth/register  --Create a new user account
POST      /auth/login     --Log in and set auth cookie
POST      /auth/logout    --Log out and clear auth cookie
GET       /messages       --Get all community messages
POST      /messages       --Create a new message
DELETE    /messages/:id   --Delete a user's own message