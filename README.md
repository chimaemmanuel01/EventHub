# EventHub – Event Management & Ticket Booking API

EventHub is a backend REST API built with Node.js, Express, TypeScript, and MongoDB. It provides a platform where organizers can create events, administrators can approve or reject events, and attendees can book tickets and view their bookings.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Role-based access control (Admin, Organizer, Attendee)
- Event creation, updating, and deletion
- Admin event approval and rejection
- Event listing and details
- Ticket booking with availability checks
- Automatic ticket code generation
- Attendee booking history
- Organizer booking management
- Ticket verification and prevention of duplicate use
- Request validation with Zod
- Security middleware using Helmet, CORS, and Express Rate Limit

## Technologies Used

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Zod
- Helmet
- CORS
- Express Rate Limit
- Postman

## Project Structure

```text
src/
├── config/
│   └── database.ts
├── controllers/
│   ├── admin.controller.ts
│   ├── auth.controller.ts
│   ├── booking.controller.ts
│   └── event.controller.ts
├── middleware/
│   ├── auth.middleware.ts
│   └── validate.ts
├── models/
│   ├── booking.model.ts
│   ├── event.model.ts
│   └── user.model.ts
├── routes/
│   ├── admin.routes.ts
│   ├── auth.routes.ts
│   ├── booking.routes.ts
│   └── event.routes.ts
├── scripts/
│   └── promoteAdmin.ts
├── validators/
│   ├── auth.validator.ts
│   ├── booking.validator.ts
│   └── event.validator.ts
├── app.ts
└── server.ts
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/chimaemmanuel01/EventHub.git
cd EventHub
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own MongoDB connection string and a strong JWT secret.

### 4. Run the development server

```bash
npm run dev
```

The API will be available at:

`http://localhost:3000`

### 5. Build the project

```bash
npm run build
```

### 6. Start the production server

```bash
npm start
```

## User Roles and Permissions

| Role | Permissions |
|---|---|
| Admin | Approve/reject events and manage user roles |
| Organizer | Create and manage own events, view bookings, verify tickets |
| Attendee | Browse approved events, book tickets, view own bookings |

New registrations receive the attendee role by default. An administrator must promote users to organizer or admin through the appropriate administrative process.

## API Endpoints

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |

### Events

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/events` | Public |
| GET | `/api/events/:id` | Public |
| POST | `/api/events` | Organizer |
| PATCH | `/api/events/:id` | Organizer |
| DELETE | `/api/events/:id` | Organizer |

New events require administrator approval before becoming publicly available.

### Administration

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/admin/events/pending` | Admin |
| PATCH | `/api/admin/events/:id/approve` | Admin |
| PATCH | `/api/admin/events/:id/reject` | Admin |
| PATCH | `/api/admin/users/:id/role` | Admin |

### Bookings and Tickets

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/bookings` | Attendee |
| GET | `/api/bookings/my` | Attendee |
| GET | `/api/bookings/organizer` | Organizer |
| PATCH | `/api/bookings/verify` | Organizer |

## Authentication

Protected endpoints require a JWT access token.

Add the token to the Authorization header:

```text
Authorization: Bearer YOUR_TOKEN
```

## Testing

The API can be tested using Postman.

Test the main workflows:

1. Register an attendee and log in.
2. Set up an administrator account.
3. Register an organizer and have the administrator promote the account.
4. Log in as the organizer and create an event.
5. Log in as the administrator and approve the event.
6. Log in as an attendee and book tickets.
7. View attendee and organizer booking records.
8. Verify a ticket using its ticket code.
9. Attempt to verify the same ticket again and confirm that duplicate use is rejected.

## Security

EventHub uses:

- bcryptjs for password hashing.
- JWT for authentication.
- Role-based middleware for access control.
- Zod for request validation.
- Helmet for HTTP security headers.
- CORS for cross-origin request handling.
- Express Rate Limit to limit repeated requests.

## Notes

- Booking currently simulates ticket purchase; no external payment gateway is integrated.
- Ticket verification marks a ticket as used to prevent subsequent successful verification.
- MongoDB Atlas is used for database storage.

## Problem Statement & Solution

## Problem Statement
Managing events and ticket bookings can be challenging due to poor event organization, unauthorized event listings, ticket overbooking, duplicate ticket usage, and difficulties tracking attendee bookings.

## Solution
EventHub provides a backend REST API that helps address these challenges by allowing organizers to create and manage events, administrators to review and approve events, and attendees to browse approved events and book tickets.

The system also implements JWT authentication, role-based access control, input validation, ticket availability checks, unique ticket codes, and ticket verification to make event management and ticket booking more organized and secure.

## Author

**Chima Emmanuel Emenike**

GitHub: https://github.com/chimaemmanuel01