
const express = require("express");
const mysql = require("mysql2/promise");
const helmet = require("helmet");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(express.json({ limit: "100kb" }));

// MySQL Database Configuration
const dbConfig = {
  host: process.env.DB_HOST || "database",
  user: process.env.DB_USER || "shopsphere",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "shopsphere",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  // Fix MySQL 8 caching_sha2_password authentication
  allowPublicKeyRetrieval: true
};

let pool;

// Connect to MySQL
async function connectDB() {
  pool = mysql.createPool(dbConfig);
  await pool.query("SELECT 1");
  console.log("MySQL connected successfully");
}

// Health Check API
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({
      status: "healthy",
      database: "connected"
    });
  } catch (error) {
    console.error("Health check failed:", error.message);
    res.status(503).json({
      status: "unhealthy"
    });
  }
});

// Get All Products
app.get("/api/products", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, name, category, price, image_url
       FROM products
       ORDER BY id`
    );

    res.json(rows);
  } catch (error) {
    console.error("Products error:", error);
    res.status(500).json({
      error: "Unable to fetch products"
    });
  }
});

// Create Demo Order
app.post("/api/orders", async (req, res) => {
  const items = req.body.items;

  if (
    !Array.isArray(items) ||
    items.length === 0 ||
    items.length > 50
  ) {
    return res.status(400).json({
      error: "Invalid order items"
    });
  }

  let connection;

  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();

    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const id = Number(item.productId);
      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(id) ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 99
      ) {
        throw new Error("Invalid product or quantity");
      }

      const [rows] = await connection.execute(
        "SELECT id, price FROM products WHERE id = ?",
        [id]
      );

      if (!rows.length) {
        throw new Error("Product not found");
      }

      const price = Number(rows[0].price);

      total += price * quantity;

      orderItems.push({
        id,
        quantity,
        price
      });
    }

    const [order] = await connection.execute(
      "INSERT INTO orders (total_amount, status) VALUES (?, ?)",
      [total, "demo"]
    );

    for (const item of orderItems) {
      await connection.execute(
        `INSERT INTO order_items
         (order_id, product_id, quantity, unit_price)
         VALUES (?, ?, ?, ?)`,
        [order.insertId, item.id, item.quantity, item.price]
      );
    }

    await connection.commit();

    res.status(201).json({
      message: "Demo order created",
      orderId: order.insertId,
      total
    });

  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Order error:", error.message);

    res.status(400).json({
      error: error.message
    });

  } finally {
    if (connection) {
      connection.release();
    }
  }
});

// Start Server
async function start() {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`ShopSphere API running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
}

start();
