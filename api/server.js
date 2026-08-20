import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const MESSAGES_FILE = path.join(__dirname, 'data', 'messages.json');

// Middleware
app.use(cors());
app.use(express.json());

// Ensure data folder and messages.json exists
const ensureDataStore = () => {
  const dataDir = path.join(__dirname, 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(MESSAGES_FILE)) {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
};
ensureDataStore();

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Kidus Terefe Portfolio Backend',
  });
});

// Get Messages (Admin/Inspection)
app.get('/api/contact/messages', (req, res) => {
  try {
    ensureDataStore();
    const data = fs.readFileSync(MESSAGES_FILE, 'utf-8');
    const messages = JSON.parse(data || '[]');
    res.json({ success: true, count: messages.length, messages });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to retrieve messages.' });
  }
});

// Contact Form Handler
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide all required fields: name, email, subject, message.',
    });
  }

  // Email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    });
  }

  const newMessage = {
    id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
    ip: req.ip || req.headers['x-forwarded-for'] || 'unknown',
  };

  // 1. Save to JSON store
  try {
    ensureDataStore();
    const currentData = fs.readFileSync(MESSAGES_FILE, 'utf-8');
    const messages = JSON.parse(currentData || '[]');
    messages.unshift(newMessage);
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf-8');
    console.log(`[Contact API] Stored new message from: ${name} <${email}>`);
  } catch (err) {
    console.error('[Contact API Error] Failed to write message to store:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error saving message.',
    });
  }

  // 2. Optional: Send Email Notification if SMTP is configured
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        service: process.env.EMAIL_SERVICE || 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: `"${name}" <${process.env.EMAIL_USER}>`,
        to: process.env.NOTIFICATION_EMAIL || 'kidusterefee@gmail.com',
        replyTo: email,
        subject: `[Portfolio Contact] ${subject} (From: ${name})`,
        text: `You have received a new contact message from your portfolio website:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nDate: ${newMessage.createdAt}\n\nMessage:\n${message}`,
      });
      console.log(`[Contact API] Email notification sent to: ${process.env.NOTIFICATION_EMAIL || 'kidusterefee@gmail.com'}`);
    } catch (mailErr) {
      console.warn('[Contact API] Nodemailer email notification skipped/failed:', mailErr.message);
      // We don't fail the client request since message is already safely stored in data store
    }
  }

  res.status(200).json({
    success: true,
    message: 'Thank you! Your message has been sent successfully.',
    messageId: newMessage.id,
  });
});

// Serve frontend build static files in production if dist exists
const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

// app.listen(PORT, () => {
//   console.log(`🚀 Portfolio API server running on http://localhost:${PORT}`);
//   console.log(`📡 Health endpoint: http://localhost:${PORT}/api/health`);
//   console.log(`📬 Messages endpoint: http://localhost:${PORT}/api/contact/messages`);
// });
module.exports = app;
