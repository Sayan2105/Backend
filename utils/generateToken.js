import jwt from 'jsonwebtoken';
import { config } from 'dotenv';
config()

export const generateToken = (payload, res) => {
    try {
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '24h' });
        res.cookie(
            'token',
            token,
            {
                path: '/',
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 7 * 24 * 60 * 60 * 1000
            }
        );

    } catch (error) {
        console.log('Error in generating token', error.message)
    }
}
