import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// 📩 EMAIL TO BUSINESS OWNER
export const sendOwnerEmail = async (data) => {
  const { name, email, phone, message } = data;

  await transporter.sendMail({
    from: `"Website Booking" <${process.env.SMTP_USER}>`,
    to: process.env.RECEIVER_EMAIL,
    subject: "📢 New Booking Request",
    html: `
      <h2>New Customer Inquiry</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Message:</strong> ${message}</p>
    `,
  });
};

// 📩 AUTO REPLY TO CUSTOMER
export const sendClientEmail = async (data) => {
  const { name, email } = data;

  await transporter.sendMail({
    from: `"Maaliwalas Cleaning Solutions" <${process.env.SMTP_USER}>`,
    to: email,
    subject: "✨ Booking Received - Maaliwalas Cleaning Solutions",
    html: `
      <h2>Hello ${name},</h2>

      <p>Thank you for contacting <strong>Maaliwalas Cleaning Solutions</strong>!</p>

      <p>We have received your request and our team will reach out to you shortly to discuss details and finalize your booking.</p>

      <hr />

      <h3>What happens next?</h3>
      <ul>
        <li>✔ Our team will review your request</li>
        <li>✔ We will contact you for confirmation</li>
        <li>✔ We’ll finalize pricing and schedule</li>
      </ul>

      <p>If you have urgent concerns, feel free to contact us directly.</p>

      <p>📞 Phone: +63 917 123 4567</p>
      <p>📍 Location: Marikina</p>

      <br />

      <p>Thank you for choosing us! 💙</p>

      <p><strong>Maaliwalas Cleaning Solutions</strong></p>
    `,
  });
};