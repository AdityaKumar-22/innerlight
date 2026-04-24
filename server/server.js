import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const BOOKING_RECIPIENT_EMAIL = process.env.BOOKING_RECIPIENT_EMAIL || 'care@yourinnerlight.in';
const SMTP_HOST = process.env.SMTP_HOST || 'smtpout.secureserver.net';
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_SECURE = String(process.env.SMTP_SECURE || 'false').toLowerCase() === 'true';
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;
const EMAIL_FROM = process.env.EMAIL_FROM || EMAIL_USER;
const allowedOrigins = (process.env.CLIENT_URLS || process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

// Middleware
app.use(cors({
  origin(origin, callback) {
    if (!origin) {
      callback(null, true);
      return;
    }

    const isNetlifyPreview = /^https:\/\/[a-z0-9-]+\.netlify\.app$/i.test(origin);

    if (allowedOrigins.includes(origin) || isNetlifyPreview) {
      callback(null, true);
      return;
    }

    callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));
app.use(express.json());

if (!EMAIL_USER || !EMAIL_PASSWORD) {
  console.error('Missing EMAIL_USER or EMAIL_PASSWORD in server/.env');
  process.exit(1);
}

// Email transporter configuration
// Default values target GoDaddy workspace email SMTP.
const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_SECURE,
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASSWORD,
  },
});

// Verify transporter connection
transporter.verify((error, success) => {
  if (error) {
    console.error('Email transporter error:', error);
  } else {
    console.log('Email transporter ready');
  }
});

// API endpoint for booking form submission
app.post('/api/send-booking-email', async (req, res) => {
  try {
    const {
      sessionType,
      name,
      age,
      dob,
      gender,
      maritalStatus,
      phone,
      email,
      occupation,
      location,
      preferredSessionDateTime,
      reasonForSession,
    } = req.body;

    const sessionDetails = {
      psychotherapy: { label: 'Psychotherapy', price: '2499' },
      'vaastu-astrology': { label: 'Vaastu and Astrology', price: '3999' },
      combo: { label: 'Combo Session', price: '5599' },
    };

    // Validate input
    if (
      !sessionType ||
      !name ||
      !age ||
      !dob ||
      !gender ||
      !maritalStatus ||
      !phone ||
      !email ||
      !occupation ||
      !location ||
      !preferredSessionDateTime ||
      !reasonForSession
    ) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (!sessionDetails[sessionType]) {
      return res.status(400).json({ message: 'Invalid session type selected' });
    }

    const selectedSession = sessionDetails[sessionType];

    const careTeamMailOptions = {
      from: EMAIL_FROM,
      to: BOOKING_RECIPIENT_EMAIL,
      subject: `New Booking Request - ${selectedSession.label} - ${name}`,
      replyTo: email,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Booking Request</h2>
          <p style="font-size: 16px; color: #555;">
            You have received a new booking request for a healing session.
          </p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Session Type:</strong> ${selectedSession.label}</p>
            <p><strong>Session Price:</strong> ₹${selectedSession.price}</p>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Age:</strong> ${age}</p>
            <p><strong>Date of Birth:</strong> ${dob}</p>
            <p><strong>Gender:</strong> ${gender}</p>
            <p><strong>Marital Status:</strong> ${maritalStatus}</p>
            <p><strong>Phone Number:</strong> ${phone}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Occupation:</strong> ${occupation}</p>
            <p><strong>Location:</strong> ${location}</p>
            <p><strong>Preferred Session Date & Time:</strong> ${preferredSessionDateTime}</p>
            <p><strong>Reason for Session:</strong></p>
            <p style="white-space: pre-wrap; color: #666;">${reasonForSession}</p>
          </div>

          <p style="color: #888; font-size: 12px; margin-top: 20px;">
            Please contact the client to confirm the booking and arrange the session details.
          </p>
        </div>
      `,
    };

    const userConfirmationMailOptions = {
      from: EMAIL_FROM,
      to: email,
      subject: `Booking request received - ${selectedSession.label}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Booking Request Received</h2>
          <p style="font-size: 16px; color: #555;">
            Thank you, ${name}. We have received your request for a ${selectedSession.label} session.
          </p>

          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Session Type:</strong> ${selectedSession.label}</p>
            <p><strong>Session Price:</strong> ₹${selectedSession.price}</p>
            <p><strong>Preferred Session Date & Time:</strong> ${preferredSessionDateTime}</p>
          </div>

          <p style="color: #666; line-height: 1.6;">
            We will review your request and contact you shortly to confirm the booking.
          </p>
        </div>
      `,
    };

    // Send emails
    await transporter.sendMail(careTeamMailOptions);
    await transporter.sendMail(userConfirmationMailOptions);

    res.status(200).json({ 
      message: 'Booking request sent successfully. We will contact you soon!' 
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ 
      message: 'Failed to send booking request. Please try again or contact us directly.' 
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`SMTP host: ${SMTP_HOST}:${SMTP_PORT} (secure=${SMTP_SECURE})`);
  console.log(`Booking recipient: ${BOOKING_RECIPIENT_EMAIL}`);
  console.log(`Allowed origins: ${allowedOrigins.join(', ')}`);
});
