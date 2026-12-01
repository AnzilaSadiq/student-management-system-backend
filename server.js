
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://student-management-system-frontend-alpha.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json());

connectDB();

app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
  res.send("Student Management API is Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
