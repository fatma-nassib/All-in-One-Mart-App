import express from "express";
import Supermarket from "../models/Supermarket.js";

const router = express.Router();

// @route   GET /api/supermarkets
// @desc    Get all supermarkets
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { search } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const supermarkets = await Supermarket.find(query);
    res.json({
      success: true,
      count: supermarkets.length,
      data: supermarkets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
});

// @route   GET /api/supermarkets/:id
// @desc    Get single supermarket
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const supermarket = await Supermarket.findById(req.params.id);

    if (!supermarket) {
      return res.status(404).json({
        success: false,
        message: "Supermarket not found",
      });
    }

    res.json({
      success: true,
      data: supermarket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
});

export default router;
