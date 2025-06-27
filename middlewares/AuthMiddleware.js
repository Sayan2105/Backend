import jwt from 'jsonwebtoken'
import dotenv from 'dotenv';

dotenv.config()

export const verifyToken = (req, res, next) => {
    try {

        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({ message: "No token, Authorization denied" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded) {
            return res.status(401).json({ message: "Token is not valid" });
        }

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({ message: error.message });
    }
};