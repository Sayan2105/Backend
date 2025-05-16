import jwt from 'jsonwebtoken'
import dotenv from 'dotenv';

dotenv.config()

export const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization || req.headers.Authorization;
   
        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const token = authHeader.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: "No token, Authorization denied" });
        }
    
        const decoded = jwt.verify(token.trim(''), process.env.JWT_SECRET);

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({ message: error.message });
    }
};