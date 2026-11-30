// Food item routes — with local image upload support via multer
const express  = require("express");
const multer   = require("multer");
const path     = require("path");
const fs       = require("fs");
const db       = require("../config/db");
const { verifyToken, verifyAdmin } = require("../middleware/auth");

const router = express.Router();

// ── Multer setup ─────────────────────────────────────────────
// Saves files to backend/uploads/ with a timestamp-based unique name
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "..", "uploads");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext  = path.extname(file.originalname).toLowerCase();
    const safe = path.basename(file.originalname, ext).replace(/[^a-z0-9]/gi, "_").toLowerCase();
    cb(null, `${safe}_${Date.now()}${ext}`);
  },
});

const ALLOWED = [".jpg", ".jpeg", ".png", ".webp", ".gif"];
const upload  = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ALLOWED.includes(ext)) return cb(null, true);
    cb(new Error("Only image files are allowed (jpg, png, webp, gif)"));
  },
});

// ── Helper: delete old image file when replaced ───────────────
function deleteOldImage(filename) {
  if (!filename) return;
  const oldPath = path.join(__dirname, "..", "uploads", path.basename(filename));
  if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
}

// GET /api/foods  (public - customer menu, available only)
router.get("/", async (req, res) => {
  const categoryId = req.query.category;
  try {
    let sql =
      "SELECT f.*, c.name AS category_name FROM food_items f " +
      "JOIN categories c ON f.category_id = c.id " +
      "WHERE f.is_available = 1";
    let values = [];
    if (categoryId) { sql += " AND f.category_id = ?"; values.push(categoryId); }
    sql += " ORDER BY f.id";
    const [rows] = await db.query(sql, values);
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/foods/all  (hotel manager sees ONLY their own kitchen items; admin sees all)
router.get("/all", verifyToken, verifyAdmin, async (req, res) => {
  try {
    let sql =
      "SELECT f.*, c.name AS category_name, r.name AS restaurant_name " +
      "FROM food_items f " +
      "LEFT JOIN categories c ON f.category_id = c.id " +
      "LEFT JOIN restaurants r ON f.restaurant_id = r.id ";
    
    const params = [];

    // If user is a hotel manager, restrict to their specific restaurant
    if (req.user.role === "hotel") {
      const userRestId = req.user.restaurant_id || 1;
      sql += "WHERE f.restaurant_id = ? ";
      params.push(userRestId);
    } else if (req.query.restaurant_id) {
      sql += "WHERE f.restaurant_id = ? ";
      params.push(req.query.restaurant_id);
    }

    sql += "ORDER BY f.id DESC";

    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/foods  (hotel manager or admin — multipart/form-data)
router.post("/", verifyToken, verifyAdmin, upload.single("image"), async (req, res) => {
  const { category_id, name, description, price, is_available, restaurant_id } = req.body;

  if (!category_id || !name || !price) {
    if (req.file) fs.unlinkSync(req.file.path);
    return res.status(400).json({ message: "Category, name and price are required" });
  }

  const image = req.file ? req.file.filename : null;
  const targetRestaurantId = req.user.role === "hotel"
    ? (req.user.restaurant_id || 1)
    : (restaurant_id || 1);

  try {
    await db.query(
      "INSERT INTO food_items (category_id, restaurant_id, name, description, price, is_available, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [category_id, targetRestaurantId, name, description || "", price, is_available === "true" || is_available === true ? 1 : 0, image]
    );
    res.json({ message: "Food item added to kitchen menu" });
  } catch (err) {
    console.log(err);
    if (req.file) fs.unlinkSync(req.file.path);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/foods/:id  (admin only — multipart/form-data)
router.put("/:id", verifyToken, verifyAdmin, upload.single("image"), async (req, res) => {
  const { category_id, name, description, price, is_available } = req.body;

  if (!category_id || !name || !price) {
    if (req.file) fs.unlinkSync(req.file.path);
    return res.status(400).json({ message: "Category, name and price are required" });
  }

  try {
    // fetch current image so we can delete it if replaced
    const [[existing]] = await db.query("SELECT image FROM food_items WHERE id = ?", [req.params.id]);

    let image = existing?.image ?? null; // keep existing by default
    if (req.file) {
      deleteOldImage(existing?.image);  // remove old file
      image = req.file.filename;
    }

    await db.query(
      "UPDATE food_items SET category_id = ?, name = ?, description = ?, price = ?, is_available = ?, image = ? WHERE id = ?",
      [category_id, name, description || "", price, is_available === "true" || is_available === true ? 1 : 0, image, req.params.id]
    );
    res.json({ message: "Food item updated" });
  } catch (err) {
    console.log(err);
    if (req.file) fs.unlinkSync(req.file.path);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/foods/:id/availability  (admin only — quick toggle)
router.put("/:id/availability", verifyToken, verifyAdmin, async (req, res) => {
  try {
    await db.query("UPDATE food_items SET is_available = NOT is_available WHERE id = ?", [req.params.id]);
    res.json({ message: "Availability changed" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/foods/:id  (admin only)
router.delete("/:id", verifyToken, verifyAdmin, async (req, res) => {
  try {
    // also delete the image file
    const [[row]] = await db.query("SELECT image FROM food_items WHERE id = ?", [req.params.id]);
    if (row?.image) deleteOldImage(row.image);
    await db.query("DELETE FROM food_items WHERE id = ?", [req.params.id]);
    res.json({ message: "Food item deleted" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
