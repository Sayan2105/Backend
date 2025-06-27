import { transporter } from '../lib/nodemailer.config.js'
import { config } from 'dotenv'
config()

export const sendMail = async ({ to, subject, html }) => {
    try {
        const info = await transporter.sendMail({
            from: process.env.SMTP_TVS_USER,
            to,
            subject,
            html,
        });
        console.log('Message sent: %s', info.messageId);
    } catch (error) {
        console.log(error.message);
    }
}