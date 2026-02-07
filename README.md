# anythingAI
# AnythingAI Backend Assignment

Backend REST API built with Node.js, Express, and MongoDB featuring JWT authentication, role-based access control, and CRUD operations.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Joi Validation
- Swagger (API Documentation)
- Helmet & CORS

---

## ✨ Features

- User Registration & Login
- Password hashing using bcrypt
- JWT-based authentication
- Role-Based Access Control (Admin / User)
- Task CRUD APIs
- API versioning (`/api/v1`)
- Global error handling
- Swagger API documentation

---

## 📁 Project Structure

src/
├── config/
│ ├── db.js
│ └── swagger.js
├── controllers/
│ ├── auth.controller.js
│ └── task.controller.js
├── middleware/
│ ├── auth.middleware.js
│ └── rbac.middleware.js
├── models/
│ ├── User.js
│ └── Task.js
├── routes/
│ ├── auth.routes.js
│ └── task.routes.js
├── validators/
│ ├── auth.validator.js
│ └── task.validator.js
├── utils/
│ └── errorHandler.js
└── app.js


---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone <your-repo-url>
cd backend

2️⃣ Install dependencies
npm install

3️⃣ Create .env file
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=supersecretkey
JWT_EXPIRES_IN=1d

4️⃣ Run the server
npm run dev


Server will start on:

http://localhost:5000

🔐 Authentication Flow

Register a user

Login to receive JWT token

Send token in headers:

Authorization: Bearer <token>


Access protected APIs

🧑‍💻 Roles & Permissions
Role	Permissions
User	CRUD only own tasks
Admin	CRUD all tasks
🧪 API Endpoints
Auth

POST /api/v1/auth/register

POST /api/v1/auth/login

Tasks (Protected)

POST /api/v1/tasks

GET /api/v1/tasks

PUT /api/v1/tasks/:id

DELETE /api/v1/tasks/:id

📄 API Documentation (Swagger)

Swagger UI available at:

http://localhost:5000/api-docs

📈 Scalability & Future Improvements

Redis caching for frequently accessed data

Rate limiting to prevent API abuse

Docker containerization

Load balancing with Nginx

Microservices for auth & task modules

Centralized logging (Winston + ELK)

Refresh tokens for enhanced JWT security

✅ Status

✔ Authentication implemented
✔ RBAC implemented
✔ CRUD APIs implemented
✔ MongoDB Atlas connected
✔ Swagger integrated
✔ Assignment completed successfully


---

Task update functionality is implemented at API level and tested via Postman. Frontend demonstrates create, list, and delete operations to keep the UI minimal and focused.
