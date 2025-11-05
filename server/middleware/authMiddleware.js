import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  try {
    // ✅ Get the Authorization header
    const authHeader = req.header("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Access denied. No token provided." });
    }

    // ✅ Extract token (after "Bearer ")
    const token = authHeader.split(" ")[1];

    // ✅ Verify token using secret (from .env or fallback)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey123");

    // ✅ Attach decoded user info (e.g., user id) to request
    req.user = decoded;

    // ✅ Continue to next middleware or route
    next();
  } catch (error) {
    console.error("❌ JWT Verification Failed:", error.message);
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

export default authMiddleware;
