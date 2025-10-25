Expense Tracker App

A simple expense tracker built with React.js (frontend) and Node.js + Express + MongoDB (backend).
It allows users to create categories, add expenses, and sends email alerts when the budget limit is exceeded.

Installation
1. Clone the repository https://github.com/KlaridaMucaj/Expense-Tracker

cd expense-tracker

2. Install dependencies

For backend:

cd backend
npm install


For frontend:

cd frontend
npm install

3. Setup .env files

Create a .env file in  backend.
You can use the provided .env.example as a reference:

backend/.env.example

PORT=5000
MONGO_URI=mongodb://localhost:27017/Expense-Tracker
ALERT_EMAIL=your-email@example.com
BUDGET_LIMIT=1000
RESEND_API_KEY=your-resend-api-key


MONGO_URI: You can use your local MongoDB or MongoDB Atlas connection string. 

ALERT_EMAIL: The email that will receive budget alerts.

RESEND_API_KEY: API key from Resend email service.

 Running the Project

Backend
cd backend
npm start


Server will run on http://localhost:5000.

Frontend
cd frontend
npm start


Frontend will run on http://localhost:3000.

📧 Email Service

Service used: Resend (https://resend.com)

Purpose: Send an alert email when total expenses exceed the budget limit of 1000.



