# 🔐 WDC Task 2 — Backend Development

A **production-grade** REST API built with **Node.js**, **Express**, and **MySQL** featuring JWT authentication, user profile CRUD, rate limiting, and HttpOnly cookie security.

---

## ✨ Features

| Feature                        | Description                                                      |
| ------------------------------ | ---------------------------------------------------------------- |
| **Secure Signup & Login**      | bcrypt password hashing (12 salt rounds) + strict Joi validation |
| **JWT Authentication**         | Token-based auth with cookie-first + Bearer header fallback      |
| **User Profile CRUD**          | Create, Read, Update, Delete with input validation               |
| **Rate Limiting** _(Bonus)_    | 10 requests / 15 min on auth endpoints per IP                    |
| **HttpOnly Cookies** _(Bonus)_ | Secure, httpOnly, sameSite-strict cookie storage                 |
| **Swagger API Docs**           | Interactive OpenAPI docs at `/api-docs`                          |
| **Structured Logging**         | Winston logger with file rotation + Morgan HTTP logging          |
| **Security Headers**           | Helmet middleware for defense-in-depth                           |
| **Centralized Errors**         | Custom `AppError` class with consistent JSON responses           |
| **Graceful Shutdown**          | Proper SIGTERM/SIGINT handling                                   |

---

## 📁 Project Structure

```
src/
├── config/
│   ├── database.js          # Sequelize + MySQL config
│   └── swagger.js           # OpenAPI spec configuration
├── controllers/
│   ├── auth.controller.js   # Signup, Login, GetMe, Logout
│   └── profile.controller.js # Profile CRUD handlers
├── middleware/
│   ├── auth.middleware.js    # JWT verification (cookie-first)
│   └── error.middleware.js   # Global error handler
├── models/
│   ├── User.js              # User model (UUID, bcrypt hooks)
│   └── index.js             # Model registry
├── routes/
│   ├── auth.routes.js       # Auth endpoints + Swagger docs
│   └── profile.routes.js    # Profile endpoints + Swagger docs
├── services/
│   ├── auth.service.js      # Auth business logic
│   └── profile.service.js   # Profile business logic
├── utils/
│   ├── AppError.js          # Custom error class
│   └── logger.js            # Winston logger setup
├── validators/
│   ├── auth.validator.js    # Joi schemas (signup, login)
│   └── profile.validator.js # Joi schema (profile update)
├── app.js                   # Express app setup
└── server.js                # Entry point
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18+
- **MySQL** 8.0+

### 1. Clone & Install

```bash
git clone <repo-url>
cd wdcTask2
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and set your MySQL credentials:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=wdc_task2
JWT_SECRET=your_super_secret_jwt_key_change_me
```

### 3. Create the Database

```sql
CREATE DATABASE wdc_task2;
```

### 4. Start the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

The server will start at `http://localhost:3000`.

---

## 📚 API Endpoints

### Authentication

| Method | Endpoint           | Description                    | Auth |
| ------ | ------------------ | ------------------------------ | ---- |
| `POST` | `/api/auth/signup` | Register a new user            | ❌   |
| `POST` | `/api/auth/login`  | Login with email & password    | ❌   |
| `GET`  | `/api/auth/me`     | Get authenticated user details | ✅   |
| `POST` | `/api/auth/logout` | Logout (clears cookie)         | ❌   |

### User Profile

| Method   | Endpoint           | Description                   | Auth |
| -------- | ------------------ | ----------------------------- | ---- |
| `GET`    | `/api/profile`     | Get current user's profile    | ✅   |
| `GET`    | `/api/profile/all` | Get all profiles (paginated)  | ✅   |
| `GET`    | `/api/profile/:id` | Get a user's profile by ID    | ✅   |
| `PUT`    | `/api/profile`     | Update current user's profile | ✅   |
| `DELETE` | `/api/profile`     | Delete current user's account | ✅   |

### Utility

| Method | Endpoint      | Description                   | Auth |
| ------ | ------------- | ----------------------------- | ---- |
| `GET`  | `/api/health` | Health check                  | ❌   |
| `GET`  | `/api-docs`   | Swagger UI (interactive docs) | ❌   |

---

## 🧪 Example Requests

### Signup

```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"Str0ng!Pass"}'
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"Str0ng!Pass"}'
```

### Get Me (with token)

```bash
curl http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer <YOUR_JWT_TOKEN>"
```

### Update Profile

```bash
curl -X PUT http://localhost:3000/api/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_JWT_TOKEN>" \
  -d '{"bio":"Full-stack developer","phone":"+91 9876543210","address":"Mumbai, India"}'
```

---

## 🔒 Security Features

- **bcrypt** — Passwords hashed with 12 salt rounds
- **Joi validation** — Schema-based input validation (password requires uppercase, lowercase, digit, special char)
- **HttpOnly cookies** — JWT stored in secure, httpOnly, sameSite-strict cookie
- **Rate limiting** — 10 requests per 15 minutes on auth endpoints
- **Helmet** — Security headers (X-Frame-Options, CSP, etc.)
- **CORS** — Configurable cross-origin resource sharing

---

## 📝 Environment Variables

| Variable               | Default       | Description             |
| ---------------------- | ------------- | ----------------------- |
| `PORT`                 | `3000`        | Server port             |
| `NODE_ENV`             | `development` | Environment             |
| `DB_HOST`              | `localhost`   | MySQL host              |
| `DB_PORT`              | `3306`        | MySQL port              |
| `DB_USER`              | `root`        | MySQL user              |
| `DB_PASSWORD`          | —             | MySQL password          |
| `DB_NAME`              | `wdc_task2`   | Database name           |
| `JWT_SECRET`           | —             | JWT signing secret      |
| `JWT_EXPIRES_IN`       | `24h`         | Token expiry            |
| `COOKIE_MAX_AGE`       | `86400000`    | Cookie max age (ms)     |
| `RATE_LIMIT_WINDOW_MS` | `900000`      | Rate limit window (ms)  |
| `RATE_LIMIT_MAX`       | `10`          | Max requests per window |

---

## 📄 License

ISC
