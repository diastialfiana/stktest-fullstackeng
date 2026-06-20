# STK Technical Test - Fullstack Menu Tree System

A robust, full-stack application that implements a hierarchical menu tree system with Create, Read, Update, and Delete (CRUD) operations. The system supports nested menu items with unlimited depth and features a modern, responsive UI.

## 🎥 Video Demo

*(Replace the line below with your video link or simply drag-and-drop your .mp4 video file into this README on GitHub!)*
[

https://github.com/user-attachments/assets/1a36f2e2-cfcd-4807-861b-28d3d4113e4d



](#)

---

## 🎯 Features

*   **Hierarchical Structure**: Display and manage menus in a nested tree structure with unlimited depth.
*   **CRUD Operations**: Add, Edit, Delete (cascading), and View menu items.
*   **Interactive UI**: Expand/collapse nodes, search/filter functionality, and real-time form interactions.
*   **API Documentation**: Comprehensive Swagger/OpenAPI documentation.
*   **Clean Architecture**: Backend built with NestJS using modular, service-oriented architecture.
*   **Modern Frontend**: Built with React (Vite), TypeScript, and styled with Tailwind CSS.

---

## 🛠️ Technology Stack & Architecture Decisions

### **Backend**
*   **Framework**: [NestJS](https://nestjs.com/) (TypeScript)
    *   *Decision*: Chosen for its powerful dependency injection, strict typing, and out-of-the-box support for Clean Architecture and SOLID principles.
*   **Database**: MySQL
    *   *Decision*: A reliable relational database, perfect for storing hierarchical data.
*   **ORM**: TypeORM
    *   *Decision*: Integrates seamlessly with NestJS and provides excellent features for recursive relationships (Self-Referencing Tables) needed for the tree structure.
*   **Validation**: `class-validator` and `class-transformer` for robust DTO validation.

### **Frontend**
*   **Framework**: [React.js](https://react.dev/) via Vite
    *   *Decision*: React provides a highly interactive component-based architecture. Vite was chosen over Create React App for its blazing-fast HMR (Hot Module Replacement) and optimized build times.
*   **Styling**: Tailwind CSS
    *   *Decision*: Utility-first CSS framework that allows for rapid UI development and ensures consistent design tokens matching the provided Figma design.
*   **HTTP Client**: Axios
*   **Icons**: Lucide React

---

## 🚀 Setup Instructions

### Prerequisites
Before you begin, ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (v18 or higher recommended)
*   [MySQL Server](https://dev.mysql.com/downloads/mysql/) (or XAMPP/MAMP)

### 1. Database Setup
1. Ensure your MySQL server is running.
2. Create a new database named `stk_menu_db`:
   ```sql
   CREATE DATABASE stk_menu_db;
   ```
3. *Note: You do not need to manually run migrations. The application uses TypeORM's `synchronize: true` feature in development to automatically generate the required `menus` table based on the entity definition. (A `schema.sql` is also provided in the root directory for reference).*

---

## 💻 How to Run in Development Mode

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment variables file:
   ```bash
   cp ../.env.example .env
   ```
   *Edit the `.env` file if your MySQL credentials differ from the defaults (root, no password, port 3306).*
4. Start the backend server:
   ```bash
   npm run start:dev
   ```
   *The API will be available at `http://localhost:8080`.*

### Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment variables file:
   ```bash
   cp ../.env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   *The application will open in your browser at `http://localhost:5173`.*

---

## 📦 How to Run in Production Mode

To run the application in a production environment, the code needs to be built and served optimally.

### Backend (Production)
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install only production dependencies and build the app:
   ```bash
   npm install
   npm run build
   ```
3. Run the compiled application:
   ```bash
   npm run start:prod
   ```

### Frontend (Production)
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Build the optimized static assets:
   ```bash
   npm install
   npm run build
   ```
3. Preview the production build locally:
   ```bash
   npm run preview
   ```
   *(In a real production environment, the contents of the `frontend/dist` folder would be served by a web server like Nginx, Apache, or deployed to Vercel/Netlify).*

---

## 📚 API Documentation

The backend API is fully documented using Swagger/OpenAPI. Once the backend server is running, you can access the interactive documentation UI to test all endpoints.

👉 **Swagger UI Access:** [http://localhost:8080/api/docs](http://localhost:8080/api/docs)

### Core Endpoints Overview
*   `GET /api/menus` - Get the complete hierarchical menu tree.
*   `GET /api/menus/:id` - Get details of a single menu.
*   `POST /api/menus` - Create a new root or child menu.
*   `PUT /api/menus/:id` - Update an existing menu's name.
*   `DELETE /api/menus/:id` - Delete a menu (automatically cascades to delete all its children).
