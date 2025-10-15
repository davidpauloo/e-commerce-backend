const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Product = require("../models/Product");

// GET /api/admin/analytics - Dashboard analytics
router.get("/", async (req, res) => {
  console.log("Analytics route hit!"); // ADD THIS LINE
  
  try {
    // Total Orders
    const totalOrders = await Order.countDocuments();
    console.log("Total Orders:", totalOrders); // ADD THIS LINE

    // Pending Orders
    const pendingOrders = await Order.countDocuments({ status: "pending" });

    // Total Running Sales (sum of all order subtotals)
    const salesData = await Order.aggregate([
      { $match: { status: { $ne: "cancelled" }, paymentStatus: "paid" } },
      { $group: { _id: null, totalSales: { $sum: "$subtotal" } } }
    ]);
    const totalRunningSales = salesData.length > 0 ? salesData[0].totalSales : 0;

    // Total Inventory (sum of all product quantities)
    const inventoryData = await Product.aggregate([
      { $group: { _id: null, totalInventory: { $sum: "$quantity" } } }
    ]);
    const totalInventory = inventoryData.length > 0 ? inventoryData[0].totalInventory : 0;

    // Sold Items (sum of qty from received orders)
    const soldData = await Order.aggregate([
      { $match: { status: "received" } },
      { $unwind: "$items" },
      { $group: { _id: null, totalSold: { $sum: "$items.qty" } } }
    ]);
    const totalSold = soldData.length > 0 ? soldData[0].totalSold : 0;

    console.log("Sending response:", { totalOrders, totalInventory, pendingOrders, totalSold, totalRunningSales }); // ADD THIS

    res.json({
      success: true,
      data: {
        totalOrders,
        totalInventory,
        pendingOrders,
        totalSold,
        totalRunningSales
      }
    });
  } catch (error) {
    console.error("Analytics error:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching analytics data",
      error: error.message
    });
  }
});

module.exports = router;