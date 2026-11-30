const express = require("express");
const db = require("../config/db");
const { verifyToken, verifyAdmin } = require("../middleware/auth");

const router = express.Router();

// GET /api/restaurants (Get all hotels/restaurants in Kathmandu)
router.get("/", async (req, res) => {
  try {
    const { search, cuisine, vegOnly, sortBy } = req.query;

    let sql = "SELECT * FROM restaurants WHERE 1=1";
    const params = [];

    if (search) {
      sql += " AND (name LIKE ? OR cuisines LIKE ? OR address LIKE ?)";
      const q = `%${search}%`;
      params.push(q, q, q);
    }

    if (cuisine && cuisine !== "all") {
      sql += " AND cuisines LIKE ?";
      params.push(`%${cuisine}%`);
    }

    if (vegOnly === "true") {
      sql += " AND is_veg_only = 1";
    }

    if (sortBy === "rating") {
      sql += " ORDER BY rating DESC";
    } else if (sortBy === "deliveryTime") {
      sql += " ORDER BY delivery_time ASC";
    } else if (sortBy === "costLowHigh") {
      sql += " ORDER BY price_for_two ASC";
    } else if (sortBy === "costHighLow") {
      sql += " ORDER BY price_for_two DESC";
    } else {
      sql += " ORDER BY rating DESC";
    }

    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/restaurants/:id (Get single hotel with food items)
router.get("/:id", async (req, res) => {
  try {
    const [restRows] = await db.query("SELECT * FROM restaurants WHERE id = ?", [req.params.id]);
    if (restRows.length === 0) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    const restaurant = restRows[0];

    // Fetch food items belonging to this restaurant
    const [foodRows] = await db.query(
      `SELECT f.*, c.name AS category_name
       FROM food_items f
       LEFT JOIN categories c ON f.category_id = c.id
       WHERE f.restaurant_id = ?
       ORDER BY c.name, f.name`,
      [req.params.id]
    );

    res.json({
      ...restaurant,
      foods: foodRows,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/restaurants/:id/reviews (Get customer feedback & reviews for hotel)
router.get("/:id/reviews", async (req, res) => {
  try {
    const [reviews] = await db.query(
      "SELECT * FROM reviews WHERE restaurant_id = ? ORDER BY id DESC",
      [req.params.id]
    );
    res.json(reviews);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/restaurants (Admin add hotel)
router.post("/", verifyToken, verifyAdmin, async (req, res) => {
  const { name, cuisines, rating, delivery_time, price_for_two, address, offer_text, is_veg_only } = req.body;

  if (!name || !cuisines || !address) {
    return res.status(400).json({ message: "Name, cuisines and address are required" });
  }

  try {
    await db.query(
      `INSERT INTO restaurants (name, cuisines, rating, delivery_time, price_for_two, address, offer_text, is_veg_only)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        cuisines,
        rating || 4.5,
        delivery_time || '20-25 min',
        price_for_two || 400,
        address,
        offer_text || '',
        is_veg_only ? 1 : 0
      ]
    );

    res.json({ message: "Hotel / Restaurant created successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/restaurants/:id (Hotel Manager or Admin updates hotel profile)
router.put("/:id", verifyToken, verifyAdmin, async (req, res) => {
  const { name, cuisines, delivery_time, price_for_two, address, offer_text, is_veg_only } = req.body;

  if (!name || !cuisines || !address) {
    return res.status(400).json({ message: "Name, cuisines and address are required" });
  }

  try {
    await db.query(
      `UPDATE restaurants 
       SET name = ?, cuisines = ?, delivery_time = ?, price_for_two = ?, address = ?, offer_text = ?, is_veg_only = ?
       WHERE id = ?`,
      [
        name,
        cuisines,
        delivery_time || '20-25 min',
        price_for_two || 400,
        address,
        offer_text || '',
        is_veg_only ? 1 : 0,
        req.params.id
      ]
    );

    res.json({ message: "Hotel profile updated successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
