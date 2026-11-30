// Routes for register, login, user profile, and Main Admin user management
const express = require("express");
const bcrypt  = require("bcryptjs");
const jwt     = require("jsonwebtoken");
const db      = require("../config/db");
const { verifyToken, verifyMainAdmin } = require("../middleware/auth");
require("dotenv").config();

const router = express.Router();

const ALLOWED_ROLES = ["customer", "hotel", "rider"];

// Helper: sign a JWT with 7-day expiry
function signToken(user) {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

// POST /api/auth/register (Supports registering as Customer, Hotel Side, or Rider)
router.post("/register", async (req, res) => {
  const { name, email, phone, address, password, role } = req.body;

  // trim inputs
  const trimmed = {
    name:    (name    || "").trim(),
    email:   (email   || "").trim().toLowerCase(),
    phone:   (phone   || "").trim(),
    address: (address || "").trim(),
    password:(password|| ""),
    role:    (role    || "").trim().toLowerCase(),
  };

  if (!trimmed.name || !trimmed.email || !trimmed.phone || !trimmed.address || !trimmed.password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (trimmed.password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  // Sanitize role
  const selectedRole = ALLOWED_ROLES.includes(trimmed.role) ? trimmed.role : "customer";

  try {
    const [existing] = await db.query("SELECT id FROM users WHERE email = ?", [trimmed.email]);
    if (existing.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(trimmed.password, 10);

    await db.query(
      "INSERT INTO users (name, email, phone, address, password, role) VALUES (?, ?, ?, ?, ?, ?)",
      [trimmed.name, trimmed.email, trimmed.phone, trimmed.address, hashedPassword, selectedRole]
    );

    res.json({ message: `Registration successful as ${selectedRole.toUpperCase()}. Please login.` });
  } catch (err) {
    console.error("[register]", err);
    res.status(500).json({ message: "Server error during registration" });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const trimmedEmail = (email || "").trim().toLowerCase();

  if (!trimmedEmail || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  try {
    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [trimmedEmail]);
    if (rows.length === 0) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = signToken(user);

    res.json({
      message: "Login successful",
      token,
      user: {
        id:      user.id,
        name:    user.name,
        email:   user.email,
        phone:   user.phone,
        address: user.address,
        role:    user.role,
      },
    });
  } catch (err) {
    console.error("[login]", err);
    res.status(500).json({ message: "Server error during login" });
  }
});

// POST /api/auth/refresh  — silently renew token using existing valid token
router.post("/refresh", verifyToken, async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, email, phone, address, role FROM users WHERE id = ?",
      [req.user.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: "User not found" });
    const user = rows[0];
    const token = signToken(user);
    res.json({ token, user });
  } catch (err) {
    console.error("[refresh]", err);
    res.status(500).json({ message: "Server error during token refresh" });
  }
});

// GET /api/auth/me (Returns logged in user profile)
router.get("/me", verifyToken, async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, email, phone, address, role FROM users WHERE id = ?",
      [req.user.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: "User not found" });
    res.json(rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ── MAIN ADMIN USER MANAGEMENT ROUTES ────────────────────────

// GET /api/auth/users (Main Admin sees ALL users in the system)
router.get("/users", verifyToken, verifyMainAdmin, async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name, email, phone, address, role, created_at FROM users ORDER BY id DESC"
    );
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/auth/users/:id/role (Main Admin changes user role)
router.put("/users/:id/role", verifyToken, verifyMainAdmin, async (req, res) => {
  const { role } = req.body;
  const validRoles = ["customer", "hotel", "rider", "admin", "superadmin"];

  if (!validRoles.includes(role)) {
    return res.status(400).json({ message: "Invalid role specified" });
  }

  try {
    await db.query("UPDATE users SET role = ? WHERE id = ?", [role, req.params.id]);
    res.json({ message: `User role updated to ${role}` });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/auth/users/:id (Main Admin deletes user)
router.delete("/users/:id", verifyToken, verifyMainAdmin, async (req, res) => {
  // Prevent admin from deleting themselves
  if (parseInt(req.params.id) === req.user.id) {
    return res.status(400).json({ message: "You cannot delete your own account" });
  }

  try {
    await db.query("DELETE FROM users WHERE id = ?", [req.params.id]);
    res.json({ message: "User account deleted" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
