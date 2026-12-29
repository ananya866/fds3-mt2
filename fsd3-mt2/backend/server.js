require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Campus Lost and Found Portal Backend is Running!");
});

// API routes
app.use("/api/items", require("./routes/item.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));

// Server port
const PORT = process.env.PORT || 5000;

// Start server after database connection
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
