# School Management System

A comprehensive, production-ready School Management System built with Next.js 14+, MongoDB, and Tailwind CSS.

## 🚀 Features

- **Role-Based Access Control**: Admin, Teacher, Student portals.
- **Authentication**: Secure login/registration with NextAuth.js.
- **Dashboard**: Interactive dashboards for all user roles.
- **Modules**:
  - Class Management
  - Student & Teacher Management
  - Attendance Tracking
  - Result Management
  - Notices & Announcements
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS.

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **Backend**: Next.js Server Actions / API Routes
- **Database**: MongoDB (Mongoose ORM)
- **Auth**: NextAuth.js (JWT)
- **Icons**: Lucide React

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/school-management-system.git
   cd school-management-system
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment:
   Rename `.env.example` to `.env` and fill in your MongoDB URI and NextAuth Secret.

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Seed the database (First time only):
   Visit `http://localhost:3000/api/seed` to create an Admin account.

## 🔑 Default Credentials

- **Admin**: `admin` / `admin123`
- **Teacher**: `teacher1` / `admin123`
- **Student**: `student1` / `admin123`

## 📜 License

This project is licensed under the MIT License.
