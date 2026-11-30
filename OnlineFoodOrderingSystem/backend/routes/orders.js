// Order routes
const express = require("express");
const db = require("../config/db");
const { verifyToken, verifyAdmin } = require("../middleware/auth");

const router = express.Router();

// all order routes need login
router.use(verifyToken);

// Swiggy/Zomato full lifecycle status list
const STATUS_LIST = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Ready for Pickup",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

// ----------------------------------------------------------
// POST /api/orders  -> place order (Cash on Delivery)
// takes whatever is in the cart and converts it into an order
// ----------------------------------------------------------
router.post("/", async (req, res) => {
  const { address, phone, payment_method } = req.body;
  const payMethod = payment_method || "Cash on Delivery";

  if (!address || !phone) {
    return res.status(400).json({ message: "Address and phone are required" });
  }

  try {
    // 1. get the cart items
    const [cartItems] = await db.query(
      "SELECT c.quantity, f.id AS food_id, f.name, f.price " +
        "FROM cart c JOIN food_items f ON c.food_id = f.id " +
        "WHERE c.user_id = ?",
      [req.user.id]
    );

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    // 2. calculate total amount
    let total = 0;
    cartItems.forEach((item) => {
      total = total + Number(item.price) * item.quantity;
    });

    // 3. insert into orders table
    const [orderResult] = await db.query(
      "INSERT INTO orders (user_id, total_amount, address, phone, payment_method, status) " +
        "VALUES (?, ?, ?, ?, ?, 'Pending')",
      [req.user.id, total, address, phone, payMethod]
    );

    const orderId = orderResult.insertId;

    // 4. insert each cart item into order_items
    for (const item of cartItems) {
      await db.query(
        "INSERT INTO order_items (order_id, food_id, food_name, price, quantity) VALUES (?, ?, ?, ?, ?)",
        [orderId, item.food_id, item.name, item.price, item.quantity]
      );
    }

    // 5. empty the cart
    await db.query("DELETE FROM cart WHERE user_id = ?", [req.user.id]);

    res.json({ message: "Order placed successfully", orderId: orderId });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ----------------------------------------------------------
// GET /api/orders/my  -> order history of logged in user
// ----------------------------------------------------------
router.get("/my", async (req, res) => {
  try {
    const [orders] = await db.query(
      "SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC",
      [req.user.id]
    );

    // attach the items of each order
    for (const order of orders) {
      const [items] = await db.query(
        "SELECT * FROM order_items WHERE order_id = ?",
        [order.id]
      );
      order.items = items;
    }

    res.json(orders);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ----------------------------------------------------------
// GET /api/orders/all  -> returns orders with Customer, Restaurant, and Rider details
// ----------------------------------------------------------
router.get("/all", async (req, res) => {
  if (!["admin", "superadmin", "hotel", "rider"].includes(req.user.role)) {
    return res.status(403).json({ message: "Access denied" });
  }

  try {
    let sql =
      "SELECT o.*, " +
      "u.name AS customer_name, u.email AS customer_email, u.phone AS customer_phone_acc, " +
      "r.name AS restaurant_name, r.address AS restaurant_address, r.cuisines AS restaurant_cuisines, " +
      "rd.name AS rider_name, rd.phone AS rider_phone, rd.email AS rider_email " +
      "FROM orders o " +
      "LEFT JOIN users u ON o.user_id = u.id " +
      "LEFT JOIN restaurants r ON o.restaurant_id = r.id " +
      "LEFT JOIN users rd ON o.rider_id = rd.id ";

    const params = [];

    // Filter by role scope
    if (req.user.role === "hotel") {
      sql += "WHERE (o.restaurant_id = ? OR o.id IN (SELECT DISTINCT order_id FROM order_items oi JOIN food_items fi ON oi.food_id = fi.id WHERE fi.restaurant_id = ?)) ";
      const restId = req.user.restaurant_id || 1;
      params.push(restId, restId);
    } else if (req.user.role === "rider") {
      sql += "WHERE (o.rider_id = ? OR o.status IN ('Confirmed', 'Out for Delivery')) ";
      params.push(req.user.id);
    }

    sql += "ORDER BY o.id DESC";

    const [orders] = await db.query(sql, params);

    for (const order of orders) {
      const [items] = await db.query(
        "SELECT * FROM order_items WHERE order_id = ?",
        [order.id]
      );
      order.items = items;
    }

    res.json(orders);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ----------------------------------------------------------
// PUT /api/orders/:id/assign-rider  -> assign/reassign rider to order
// ----------------------------------------------------------
router.put("/:id/assign-rider", async (req, res) => {
  if (!["admin", "superadmin", "hotel"].includes(req.user.role)) {
    return res.status(403).json({ message: "Access denied" });
  }

  const { rider_id } = req.body;

  try {
    await db.query("UPDATE orders SET rider_id = ? WHERE id = ?", [
      rider_id,
      req.params.id,
    ]);
    res.json({ message: "Rider assigned to order successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ----------------------------------------------------------
// PUT /api/orders/:id/report-problem  -> kitchen or rider reports issue
// ----------------------------------------------------------
router.put("/:id/report-problem", async (req, res) => {
  const { problem } = req.body;
  if (!problem) {
    return res.status(400).json({ message: "Problem description is required" });
  }

  try {
    await db.query("UPDATE orders SET problem_reported = ? WHERE id = ?", [
      problem,
      req.params.id,
    ]);
    res.json({ message: "Problem report logged for support" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ----------------------------------------------------------
// PUT /api/orders/:id/status  -> update order status
// ----------------------------------------------------------
router.put("/:id/status", async (req, res) => {
  if (!["admin", "superadmin", "hotel", "rider"].includes(req.user.role)) {
    return res.status(403).json({ message: "Access denied" });
  }

  const { status } = req.body;

  if (!STATUS_LIST.includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  try {
    await db.query("UPDATE orders SET status = ? WHERE id = ?", [
      status,
      req.params.id,
    ]);
    res.json({ message: `Order status updated to ${status}` });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ----------------------------------------------------------
// GET /api/orders/:id  -> single order details
// customer can see only his own order, admin can see any
// ----------------------------------------------------------
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM orders WHERE id = ?", [
      req.params.id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    const order = rows[0];

    if (req.user.role !== "admin" && order.user_id !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const [items] = await db.query(
      "SELECT * FROM order_items WHERE order_id = ?",
      [order.id]
    );
    order.items = items;

    res.json(order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
