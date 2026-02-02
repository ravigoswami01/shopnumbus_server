import jwt from 'jsonwebtoken';

const adminAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: "Not authorized. Please provide a valid Bearer token." });
    }

     const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const expectedEmail = process.env.ADMIN_EMAIL;
    const expectedPassword = process.env.ADMIN_PASSWORD;

    if (
      decoded.email !== expectedEmail ||
      decoded.password !== expectedPassword
    ) {
      return res.status(403).json({ success: false, message: "Invalid credentials. Access denied." });
    }

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ success: false, message: "Invalid or expired token." });
  }
};

export default adminAuth;