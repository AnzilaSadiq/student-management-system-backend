const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const { default: mongoose } = require("mongoose");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use((req, res, next) =>{
  if(!isConnected){
    connectToMongoDB();
  }
  next();
})

// Database Connection
connectDB();

let isConnected = false;

async function connectToMongoDB() {
  
}

// Student Routes
app.use("/api/students", require("./routes/studentRoutes"));

app.use("/api/auth", require("./routes/authRoutes"));



// Home Route
app.get("/", (req, res) => {
  res.send("Student Management API is Running");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
}

module.exports = app; // Vercel ke liye zaroori