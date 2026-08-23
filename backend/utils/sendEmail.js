import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // use SSL
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false
  }
});

export const sendEmail = async ({ name, email, subject, message }) => {
  const mailOptions = {
    from: `"${name}" <${process.env.MAIL_USER}>`, // Sender address (needs to be your authenticated email for Gmail SMTP, but with the user's name)
    to: process.env.CONTACT_RECEIVER || process.env.MAIL_USER,
    replyTo: email,
    subject: `Portfolio Contact: ${subject}`,
    text: `
      You have a new contact form submission.

      Name: ${name}
      Email: ${email}
      Subject: ${subject}
      Date: ${new Date().toLocaleString()}

      Message:
      ${message}
    `,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
        <h2 style="color: #0f172a;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
        <hr style="border: none; border-top: 1px solid #cbd5e1; margin: 20px 0;" />
        <h3>Message:</h3>
        <p style="white-space: pre-wrap; background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0;">${message}</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};
