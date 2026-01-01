# Express.js Passport.js Authentication Template

A complete authentication system built with Express.js, Passport.js, Sequelize ORM, and MySQL.

## Features

- User registration and login with email validation
- Password hashing with bcrypt
- Session management with express-session and Sequelize store
- Local authentication strategy with Passport.js
- Protected routes with authentication middleware
- Comprehensive error handling
- Input validation with express-validator
- TypeScript support

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)
- **MySQL** (v5.7 or higher)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd expressjs-passportjs-template
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory and add the following variables:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_NAME=express_js_auth_template
DB_USER=root
DB_PASSWORD=root

SESSION_SECRET=your-super-secret-session-key-change-this-in-production
```

**Important:** Update the database credentials to match your MySQL configuration.

### 4. Create MySQL Database

Open MySQL and create a new database:

```sql
CREATE DATABASE express_js_auth_template;
```

### 5. Start the Development Server

```bash
npm run dev
```

The server will start at `http://localhost:5000`

You should see the following output:

```
Database connection established successfully.
Database synchronized successfully.
Session store synchronized successfully.
Server is running on http://localhost:5000
```

## Available Scripts

- `npm run dev` - Start development server with auto-reload (uses nodemon)
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled production build

## Project Structure

```
expressjs-passportjs-template/
├── config/              # Configuration files
│   ├── database.ts      # Sequelize database setup
│   ├── passport.ts      # Passport authentication strategies
│   ├── session.ts       # Session configuration
│   └── index.ts         # Config exports
├── controllers/         # Request handlers
│   ├── authController.ts
│   ├── userController.ts
│   └── index.ts
├── middlewares/         # Custom middleware
│   ├── auth.ts          # Authentication middleware
│   ├── errorHandler.ts  # Error handling middleware
│   └── index.ts
├── models/              # Sequelize models
│   ├── User.ts
│   ├── Session.ts
│   └── index.ts
├── routes/              # API routes
│   ├── authRoutes.ts
│   ├── userRoutes.ts
│   └── index.ts
├── services/            # Business logic
│   ├── authService.ts
│   ├── userService.ts
│   └── index.ts
├── types/               # TypeScript type definitions
│   ├── auth.ts
│   ├── user.ts
│   ├── session.ts
│   ├── validation.ts
│   ├── utils.ts
│   └── index.ts
├── utils/               # Helper functions
│   ├── password.ts      # Password hashing utilities
│   ├── validation.ts    # Input validation rules
│   └── index.ts
├── server.ts            # Express app entry point
├── tsconfig.json        # TypeScript configuration
├── package.json         # Dependencies and scripts
└── .env                 # Environment variables
```

## API Endpoints

### Authentication Endpoints

#### Register a New User

**POST** `/api/auth/register`

Request body:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "mobileNumber": "+1234567890",
  "email": "john@example.com",
  "password": "password123"
}
```

Response (201):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "mobileNumber": "+1234567890",
    "email": "john@example.com"
  }
}
```

#### Login

**POST** `/api/auth/login`

Request body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response (200):
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "mobileNumber": "+1234567890",
    "email": "john@example.com"
  }
}
```

#### Logout

**POST** `/api/auth/logout`

Response (200):
```json
{
  "success": true,
  "message": "Logout successful"
}
```

### User Endpoints

#### Get Current User

**GET** `/api/user/me`

Headers: Session cookie (automatically set after login)

Response (200):
```json
{
  "success": true,
  "data": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "mobileNumber": "+1234567890",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

## Database Schema

### Users Table

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT |
| first_name | VARCHAR(100) | NOT NULL |
| last_name | VARCHAR(100) | NOT NULL |
| mobile_number | VARCHAR(20) | NOT NULL, UNIQUE |
| email | VARCHAR(255) | NOT NULL, UNIQUE |
| password | VARCHAR(255) | NOT NULL |
| created_at | TIMESTAMP | DEFAULT NOW() |
| updated_at | TIMESTAMP | DEFAULT NOW() |

### Sessions Table

| Column | Type | Constraints |
|--------|------|-------------|
| sid | VARCHAR(36) | PRIMARY KEY |
| expires | DATE | NULLABLE |
| data | TEXT | NULLABLE |
| created_at | TIMESTAMP | DEFAULT NOW() |
| updated_at | TIMESTAMP | DEFAULT NOW() |

## Testing the API

You can test the API using tools like **Postman** or **cURL**.

### Example with cURL

Register a new user:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "mobileNumber": "+1234567890",
    "email": "john@example.com",
    "password": "password123"
  }'
```

Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

Get current user:
```bash
curl -X GET http://localhost:5000/api/user/me \
  -b cookies.txt
```

## Validation Rules

### Registration Validation

- **firstName**: Required, 2-100 characters
- **lastName**: Required, 2-100 characters
- **mobileNumber**: Required, valid phone number
- **email**: Required, valid email format, must be unique
- **password**: Required, minimum 6 characters

### Login Validation

- **email**: Required, valid email format
- **password**: Required

## Security Features

- Passwords are hashed using bcrypt (10 salt rounds)
- Sessions are stored in the database
- HTTP-only cookies prevent XSS attacks
- CSRF protection with sameSite cookie policy
- Password excluded from user responses
- Environment variables for sensitive data

## Troubleshooting

### Database Connection Error

Ensure MySQL is running and your database credentials in `.env` are correct:

```bash
mysql -u root -p
```

### Port Already in Use

If port 5000 is already in use, change the `PORT` variable in `.env`:

```env
PORT=5001
```

### Module Not Found Errors

Ensure all dependencies are installed:

```bash
npm install
```

### TypeScript Compilation Errors

Clear the dist folder and rebuild:

```bash
rm -rf dist
npm run build
```

## Environment Variables Guide

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment mode | development / production |
| DB_HOST | MySQL host | localhost |
| DB_PORT | MySQL port | 3306 |
| DB_NAME | Database name | express_js_auth_template |
| DB_USER | MySQL username | root |
| DB_PASSWORD | MySQL password | root |
| SESSION_SECRET | Session encryption key | your-secret-key |

## Production Deployment

Before deploying to production:

1. Update `NODE_ENV` to `production`
2. Change `SESSION_SECRET` to a strong random string
3. Update database credentials
4. Set `secure: true` in cookie configuration
5. Use HTTPS
6. Set proper CORS policies

## License

ISC

## Support

For issues or questions, please open an issue in the repository.