require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");

const pool = require("./db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running");
});

app.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4) RETURNING id, name, email, role",
      [name, email, hashedPassword, role],
    );

    res.json(newUser.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json("Server error");
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await pool.query("SELECT * FROM users WHERE email=$1", [
      email,
    ]);

    if (user.rows.length === 0) {
      return res.status(401).json("User not found");
    }

    const validPassword = await bcrypt.compare(password, user.rows[0].password);

    if (!validPassword) {
      return res.status(401).json("Invalid password");
    }

    res.json({
      id: user.rows[0].id,
      name: user.rows[0].name,
      email: user.rows[0].email,
      role: user.rows[0].role,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json("Server error");
  }
});

app.get("/instructors", async (req, res) => {
  try {
    const instructors = await pool.query(
      "SELECT id, name FROM users WHERE role='instructor'",
    );

    res.json(instructors.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json("Server error");
  }
});

app.post("/consultations", async (req, res) => {
  try {
    const { student_id, instructor_id, schedule } = req.body;

    const consult = await pool.query(
      `INSERT INTO consultations (student_id, instructor_id, schedule)
       VALUES ($1,$2,$3) RETURNING *`,
      [student_id, instructor_id, schedule],
    );

    res.json(consult.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json("Server error");
  }
});

app.get("/consultations/:userId/:role", async (req, res) => {
  try {
    const { userId, role } = req.params;

    let query;

    if (role === "student") {
      query = `
        SELECT c.*, u.name as instructor_name
        FROM consultations c
        JOIN users u ON c.instructor_id = u.id
        WHERE student_id = $1
        ORDER BY schedule ASC
      `;
    } else {
      query = `
        SELECT c.*, u.name as student_name
        FROM consultations c
        JOIN users u ON c.student_id = u.id
        WHERE instructor_id = $1
        ORDER BY schedule ASC
      `;
    }

    const consults = await pool.query(query, [userId]);
    res.json(consults.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json("Server error");
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
