import nodemailer from "nodemailer";
import { config } from "dotenv";
config();

// Create a transporter for SMTP
export const transporter = nodemailer.createTransport({
    host: process.env.SMTP_TVS_HOST,
    port: Number(process.env.SMTP_TVS_PORT),
    secure: false,
    auth: {
        user: process.env.SMTP_TVS_USER,
        pass: process.env.SMTP_TVS_PASS,
    },
    tls: {
        rejectUnauthorized: false
    }
});
