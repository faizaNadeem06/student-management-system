import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { query } from "../config/db.js";

const SALT_ROUNDS = 10;

function signToken(user) {
  return jwt.sign(
    { email: user.email, name: user.name },
    process.env.JWT_SECRET,
    {
      subject: String(user.id),
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    },
  );
}

function publicUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    created_at: row.created_at,
  };
}

export async function signup(req, res) {
  const { name, email, password } = req.body;
  const normalizedEmail = email.toLowerCase().trim();

  try {
    const existing = await query("SELECT id FROM users WHERE email = $1", [
      normalizedEmail,
    ]);
    if (existing.rowCount > 0) {
      return res.status(409).json({ error: "Email is already registered." });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const result = await query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, created_at`,
      [name.trim(), normalizedEmail, passwordHash],
    );

    const user = result.rows[0];
    const token = signToken(user);
    return res.status(201).json({ user: publicUser(user), token });
  } catch (err) {
    console.error("signup error:", err);
    return res.status(500).json({ error: "Failed to create account." });
  }
}

export async function login(req, res) {
  const { email, password } = req.body;
  const normalizedEmail = email.toLowerCase().trim();

  try {
    const result = await query(
      "SELECT id, name, email, password_hash, created_at FROM users WHERE email = $1",
      [normalizedEmail],
    );

    if (result.rowCount === 0) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const user = result.rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = signToken(user);
    return res.status(200).json({ user: publicUser(user), token });
  } catch (err) {
    console.error("login error:", err);
    return res.status(500).json({ error: "Failed to log in." });
  }
}

export async function me(req, res) {
  try {
    const result = await query(
      "SELECT id, name, email, created_at FROM users WHERE id = $1",
      [req.user.id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "User not found." });
    }
    return res.status(200).json({ user: publicUser(result.rows[0]) });
  } catch (err) {
    console.error("me error:", err);
    return res.status(500).json({ error: "Failed to fetch profile." });
  }
}
