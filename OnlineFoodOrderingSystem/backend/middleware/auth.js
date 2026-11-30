// JWT authentication middleware with multi-role checks (customer, hotel, rider, main admin)
const jwt = require("jsonwebtoken");
require("dotenv").config();

function verifyToken(req, res, next) {
  const header = req.headers["authorization"];
  if (!header) {
    return res.status(401).json({ message: "No token provided" });
  }
  const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, name, role }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

// Allows Hotel Managers, Admin, and SuperAdmin
function verifyAdmin(req, res, next) {
  if (!["admin", "superadmin", "hotel"].includes(req.user.role)) {
    return res.status(403).json({ message: "Hotel Admin or Main Admin access required" });
  }
  next();
}

// Allows Main Backend Admin / SuperAdmin
function verifyMainAdmin(req, res, next) {
  if (!["admin", "superadmin"].includes(req.user.role)) {
    return res.status(403).json({ message: "Main Admin access required" });
  }
  next();
}

// Allows Delivery Riders, Admin, and SuperAdmin
function verifyRider(req, res, next) {
  if (!["rider", "admin", "superadmin"].includes(req.user.role)) {
    return res.status(403).json({ message: "Rider access required" });
  }
  next();
}

module.exports = { verifyToken, verifyAdmin, verifyMainAdmin, verifyRider };
