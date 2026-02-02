import jwt from 'jsonwebtoken';

const authUser = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ success: false, message: "Unauthorized user" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const { id } = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userId = id; 
        next();
    } catch (err) {
        res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
};

export default authUser;