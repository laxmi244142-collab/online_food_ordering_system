const express = require("express");
const db = require("../config/db");
const { verifyToken, verifyAdmin } = require("../middleware/auth");

const router = express.Router();

// GET /api/categories (public)
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM categories ORDER BY id");
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/categories (admin or hotel manager)
router.post("/", verifyToken, verifyAdmin, async (req, res) => {
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Category name is required" });
  }

  const restaurant_id = req.user.role === "hotel" ? (req.user.restaurant_id || 1) : (req.body.restaurant_id || null);

  try {
    await db.query("INSERT INTO categories (name, description, restaurant_id) VALUES (?, ?, ?)", [
      name,
      description || "",
      restaurant_id,
    ]);
    res.json({ message: "Category added successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/categories/:id (admin or hotel manager)
router.put("/:id", verifyToken, verifyAdmin, async (req, res) => {
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Category name is required" });
  }

  try {
    await db.query(
      "UPDATE categories SET name = ?, description = ? WHERE id = ?",
      [name, description || "", req.params.id]
    );
    res.json({ message: "Category updated successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/categories/:id (admin or hotel manager)
router.delete("/:id", verifyToken, verifyAdmin, async (req, res) => {
  try {
    await db.query("DELETE FROM categories WHERE id = ?", [req.params.id]);
    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
