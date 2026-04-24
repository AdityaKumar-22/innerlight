# Booking Page Setup Guide

This guide explains how to set up and run the booking page with email functionality.

## Overview

The project now includes:
- **Booking Page** (`src/pages/Booking.tsx`) - A form for users to book sessions
- **Backend Server** (`server/server.js`) - Handles email sending to care@yourinnerlight.in
- **Navbar Link** - "Book Session" button in the navigation

## Features

- **Pricing Display**: ₹2,499 per 1-hour session
- **Form Fields**:
  - Name (required, min 2 characters)
  - Age (required, valid number)
  - Reason for session (required, min 10 characters)
- **Email Notifications**: 
  - Booking details sent to: care@yourinnerlight.in
  - Confirmation message shown to user

## Setup Instructions

### 1. Configure Email Service

The backend uses **Nodemailer** with **GoDaddy Workspace Email SMTP** by default.

GoDaddy SMTP defaults:
- Host: `smtpout.secureserver.net`
- Port: `587`
- Secure: `false`

#### Create `.env` file in the server directory:

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```
SMTP_HOST=smtpout.secureserver.net
SMTP_PORT=587
SMTP_SECURE=false
EMAIL_USER=care@yourinnerlight.in
EMAIL_PASSWORD=your-workspace-email-password
EMAIL_FROM=care@yourinnerlight.in
BOOKING_RECIPIENT_EMAIL=care@yourinnerlight.in
PORT=3001
CLIENT_URL=http://localhost:5173
```

### 2. Install Dependencies

#### Frontend:
```bash
# Run in the root directory
npm install
# or
bun install
```

#### Backend:
```bash
cd server
npm install
# or
bun install
```

### 3. Start the Development Servers

#### Terminal 1 - Backend Server:
```bash
cd server
npm run dev
# or for production
npm start
```

The backend will start on `http://localhost:3001`

#### Terminal 2 - Frontend Development Server:
```bash
npm run dev
# or
bun run dev
```

The frontend will start on `http://localhost:5173`

## How It Works

1. **User visits booking page**: Navigate to `http://localhost:5173/booking`
2. **Fills the form** with Name, Age, and Reason for session
3. **Submits the form**:
   - Form data is sent to the backend API (`/api/send-booking-email`)
   - Backend validates the data
   - Email is sent to `care@yourinnerlight.in` with booking details
4. **User receives confirmation** via toast notification

## Email Configuration Options

### Alternative Email Services:

If you want to use a different email service instead of GoDaddy:

#### Using Outlook/Microsoft 365:
```javascript
// In server/server.js, update transporter:
const transporter = nodemailer.createTransport({
  host: 'smtp-mail.outlook.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});
```

#### Using SendGrid:
```javascript
const transporter = nodemailer.createTransport({
  host: 'smtp.sendgrid.net',
  port: 587,
  auth: {
    user: 'apikey',
    pass: process.env.SENDGRID_API_KEY,
  },
});
```

## Customizations

### Change notification email recipient:
Edit `server/server.js`, line with `to: 'care@yourinnerlight.in'` and update to your desired email.

### Modify form fields:
Edit `src/pages/Booking.tsx`:
- Update `bookingFormSchema` to add/remove fields
- Update the form JSX to match

### Customize email template:
Edit the `mailOptions` and `userMailOptions` in `server/server.js` to change the email HTML template.

## Troubleshooting

### "Cannot connect to API"
- Ensure backend server is running on port 3001
- Check that `vite.config.ts` has the correct proxy settings
- Browser console might show CORS errors - ensure backend CORS is configured

### "Failed to send email"
- Verify EMAIL_USER and EMAIL_PASSWORD in `.env` are correct
- Verify SMTP_HOST/SMTP_PORT/SMTP_SECURE match your provider
- For GoDaddy, start with `smtpout.secureserver.net:587` and `SMTP_SECURE=false`
- Check mailbox credentials by logging into webmail with the same account

### Form won't submit
- Check browser console for JavaScript errors
- Verify all form fields are filled correctly
- Check that backend server is running

## Production Deployment

### For Frontend (Vite):
```bash
npm run build
# Deploy the dist/ folder to your hosting service
```

### For Backend:
1. Update `CLIENT_URL` in `.env` to your production domain
2. Set up environment variables on your hosting service
3. Deploy the `server/` directory
4. Update the API proxy in `vite.config.ts` or use absolute URLs

Example for production:
```javascript
// In src/pages/Booking.tsx, update fetch URL:
const response = await fetch('https://your-backend-domain.com/api/send-booking-email', {
  // ...
});
```

## Security Notes

- Never commit `.env` file with real credentials to version control
- Use app-specific passwords for email services
- Validate and sanitize all user inputs on the backend (already done)
- Consider adding rate limiting to prevent spam
- Add CAPTCHA verification for additional security

## Support

For issues or questions, contact: care@yourinnerlight.in
