# Bookmarks API

A minimalistic bookmarks API built with Next.js, featuring JWT authentication and JSON file-based storage.

## Features

- **User Authentication**
  - Register new users
  - Login with JWT tokens
  - Logout functionality

- **Bookmarks CRUD**
  - Create, read, update, and delete bookmarks
  - Protected endpoints with JWT authentication
  - Pagination support for large bookmark collections

- **Data Storage**
  - JSON file-based storage (no database required)
  - User isolation (each user has their own bookmarks)

- **API Documentation**
  - Home page with complete API endpoint documentation
  - Sample data preloaded for testing

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the API documentation.

### Initialize Sample Data

To load sample users and bookmarks for testing:

```bash
curl http://localhost:3000/api/init
```

This creates:
- Two test users: `user1@example.com` and `user2@example.com`
- Both with password: `password123`
- 15 sample bookmarks for user1

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `POST /api/auth/logout` - Logout (remove token on client)

### Bookmarks (Protected)

All bookmark endpoints require `Authorization: Bearer <token>` header

- `GET /api/bookmarks` - List user's bookmarks (with pagination)
- `POST /api/bookmarks` - Create a new bookmark
- `GET /api/bookmarks/:id` - Get a specific bookmark
- `PUT /api/bookmarks/:id` - Update a bookmark
- `DELETE /api/bookmarks/:id` - Delete a bookmark

## Example Usage

### Register

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"mypassword"}'
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"mypassword"}'
```

### Create Bookmark

```bash
curl -X POST http://localhost:3000/api/bookmarks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{"url":"https://example.com","description":"My bookmark"}'
```

### Get Bookmarks with Pagination

```bash
curl http://localhost:3000/api/bookmarks?page=1&pageSize=10 \
  -H "Authorization: Bearer <your_token>"
```

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── register/route.ts
│   │   │   ├── login/route.ts
│   │   │   └── logout/route.ts
│   │   ├── bookmarks/
│   │   │   ├── route.ts
│   │   │   └── [id]/route.ts
│   │   └── init/route.ts
│   └── page.tsx
├── lib/
│   ├── db.ts           # JSON file storage
│   ├── auth.ts         # Authentication utilities
│   └── seed.ts         # Sample data generation
├── data/
│   ├── users.json
│   └── bookmarks.json
└── package.json
```

## Building and Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Variables

Create a `.env.local` file:

```
JWT_SECRET=your-secret-key-change-this-in-production
```

## Notes

- Passwords are hashed using bcrypt
- JWTs expire after 24 hours
- All user data is stored in JSON files in the `data/` directory
- Pagination defaults to 10 items per page
- User emails must be unique during registration
