import UserModel from "../models/userModels.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import orderModel from "../models/orderModel.js";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "2h" });
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        success: false,
        message: "Email and password are required",
      });
    }

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Invalid email format" });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User does not exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = createToken(user._id);
    res.json({
      success: true,
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({ success: false, message: "All fields are required" });
    }

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Invalid email format" });
    }

    if (password.length < 6) {
      return res.json({
        success: false,
        message: "Password must be at least 6 characters long",
      });
    }

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new UserModel({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        success: false,
        message: "Email and password are required",
      });
    }

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign({ email, password }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });
      res.json({
        success: true,
        message: "Admin login successful",
        token,
      });
    } else {
      res.json({ success: false, message: "Invalid admin credentials" });
    }
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/// for admin watch all user List
const userList = async (req, res) => {
  try {
    const userList = await UserModel.find();
    res.json({ success: true, userList });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/// user login to google account
const Logintogoogle = async (req, res) => {
  try {
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/// retun product for user
const requestReturn = async (req, res) => {
  try {
    const itemId = req.params.id;
    const reason = req.body.reason;

    if (!itemId || !reason) {
      return res
        .status(400)
        .json({ message: "Item ID and reason are required" });
    }

    const order = await orderModel.findOne({ "items._id": itemId });

    if (!order) {
      return res
        .status(404)
        .json({ message: "Order with matching item not found" });
    }

    const item = order.items.id(itemId);

    if (!item) {
      return res.status(404).json({ message: "Item not found in order" });
    }

    if (item.returnRequested) {
      return res
        .status(400)
        .json({ message: "Return already requested for this item" });
    }

    if (order.status !== "Delivered") {
      return res.status(400).json({ message: "Order not delivered yet" });
    }

    if (!order.date) {
      return res.status(400).json({ message: "Delivery date not available" });
    }

    const returnWindowMs = 7 * 24 * 60 * 60 * 1000;
    const deliveryDate = new Date(order.date);
    const returnDeadline = deliveryDate.getTime() + returnWindowMs;

    if (Date.now() > returnDeadline) {
      return res.status(403).json({ message: "Return period has expired" });
    }

    item.returnRequested = true;
    item.returnReason = reason;
    item.returnDate = new Date();
    item.returnStatus = "Requested";

    order.returnRequested = true;
    order.returnStatus = "Partial Requested";
    order.status = "Return Requested";

    order.markModified("items");

    const updatedOrder = await order.save();

    res.status(200).json({
      message: "Return requested successfully",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("Return request error:", error);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

export { loginUser, registerUser, adminLogin, userList, requestReturn };
