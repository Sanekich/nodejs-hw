# Notes API

Express REST API for private notes using MongoDB, Mongoose, sessions, cookies, and authentication. The project implements the `04-auth` homework requirements.

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and set the MongoDB connection string:

   ```env
   PORT=3000
   MONGO_URL=mongodb+srv://<user>:<password>@<cluster>/<database>?retryWrites=true&w=majority
   ```

3. Start the server:

   ```bash
   npm start
   ```

The server connects to MongoDB before listening for requests.

## API endpoints

- `POST /auth/register` — register a user
- `POST /auth/login` — log in and create a session
- `POST /auth/refresh` — refresh the session
- `POST /auth/logout` — log out and clear session cookies
- `POST /auth/request-reset-email` — send a password reset email
- `POST /auth/reset-password` — set a new password using a JWT
- `PATCH /users/me/avatar` — upload an authenticated user's avatar as `avatar`
- `GET /notes` — return the authenticated user's notes
- `GET /notes/:noteId` — return one note owned by the authenticated user
- `POST /notes` — create a note for the authenticated user
- `PATCH /notes/:noteId` — update an owned note
- `DELETE /notes/:noteId` — delete an owned note

Password reset email delivery requires the SMTP variables in `.env.example`. Avatar uploads require Cloudinary credentials from the same file.

A missing route returns `{ "message": "Route not found" }`. A missing note returns a 404 with `{ "message": "Note not found" }`.

## Render deployment

Create a Web Service on Render connected to the `04-auth` branch. Use:

- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `PORT` and `MONGO_URL`

The MongoDB Atlas Network Access list must allow the Render service to connect, commonly by adding `0.0.0.0/0`.

`notes.json` contains sample documents that can be imported into the `notes` collection in MongoDB Atlas or MongoDB Compass.
