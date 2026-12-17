# New-Database

A RESTful blog backend built with **Node.js**, **Express**, and **MongoDB (Mongoose)**. It supports user registration and login with hashed passwords and JWT authentication, plus full CRUD operations for blog posts linked to users.

## Features

- User sign-up and login
- Password hashing with `bcrypt`
- JWT-based authentication (tokens valid for 7 days)
- Auth middleware protecting selected routes
- Full CRUD for users and blogs
- Blogs reference their author's user record (`populate`)
- Input validation with clear error responses

## Tech Stack

| Purpose | Package |
| --- | --- |
| Server framework | Express 5 |
| Database / ODM | MongoDB + Mongoose |
| Authentication | jsonwebtoken |
| Password hashing | bcrypt |
| Environment config | dotenv |
| Dev auto-reload | nodemon |

## Project Structure

```
New-Database/
├── index.js                      # App entry point, DB connection, route mounting
├── middlewares/
│   └── auth.middleware.js        # JWT verification middleware
├── model/
│   ├── user.module.js            # User schema
│   ├── blog.module.js            # Blog schema
│   └── comment.module.js         # Comment model (placeholder, not implemented yet)
├── routes/
│   ├── user.route.js             # /users endpoints
│   └── blog.route.js             # /blogs endpoints
├── package.json
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- A MongoDB database (local, or [MongoDB Atlas](https://www.mongodb.com/atlas))

### Installation

```bash
git clone https://github.com/anshu100-git/New-Database.git
cd New-Database
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
CONNECTION_STRING=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Run the Server

```bash
# Production
npm start

# Development (auto-reload with nodemon)
npm run dev
```

The API will be available at `http://localhost:3000`.

## Data Models

### User

| Field | Type | Notes |
| --- | --- | --- |
| `name` | String | |
| `email` | String | Required, unique |
| `password` | String | Required, stored as a bcrypt hash |

### Blog

| Field | Type | Notes |
| --- | --- | --- |
| `title` | String | Required |
| `content` | String | Required |
| `author` | String | Required |
| `userId` | ObjectId | References `User` |

## API Reference

### Users: `/users`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/users/create-user` | No | Register a new user |
| POST | `/users/login-user` | No | Log in and receive a JWT |
| GET | `/users/read-user` | Yes | Get all users |
| GET | `/users/read-user/:id` | Yes | Get a user by ID (only your own record) |
| PUT | `/users/update-user/:id` | No | Update a user |
| DELETE | `/users/delete-user/:id` | No | Delete a user |

**Register**

```json
POST /users/create-user
{
  "name": "Anshu",
  "email": "anshu@example.com",
  "password": "mypassword"
}
```

**Login**

```json
POST /users/login-user
{
  "email": "anshu@example.com",
  "password": "mypassword"
}
```

The response includes a `token`. For protected routes, send it in the `Authorization` header:

```
Authorization: <your_token>
```

### Blogs: `/blogs`

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/blogs/create-blog/:userId` | Create a blog for the given user |
| GET | `/blogs/read-blog` | Get all blogs (with author populated) |
| GET | `/blogs/read-blog-by-id/:id` | Get a single blog by ID |
| PUT | `/blogs/update-blog/:id` | Update a blog |
| DELETE | `/blogs/delete-blog/:id` | Delete a blog |

**Create a blog**

```json
POST /blogs/create-blog/<userId>
{
  "title": "My First Post",
  "content": "Hello, world!",
  "author": "Anshu"
}
```

## Error Handling

The API returns standard HTTP status codes with a JSON message:

| Code | Meaning |
| --- | --- |
| 200 / 201 | Success / resource created |
| 400 | Missing or invalid input |
| 401 | Unauthorized access |
| 404 | User, blog, or token not found |
| 500 | Server error |

## Roadmap

- [ ] Comments model and routes
- [ ] Protect blog routes with the auth middleware
- [ ] Restrict update/delete to the resource owner
- [ ] Add automated tests

## License

This project is licensed under the [MIT License](LICENSE).

## Author

**Anshu Kumar**: [@anshu100-git](https://github.com/anshu100-git)
