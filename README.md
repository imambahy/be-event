# Eventify — API

REST API for Eventify, an event management and booking platform. Organizers publish events with ticket tiers; customers book them, pay by uploading proof, and leave reviews.

The front end lives in [fe-event](https://github.com/imambahy/fe-event), which also has screenshots. Built as a mini project at Purwadhika (Aug – Oct 2025).

## Features

- **Auth.**
  - Register as a customer or an organizer.
  - JWT login, profile and avatar upload (Cloudinary), password change and reset by email.
- **Referrals.** Every customer gets a referral code.
  - The person who referred them earns 10,000 points, which expire after 3 months.
  - The new user gets a welcome coupon.
- **Events.** Create, update, publish and soft-delete events, each with multiple ticket types and seat counts. Public listing with search, filters and pagination, and lookup by slug.
- **Transactions.**
  - Buy tickets with points, a coupon or an event voucher.
  - Upload payment proof, then the organizer confirms or rejects it.
  - Seats and points are returned when a transaction fails.
- **Scheduled jobs** (node-cron):
  - Unpaid transactions expire after 2 hours (checked every minute).
  - Transactions left unconfirmed for 3 days are cancelled (checked hourly).
- **Organizer tools.** Vouchers per event, dashboard and transaction stats, and attendee lists.
- **Reviews.** Ratings and comments per event, with stats for organizers.
- **Email.** Notifications through Nodemailer with Handlebars templates.

## Tech stack

- **Server:** Node.js, Express 5, TypeScript
- **Database:** Prisma 6, PostgreSQL
- **Auth and validation:** JWT, bcrypt, express-validator
- **Uploads and email:** Multer, Cloudinary, Nodemailer, Handlebars
- **Jobs:** node-cron

## Run locally

Requires Node.js 20+ and PostgreSQL.

```bash
npm install
cp env.example .env   # then fill in the values below
npx prisma migrate deploy   # creates the tables
npm run dev           # http://localhost:8000
```

| Variable | Purpose |
| --- | --- |
| `PORT` | API port (default 8000) |
| `DATABASE_URL`, `DIRECT_URL` | PostgreSQL connection strings |
| `JWT_SECRET` | Secret for signing tokens (required: the server will not start without it) |
| `MAIL_USER`, `MAIL_PASSWORD` | SMTP account for emails |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Image uploads |
| `FRONTEND_URL`, `CORS_ORIGINS` | Allowed origins in production |
| `CRON_ENABLED` | Turns the scheduled jobs on or off |

In development, CORS allows `http://localhost:3000` and `http://localhost:3001`.

## API overview

| Base | Endpoints |
| --- | --- |
| `/auth` | `register`, `login`, `reset-password`, `reset-password/confirm`, `profile`, `change-password` |
| `/event` | `GET /events`, `GET /events/slug/:slug`, `GET /events/:id`; organizer: `POST /events`, `PUT /events/:id`, `DELETE /events/:id`, `PATCH /events/:id/publish`, `GET /my-events` |
| `/transaction` | `POST /events/:eventId/transactions`, `GET /transactions`, `GET /transactions/:id`, `PATCH /transactions/:id/status`, `GET /transaction-stats`, `GET /dashboard-stats`, `GET /events/:eventId/attendees` |
| `/voucher` | Create and manage event vouchers |
| `/coupon` | Coupons, stats and the user's coupons |
| `/review` | Reviews per event, per user and per organizer, plus stats |

## Project structure

```
src/
  modules/      auth, event, transaction, voucher, coupon, review, mail, cloudinary, prisma
  validators/   express-validator rules per module
  middlewares/  JWT, upload, error handling
  services/     cron jobs
  dto/          request types
prisma/
  schema.prisma
```
