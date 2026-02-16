const express = require("express");
const router = express.Router();
const User = require("../models/User");

// POST /users
router.post("/", async (req, res) => {
  try {
    const user = new User(req.body);
    const savedUser = await user.save();

    res.status(201).json({
      message: "User inserted successfully",
      data: savedUser
    });

  } catch (error) {

    if (error.name === "ValidationError") {
      let errors = {};

      Object.keys(error.errors).forEach(key => {
        errors[key] = error.errors[key].message;
      });

      return res.status(400).json({
        message: "Validation Failed",
        errors
      });
    }

    if (error.code === 11000) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    res.status(500).json({ message: error.message });
  }
});

module.exports = router;