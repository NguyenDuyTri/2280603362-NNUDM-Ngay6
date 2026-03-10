const User = require("../models/User");

// CREATE
const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// GET ALL — có query theo username (includes)
const getAllUsers = async (req, res) => {
  try {
    const filter = { deletedAt: null };

    if (req.query.username) {
      filter.username = { $regex: req.query.username, $options: "i" };
    }

    const users = await User.find(filter).populate("role");
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET BY ID
const getUserById = async (req, res) => {
  try {
    const user = await User.findOne({ _id: req.params.id, deletedAt: null }).populate("role");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// UPDATE
const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("role");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// SOFT DELETE
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { deletedAt: new Date() },
      { new: true }
    );
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, message: "User soft deleted", data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ENABLE — POST /enable, body: { email, username }
const enableUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    if (!email || !username) {
      return res.status(400).json({ success: false, message: "email and username are required" });
    }

    const user = await User.findOne({ email, username, deletedAt: null });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found or info incorrect" });
    }

    user.status = true;
    await user.save();

    res.json({ success: true, message: "User enabled", data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DISABLE — POST /disable, body: { email, username }
const disableUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    if (!email || !username) {
      return res.status(400).json({ success: false, message: "email and username are required" });
    }

    const user = await User.findOne({ email, username, deletedAt: null });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found or info incorrect" });
    }

    user.status = false;
    await user.save();

    res.json({ success: true, message: "User disabled", data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createUser, getAllUsers, getUserById, updateUser, deleteUser, enableUser, disableUser };
