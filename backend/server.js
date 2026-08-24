const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
const blogRoutes = require("./routes/blogRoutes");
const blogCategoryRoutes = require("./routes/blogCategoryRoutes");
const blogAuthorRoutes = require("./routes/blogAuthorRoutes");
const blogCommentRoutes = require("./routes/blogCommentRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const mediaRoutes = require("./routes/mediaRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors({
  origin: [
    process.env.FRONTEND_URL,
    "https://www.mematdigi.com/",
    "http://168.144.117.118:3000/",
    "http://168.144.117.118:3000",
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:3002",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
    "http://127.0.0.1:3002"
  ],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/memat/api/auth", authRoutes);
app.use("/memat/api/services", serviceRoutes);
app.use("/memat/api/upload", uploadRoutes);
app.use("/memat/api/settings", settingsRoutes);
app.use("/memat/api/blogs", blogRoutes);
app.use("/memat/api/blog-categories", blogCategoryRoutes);
app.use("/memat/api/blog-authors", blogAuthorRoutes);
app.use("/memat/api/comments", blogCommentRoutes);
app.use("/memat/api/enquiries", enquiryRoutes);
app.use("/memat/api/media", mediaRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Memat Backend Running" });
});

app.get('/memat', (req, res) => { res.send('Welcome to Memat Backend API'); });

// Error handler (must be last)
app.use(errorHandler);

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

module.exports = app;
