import { query } from "../config/db.js";

export async function createStudent(req, res) {
  const { name, email, age } = req.body;
  const normalizedEmail = email.toLowerCase().trim();

  try {
    const result = await query(
      `INSERT INTO students (name, email, age)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, age, created_at`,
      [name.trim(), normalizedEmail, age],
    );
    return res.status(201).json({ student: result.rows[0] });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ error: "Student email already exists." });
    }
    console.error("createStudent error:", err);
    return res.status(500).json({ error: "Failed to create student." });
  }
}

export async function getStudents(_req, res) {
  try {
    const result = await query(
      `SELECT id, name, email, age, created_at
       FROM students
       ORDER BY id ASC`,
    );
    return res.status(200).json({ students: result.rows });
  } catch (err) {
    console.error("getStudents error:", err);
    return res.status(500).json({ error: "Failed to fetch students." });
  }
}

export async function getStudentById(req, res) {
  const { id } = req.params;

  try {
    const result = await query(
      `SELECT id, name, email, age, created_at
       FROM students
       WHERE id = $1`,
      [id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Student not found." });
    }
    return res.status(200).json({ student: result.rows[0] });
  } catch (err) {
    console.error("getStudentById error:", err);
    return res.status(500).json({ error: "Failed to fetch student." });
  }
}

export async function updateStudent(req, res) {
  const { id } = req.params;
  const { name, email, age } = req.body;
  const normalizedEmail = email.toLowerCase().trim();

  try {
    const result = await query(
      `UPDATE students
       SET name = $1, email = $2, age = $3
       WHERE id = $4
       RETURNING id, name, email, age, created_at`,
      [name.trim(), normalizedEmail, age, id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Student not found." });
    }
    return res.status(200).json({ student: result.rows[0] });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ error: "Student email already exists." });
    }
    console.error("updateStudent error:", err);
    return res.status(500).json({ error: "Failed to update student." });
  }
}

export async function deleteStudent(req, res) {
  const { id } = req.params;

  try {
    const result = await query(
      "DELETE FROM students WHERE id = $1 RETURNING id",
      [id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Student not found." });
    }
    return res.status(200).json({ message: "Student deleted.", id: Number(id) });
  } catch (err) {
    console.error("deleteStudent error:", err);
    return res.status(500).json({ error: "Failed to delete student." });
  }
}
