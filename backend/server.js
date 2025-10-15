const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB(); 

const app = express();
app.use(cors());

app.use(express.json());
// ADD THIS TEST ROUTE
app.get("/test", (req, res) => {
  console.log("Test route hit!");
  res.json({ message: "Test successful!" });
});

app.get("/", (req, res) => {
  res.send("E-Commerce API is running.");
});

//routes
const adminAuthRoutes = require("./routes/adminAuthRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const beneficiaryRoutes = require("./routes/beneficiaryRoutes");
const announcementRoutes = require("./routes/announcementRoutes");
const userMessagingRoutes = require("./routes/userMessagingRoutes"); 
const analyticsRoutes = require("./routes/analyticsRoutes");

app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/admin/products", productRoutes);
app.use("/api/admin/orders", orderRoutes);
app.use("/api/admin/beneficiaries", beneficiaryRoutes);
app.use("/api/admin/announcements", announcementRoutes);
app.use("/api/admin/messaging", userMessagingRoutes); 
app.use("/api/admin/analytics", analyticsRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
