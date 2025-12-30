
# Database Task - Backend

## Objective
Create a REST API using Express.js and Mongoose to perform CRUD operations on MongoDB.

## Editable Areas
1. **MongoDB Connection**
   - File: `server.js`
   - Update `MONGO_URI` with your MongoDB Atlas or local MongoDB URL.

2. **Server Port**
   - File: `server.js`
   - Change `PORT` if required.

## API Endpoints
- GET `/getPosts` → Fetch all posts
- POST `/addPosts` → Add a new post
- DELETE `/delPosts` → Delete a post by ID (send ID in body)
- PATCH `/post/:id` → Update a post by ID

## How to Run
```bash
npm install
npm run dev
```

## Submission Notes
- Take screenshots of each endpoint using Postman
- Show MongoDB collection before & after operations
- Push this project to GitHub
