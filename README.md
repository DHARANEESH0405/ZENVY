# Full-Stack eCommerce Platform

A powerful, modern, and highly scalable eCommerce platform inspired by Amazon and Flipkart, built on the MERN stack with Redux Toolkit and Tailwind CSS.

## 🌟 Features
- **Responsive Design**: Flawless experience across mobile, tablet, and desktop viewports.
- **Product Management**: Full catalog with individual product pages, ratings, search, and pagination.
- **Shopping Cart**: Robust cart management, tax calculation, and local storage persistence.
- **Mock Checkout**: Simulated order processing across Shipping, Payment, and Final Review steps.
- **User Authentication**: Secure JWT-based registration, login, and profile editing.
- **Admin Dashboard**: Specialized zones for administrators to manage users, products, and incoming orders.

## 🚀 Technology Stack
- **Frontend**: React.js (Vite), Tailwind CSS v4, React Router, Redux Toolkit
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)

## 📦 Running Locally

Follow these steps to setup and run the project locally.

### 1. Root Installation
Make sure you have Node JS and MongoDB running locally on your system (`mongodb://localhost:27017/ecommerce`).

### 2. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Seed the database with sample Users and 30 Dummy Products:
   ```bash
   npm run data:import
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```
   *The Express server will start on port 5000.*

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
   *The React app will be available on port 5173.*

### 🔑 Test Accounts
- **Admin User**: `admin@example.com` | Password: `123456`
- **Standard User**: `john@example.com` | Password: `123456`

## 🎨 UI Aesthetics
This application was styled strictly using Tailwind CSS utility classes aiming for a very clean, dynamic UI featuring soft shadows, custom font tracking, scalable grids, hover states, and smooth rounded borders. 
