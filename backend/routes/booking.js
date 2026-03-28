import express from "express";
import nodemailer from "nodemailer";
import { z } from "zod";

const router = express.Router();

const bookingSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(20),
  service: z.string().trim().min(1).max(100),
  date: z.string().trim().min(1).max(50),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT ?? 587),
  secure: process.env.SMTP_SECURE === "true",
  auth:
    process.env.SMTP_USER && process.env.SMTP_PASS
      ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        }
      : undefined,
});

router.post("/", async (req, res) => {
  const parsedBody = bookingSchema.safeParse(req.body);

  if (!parsedBody.success) {
    return res.status(400).json({
      message: "Invalid booking request.",
      errors: parsedBody.error.flatten().fieldErrors,
    });
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.RECEIVER_EMAIL) {
    return res.status(500).json({
      message: "Email service is not configured on the server.",
    });
  }

  const { name, email, phone, service, date, message } = parsedBody.data;

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.RECEIVER_EMAIL,
      subject: "New Booking Request",
      html: `
        <h2>New Customer Booking</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Service:</b> ${service}</p>
        <p><b>Date:</b> ${date}</p>
        <p><b>Message:</b> ${message || "No additional notes provided."}</p>
      `,
    });

    await transporter.sendMail({
      from: `"Maaliwalas Cleaning Solutions" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Booking Received",
      html: `
        <h2>Hello ${name},</h2>
        <p>Thank you for booking with us!</p>
        <p>We received your request and will contact you soon.</p>
        <hr />
        <p><b>Service:</b> ${service}</p>
        <p><b>Date:</b> ${date}</p>
        <br />
        <p>Phone: +63 917 123 4567</p>
        <p>Location: Marikina</p>
        <p>Maaliwalas Cleaning Solutions</p>
      `,
    });

    return res.status(200).json({ message: "Booking request sent successfully." });
  } catch (error) {
    console.error("Booking email error:", error);
    return res.status(500).json({ message: "Failed to send booking emails." });
  }
});

export default router;
