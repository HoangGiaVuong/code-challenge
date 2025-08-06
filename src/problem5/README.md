# ExpressJS User Management API

This is a RESTful API built with **ExpressJS**, **Sequelize**, **TypeScript**, and **PostgreSQL**. It supports user management features such as:

- Create, Read, Update, Delete (CRUD) users
- Get users filtered by the first character of their username
- Input validation using `Joi`
- Docker and docker-compose support

---

## 📁 Project Structure

```
.
├── src/
│   ├── config/            # Environment & DB config
│   ├── controllers/       # Request handlers
│   ├── middlewares/       # Validation middlewares
│   ├── models/            # Sequelize models
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── validations/       # Joi validation schemas
│   └── index.ts           # App entry point
├── Dockerfile
├── docker-compose.yml
├── .env
├── README.md
└── tsconfig.json
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-repo/your-project.git
cd your-project
```

### 2. Configure environment variables

Create a `.env` file:

```env
PORT=3000
DB_HOST=db
DB_PORT=5432
DB_NAME=mydb
DB_USER=postgres
DB_PASSWORD=yourpassword
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=3600s
```

---

## 🐳 Running with Docker

### 1. Build and run services

```bash
docker-compose up --build
```

This will:

- Start PostgreSQL in a container
- Build and run the NodeJS app
- Run database migrations

### 2. Access the API

Open [http://localhost:3000/api/users](http://localhost:3000/api/users) to interact with the API.

---

## 📮 API Endpoints

| Method | Endpoint                        | Description                        |
|--------|----------------------------------|------------------------------------|
| POST   | `/api/users`                    | Create a new user                  |
| GET    | `/api/users`                    | Get all users                      |
| GET    | `/api/users/:id`                | Get user by ID                     |
| PUT    | `/api/users/:id`                | Update user by ID                  |
| DELETE | `/api/users/:id`                | Delete user by ID                  |
| POST   | `/api/users/by-first-char`      | Get users by first character       |

---

## 🧪 Development

### Run locally without Docker

```bash
npm install
npm run dev
```

Ensure PostgreSQL is running and `.env` points to the correct DB host and port.

---

## 📦 Build & Start Production

```bash
npm run build
npm start
```

---

## 🧼 Code Format

This project uses **Prettier** and **ESLint** (optional if you want to add later).

---

## 🔐 Authentication (Optional)

You can extend this project by adding JWT-based login functionality. The base is already prepared with `JWT_SECRET` and `JWT_EXPIRES_IN`.

---

## 🛠️ License

This project is licensed under the MIT License.