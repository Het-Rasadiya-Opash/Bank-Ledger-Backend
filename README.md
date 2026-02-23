# Bank Project Backend

A secure banking system backend API built with Node.js, Express, and MongoDB featuring double-entry bookkeeping with immutable ledger records.

## Features

- **User Authentication**: JWT-based registration, login, and logout with token blacklisting
- **Account Management**: Create and manage bank accounts with status tracking
- **Transaction Processing**: Secure fund transfers with idempotency support
- **Double-Entry Ledger**: Immutable DEBIT/CREDIT ledger entries for audit trails
- **Email Notifications**: Automated registration emails via Nodemailer

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express 5.x
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcrypt for password hashing
- **Email**: Nodemailer

## Project Structure

```
src/
├── config/          # Database configuration
├── controllers/     # Request handlers
├── middlewares/     # Authentication middleware
├── models/          # Mongoose schemas
├── routes/          # API route definitions
└── services/        # Email service
```

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file:

```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_HOST=smtp_host
EMAIL_PORT=smtp_port
EMAIL_USER=your_email
EMAIL_PASS=your_password
```

## Usage

Development:
```bash
npm run dev
```

Production:
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Accounts
- `POST /api/accounts` - Create account
- `GET /api/accounts` - Get user accounts

### Transactions
- `POST /api/transactions` - Create transaction

## Key Features

### Immutable Ledger
Ledger records cannot be modified or deleted, ensuring data integrity and audit compliance.

### Idempotency
Transaction requests use idempotency keys to prevent duplicate processing.

### Transaction Flow
1. Validate request
2. Check idempotency key
3. Verify account status
4. Validate balance
5. Create PENDING transaction
6. Create DEBIT ledger entry
7. Create CREDIT ledger entry
8. Mark transaction COMPLETED
9. Commit MongoDB session
10. Send email notification

