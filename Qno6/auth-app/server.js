require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const app = express();

// middleware
app.use(express.json());

// connect DB
connectDB();

// routes
app.use("/api/auth", require("./routes/authRoutes"));

// test route
app.get("/", (req, res) => {
  res.send("API Running...");
});

// start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});