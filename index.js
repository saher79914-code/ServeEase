const express = require('express');
const mysql = require('mysql2');
const app = express();
const cors = require('cors');
app.use(cors());
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
    host: 'localhost', 
    port: 3310,
    user: 'root',
    password: '',      
    database: 'ServEases',
});

db.connect((err) => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("Database Connected Successfully");
  }
});

// API: REGISTER USER
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
return res.status(400).json({ status: "FAILED", message: "All fields are required" });
  }
  const query = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
  db.query(query, [name, email, password], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error inserting user", error: err });
    }
    res.json({ message: "User Registered Successfully", result });
  });
});
// API: LOGIN USER
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email, password],
    (err, results) => {
      if (results.length > 0) {
        res.send("LOGIN OK");
      } else {
        res.status(200).send("INVALID");
      }
    }
  );
});
// API: GET USERS
app.get("/api/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return res.status(200).json({ message: "DB Error" });
    res.json(result);
  });
});

// Server Run
app.listen(3000, () => {
  console.log("Server running");
});