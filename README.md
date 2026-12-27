
# Emstar Blog API

A RESTful Blog API built with Node.js, Express.js, and MongoDB. It provides user authentication, article management, and search functionality.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Create, read, update, and delete articles (CRUD)
- Article search functionality
- Joi request validation
- Article ownership protection
- Centralized error handling
- MongoDB database integration
- Environment variable validation
- MVC architecture with service and utility layers

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- JSON Web Token (JWT)
- bcrypt
- Joi
- dotenv
- CORS

## Project Structure

```text
src/
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── services/
├── utils/
├── validation/
└── index.js

app.js
.env
.env.example
.gitignore
package.json
README.md
```

## Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate into the project folder:

```bash
cd Week12
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory.

5. Add the following environment variables:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

6. Start the development server:

```bash
npm run dev
```

For production:

```bash
npm start
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/signup | Register a user |
| POST | /api/auth/login | Login a user |

### Articles

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/articles | Create an article |
| GET | /api/articles | Get all articles |
| GET | /api/articles/:id | Get one article |
| GET | /api/articles/search?q=keyword | Search articles |
| PUT | /api/articles/:id | Update an article |
| DELETE | /api/articles/:id | Delete an article |

**Authentication:** All article endpoints require a valid JWT token.

Add this header to your authenticated requests:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Error Handling

The API uses centralized error handling and returns appropriate HTTP status codes, including:

- 400 - Bad Request
- 401 - Unauthorized
- 403 - Forbidden
- 404 - Not Found
- 409 - Conflict
- 500 - Internal Server Error

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Server port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign JWT tokens |

## Author

**Emstar**

Backend Developer

## License

This project is licensed under the ISC License.
