// import 'dotenv/config'
// import express from 'express'
// import cors from 'cors'
// import helmet from 'helmet'
// import pool from './db.js'

// const app = express()

// app.use(helmet())                                   // safer default HTTP headers
// app.use(cors({ origin: process.env.CLIENT_URL }))   // only your React site may call this API
// app.use(express.json({ limit: '1mb' }))             // read JSON request bodies

// // Health check: proves the server is up AND can reach MySQL
// app.get('/api/health', async (req, res, next) => {
//   try {
//     const [rows] = await pool.query('SELECT COUNT(*) AS brands FROM brands')
//     res.json({ ok: true, database: 'connected', brands: rows[0].brands })
//   } catch (err) {
//     next(err)
//   }
// })

// app.post('/api/auth/register', register)
// app.post('/api/auth/login', login)

// // Unknown API route
// app.use('/api', (req, res) => res.status(404).json({ error: 'Route not found' }))

// // One place that handles every error, so a crash never leaks details to the browser
// app.use((err, req, res, next) => {
//   console.error(err)
//   res.status(500).json({ error: 'Something went wrong on the server' })
// })

// // ... after app.use(...) lines, before the unknown route:

// // Register a new user
// app.post('/api/auth/register', async (req, res, next) => {
//   try {
//     const { full_name, email, password, role = 'CUSTOMER' } = req.body
//     if (!email || !password) {
//       return res.status(400).json({ error: 'Email and password required' })
//     }
//     const hash = await bcrypt.hash(password, 10)
//     const [result] = await pool.query(
//       `INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)`,
//       [full_name || email.split('@')[0], email.toLowerCase(), hash, role]
//     )
//     res.status(201).json({
//       id: result.insertId,
//       full_name: full_name || email.split('@')[0],
//       email: email.toLowerCase(),
//       role,
//     })
//   } catch (err) {
//     if (err.code === 'ER_DUP_ENTRY') {
//       return res.status(409).json({ error: 'Email already registered' })
//     }
//     next(err)
//   }
// })

// // Login user
// app.post('/api/auth/login', async (req, res, next) => {
//   try {
//     const { email, password } = req.body
//     if (!email || !password) {
//       return res.status(400).json({ error: 'Email and password required' })
//     }
//     const [users] = await pool.query(
//       `SELECT user_id, full_name, email, password_hash, role FROM users WHERE email = ?`,
//       [email.toLowerCase()]
//     )
//     if (users.length === 0) {
//       return res.status(401).json({ error: 'Invalid email or password' })
//     }
//     const user = users[0]
//     const valid = await bcrypt.compare(password, user.password_hash)
//     if (!valid) {
//       return res.status(401).json({ error: 'Invalid email or password' })
//     }
//     const { password_hash: _pw, ...safeUser } = user
//     res.json({ ok: true, user: safeUser })
//   } catch (err) {
//     next(err)
//   }
// })

// const port = process.env.PORT || 5000
// app.listen(port, () => console.log(`Mobosen API running on http://localhost:${port}`))

import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import bcrypt from "bcryptjs";
import pool from "./db.js";
import crypto from "crypto";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import ordersRoutes from "./routes/order.js";
import { fileURLToPath } from "url";

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json({ limit: "1mb" }));

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const hashToken = (token) =>
  crypto.createHash("sha256").update(String(token)).digest("hex");

const signToken = (u) =>
  jwt.sign({ id: u.user_id, role: u.role }, process.env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: "1d",
  });

// --- HEALTH CHECK ---
app.get("/api/health", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT COUNT(*) AS brands FROM brands");
    res.json({ ok: true, database: "connected", brands: rows[0].brands });
  } catch (err) {
    next(err);
  }
});

// --- AUTH ROUTES ---
app.post("/api/auth/register", async (req, res, next) => {
  try {
    const { full_name, email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }
    const role = "CUSTOMER";
    const name = full_name || email.split("@")[0];
    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)",
      [name, email.toLowerCase(), hash, role],
    );

    res.status(201).json({
      id: result.insertId,
      full_name: name,
      email: email.toLowerCase(),
      role,
      token: signToken({ user_id: result.insertId, role }),
    });

    // res
    //   .status(201)
    //   .json({
    //     id: result.insertId,
    //     full_name: name,
    //     email: email.toLowerCase(),
    //     role,
    //   });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "Email already registered" });
    }
    next(err);
  }
});

app.post("/api/auth/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }
    const [users] = await pool.query(
      "SELECT user_id, full_name, email, password_hash, role FROM users WHERE email = ?",
      [email.toLowerCase()],
    );
    if (
      users.length === 0 ||
      !(await bcrypt.compare(password, users[0].password_hash))
    ) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const { password_hash: _pw, ...safeUser } = users[0];
    res.json({ ok: true, token: signToken(users[0]), user: safeUser });
    // res.json({ ok: true, user: safeUser });
  } catch (err) {
    next(err);
  }
});

app.post("/api/auth/forgot-password", async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email required" });

    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 30 * 60000);
    const [result] = await pool.query(
      "UPDATE users SET reset_token_hash = ?, reset_expires = ? WHERE email = ?",
      [hashToken(token), expires, email.toLowerCase()],
    );

    if (result.affectedRows > 0) {
      const resetLink = `http://localhost:5173/reset-password?token=${token}`;
      await transporter.sendMail({
        from: `"Mobosen" <${process.env.SMTP_USER}>`,
        to: email.toLowerCase(),
        subject: "Reset your Mobosen password",
        text: `Click this link to reset your password: ${resetLink}\n\nThis link expires in 30 minutes.`,
        html: `<p>Click <a href="${resetLink}">here</a> to reset your password.</p><p>This link expires in 30 minutes.</p>`,
      });
    }

    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.post("/api/auth/reset-password", async (req, res, next) => {
  try {
    const { token, password } = req.body;
    if (!token || !password) {
      return res.status(400).json({ error: "Token and password required" });
    }
    const [users] = await pool.query(
      "SELECT user_id FROM users WHERE reset_token_hash = ? AND reset_expires > NOW()",
      [hashToken(token)],
    );
    if (users.length === 0) {
      return res.status(400).json({ error: "Link invalid or expired" });
    }
    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      "UPDATE users SET password_hash = ?, reset_token_hash = NULL, reset_expires = NULL WHERE user_id = ?",
      [hash, users[0].user_id],
    );
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

// --- BRANDS ---
app.get("/api/brands", async (req, res, next) => {
  try {
    const [brands] = await pool.query("SELECT * FROM brands ORDER BY name ASC");
    res.json(brands);
  } catch (err) {
    next(err);
  }
});

// --- PRODUCTS ---
app.get("/api/products", async (req, res, next) => {
  try {
    const [products] = await pool.query(`
      SELECT p.*, b.name AS brand,
             (SELECT image_path FROM product_variants
              WHERE product_id = p.product_id
              ORDER BY is_main DESC, variant_id ASC LIMIT 1) AS image_path
      FROM products p
      LEFT JOIN brands b ON p.brand_id = b.brand_id
      WHERE p.is_active = 1
    `);
    res.json(products);
  } catch (err) {
    next(err);
  }
});

app.post("/api/products", async (req, res, next) => {
  console.log("Received:", req.body);

  const { name, brand_id, description, base_price, variants = [] } = req.body;

  if (!name || !brand_id || !(Number(base_price) > 0)) {
    const msg = "Please enter a name, brand and valid price";
    console.log(msg);
    return res.status(400).json({ message: msg, error: msg });
  }

  let connection;
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();

    const { rom_type, chipset, display, battery, camera } = req.body;

    const [pResult] = await connection.query(
      `INSERT INTO products
       (name, brand_id, description, base_price, rom_type, chipset, display_spec, battery_spec, camera_spec)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        brand_id,
        description,
        Number(base_price),
        rom_type || "China ROM",
        chipset || null,
        display || null,
        battery || null,
        camera || null,
      ],
    );

    for (const [i, v] of variants.entries()) {
      await connection.query(
        "INSERT INTO product_variants (product_id, color, ram_gb, storage_gb, price, stock_qty, image_path, is_main) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [
          pResult.insertId,
          v.color,
          Number(v.ram_gb) || 0,
          Number(v.storage_gb) || 0,
          Number(v.price) || Number(base_price),
          Number(v.stock_qty) || 0,
          v.image_path,
          i === 0 ? 1 : 0,
        ],
      );
    }

    // const [pResult] = await connection.query(
    //   'INSERT INTO products (name, brand_id, description, base_price) VALUES (?, ?, ?, ?)',
    //   [name, brand_id, description, Number(base_price)]
    // )

    // for (const [i, v] of variants.entries()) {
    //   await connection.query(
    //     'INSERT INTO product_variants (product_id, color, ram_gb, storage_gb, price, stock_qty, image_path, is_main) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    //     [pResult.insertId, v.color, Number(v.ram_gb) || 0, Number(v.storage_gb) || 0,
    //      Number(v.price) || Number(base_price), Number(v.stock_qty) || 0, v.image_path, i === 0 ? 1 : 0]
    //   )
    // }

    await connection.commit();
    res.status(201).json({ ok: true });
  } catch (err) {
    if (connection) await connection.rollback();
    next(err);
  } finally {
    connection?.release();
  }
});

// --- UPDATE A PHONE (and its variants) ---
app.put("/api/products/:id", async (req, res, next) => {
  const productId = Number(req.params.id);
  if (!Number.isInteger(productId)) {
    return res.status(400).json({ error: "Invalid product id" });
  }

  const {
    name,
    brand_id,
    description,
    base_price,
    rom_type,
    chipset,
    display,
    battery,
    camera,
    variants = [],
  } = req.body ?? {};

  if (!name || !brand_id || !(Number(base_price) > 0)) {
    return res
      .status(400)
      .json({ error: "Please enter a name, brand and valid price" });
  }
  if (!Array.isArray(variants) || variants.length === 0) {
    return res.status(400).json({ error: "Add at least one variant" });
  }

  let connection;
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [found] = await connection.query(
      "SELECT product_id FROM products WHERE product_id = ?",
      [productId],
    );
    if (found.length === 0) {
      await connection.rollback();
      return res.status(404).json({ error: "Product not found" });
    }

    await connection.query(
      `UPDATE products
       SET name = ?, brand_id = ?, description = ?, base_price = ?, rom_type = ?,
           chipset = ?, display_spec = ?, battery_spec = ?, camera_spec = ?
       WHERE product_id = ?`,
      [
        name,
        brand_id,
        description || null,
        Number(base_price),
        rom_type || "China ROM",
        chipset || null,
        display || null,
        battery || null,
        camera || null,
        productId,
      ],
    );

    const [existing] = await connection.query(
      "SELECT variant_id FROM product_variants WHERE product_id = ?",
      [productId],
    );
    const keep = new Set();

    for (const [i, v] of variants.entries()) {
      const values = [
        v.color || "Default",
        Number(v.ram_gb) || 0,
        Number(v.storage_gb) || 0,
        Number(v.price) || Number(base_price),
        Number(v.stock_qty) || 0,
        v.image_path || null,
        i === 0 ? 1 : 0,
        i,
      ];
      if (v.variant_id) {
        // Existing variant: update it
        await connection.query(
          `UPDATE product_variants
           SET color = ?, ram_gb = ?, storage_gb = ?, price = ?, stock_qty = ?,
               image_path = ?, is_main = ?, sort_order = ?
           WHERE variant_id = ? AND product_id = ?`,
          [...values, Number(v.variant_id), productId],
        );
        keep.add(Number(v.variant_id));
      } else {
        // New variant: insert it
        const [r] = await connection.query(
          `INSERT INTO product_variants
           (color, ram_gb, storage_gb, price, stock_qty, image_path, is_main, sort_order, product_id)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [...values, productId],
        );
        keep.add(r.insertId);
      }
    }

    // Variants the admin removed from the form
    for (const { variant_id } of existing) {
      if (keep.has(variant_id)) continue;
      try {
        await connection.query(
          "DELETE FROM product_variants WHERE variant_id = ?",
          [variant_id],
        );
      } catch (err) {
        // Already ordered by a customer: it can't be deleted, so mark it out of stock instead
        if (err.code === "ER_ROW_IS_REFERENCED_2") {
          await connection.query(
            "UPDATE product_variants SET stock_qty = 0 WHERE variant_id = ?",
            [variant_id],
          );
        } else {
          throw err;
        }
      }
    }

    await connection.commit();
    res.json({ ok: true });
  } catch (err) {
    if (connection) await connection.rollback();
    if (err.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ error: "Two variants have the same colour, RAM and storage" });
    }
    next(err);
  } finally {
    connection?.release();
  }
});

// --- DELETE A PHONE ---
app.delete("/api/products/:id", async (req, res, next) => {
  try {
    const productId = Number(req.params.id);
    if (!Number.isInteger(productId)) {
      return res.status(400).json({ error: "Invalid product id" });
    }
    try {
      const [result] = await pool.query(
        "DELETE FROM products WHERE product_id = ?",
        [productId],
      );
      if (result.affectedRows === 0)
        return res.status(404).json({ error: "Product not found" });
      res.json({ ok: true });
    } catch (err) {
      // Customers have ordered this phone: keep the order history, just hide the phone
      if (err.code === "ER_ROW_IS_REFERENCED_2") {
        await pool.query(
          "UPDATE products SET is_active = 0 WHERE product_id = ?",
          [productId],
        );
        return res.json({ ok: true, archived: true });
      }
      throw err;
    }
  } catch (err) {
    next(err);
  }
});

app.get("/api/products/:id", async (req, res, next) => {
  try {
    const [products] = await pool.query(
      "SELECT p.*, b.name AS brand FROM products p LEFT JOIN brands b ON p.brand_id = b.brand_id WHERE p.product_id = ?",
      [req.params.id],
    );
    if (products.length === 0)
      return res.status(404).json({ error: "Product not found" });

    const [variants] = await pool.query(
      "SELECT * FROM product_variants WHERE product_id = ?",
      [req.params.id],
    );
    const p = products[0];
    p.variants = variants.map((v) => ({
      ...v,
      image_path: v.image_path ?? "",
    }));
    p.image = variants.find((v) => v.image_path)?.image_path || null;
    p.description = p.description ?? "";
    p.chipset = p.chipset ?? "";
    p.display = p.display_spec ?? "";
    p.battery = p.battery_spec ?? "";
    p.camera = p.camera_spec ?? "";
    res.json(p);
    // products[0].variants = variants
    // products[0].image = variants.find(v => v.image_path)?.image_path || null
    // res.json(products[0])
  } catch (err) {
    next(err);
  }
});


app.use('/uploads', express.static(fileURLToPath(new URL('./uploads', import.meta.url)), {
  setHeaders: (res) => res.set('Cross-Origin-Resource-Policy', 'cross-origin'),
}))
app.use('/api/orders', ordersRoutes)


// --- UNKNOWN API ROUTE ---
app.use("/api", (req, res) =>
  res.status(404).json({ error: "Route not found" }),
);

// --- ERROR HANDLER ---
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
});

const port = process.env.PORT || 5000;
app.listen(port, () =>
  console.log(`Mobosen API running on http://localhost:${port}`),
);
