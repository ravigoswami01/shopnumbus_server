import express from "express";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";
import bcrypt from "bcrypt";
import validator from "validator";
import SellerModel from "../models/SellerModel.js";
import ProductModel from "../models/prdoductModels.js";
import orderModel from "../models/orderModel.js";
import mongoose from "mongoose";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "2h" });
};

export const SellerLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.json({
        success: false,
        message: "Email and password are required",
      });
    }

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Invalid email format" });
    }
    const Seller = await SellerModel.findOne({ email });
    if (!Seller) {
      return res.json({ success: false, message: "Seller does not exist" });
    }
    const isMatch = await bcrypt.compare(password, Seller.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }
    const token = createToken(Seller._id);
    res.json({
      success: true,
      message: " Seller Login successful",
      token,
    });
  } catch (error) {
    console.error("Fetching loging  failed:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// for rigestor Seller

export const registerSeller = async (req, res) => {
  const {
    name,
    email,
    password,
    storeName,
    phone,
    address,
    gstNumber,
    panNumber,
    businessType,
  } = req.body;

  try {
    if (
      !name ||
      !email ||
      !password ||
      !storeName ||
      !phone ||
      !address ||
      !gstNumber
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    const existingUser = await SellerModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    let uploadedImage = null;
    if (req.file) {
      try {
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: "Profile",
          resource_type: "auto",
          width: 390,
          height: 450,
          crop: "fill",
          gravity: "auto",
        });
        uploadedImage = result.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary upload error:", uploadError);
        return res.status(400).json({
          success: false,
          message: "Image upload failed",
        });
      }
    }

    const newSeller = new SellerModel({
      name,
      email,
      password: hashedPassword,
      storeName,
      phone,
      address,
      profileImage: uploadedImage,
      gstNumber,
      panNumber,
      businessType,
      isApproved: false,
    });

    await newSeller.save();

    res.status(201).json({
      success: true,
      message: "Seller registered successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

/// for add product for Seller
export const AddProduct = async (req, res) => {
  const {
    name,
    description,
    price,
    category,
    subCategory,
    size,
    bestSeller,
    quantity,
  } = req.body;

  try {
    const sellerId =
      req.sellerId?._id || req.sellerId || req.body.seller || req.SellerId;

    let parsedSize = [];
    try {
      if (size) parsedSize = JSON.parse(size);
    } catch {
      return res
        .status(400)
        .json({ success: false, message: "Invalid size format" });
    }

    const hasSizeArray =
      Array.isArray(parsedSize) &&
      parsedSize.length > 0 &&
      typeof parsedSize[0] === "object" &&
      parsedSize[0].size &&
      parsedSize[0].quantity !== undefined;
    const hasQuantity =
      quantity !== undefined && !isNaN(quantity) && Number(quantity) > 0;

    if ((hasSizeArray && hasQuantity) || (!hasSizeArray && !hasQuantity)) {
      return res.status(400).json({
        success: false,
        message:
          "Provide either size (array of objects) or quantity (number) — not both or neither.",
      });
    }

    const files = req.files || {};
    const imageFields = ["image1", "image2", "image3", "image4"];
    const fileArray = imageFields
      .map((key) => files[key]?.[0] || null)
      .filter(Boolean);

    let uploadedImages = [];
    if (fileArray.length > 0) {
      uploadedImages = await Promise.all(
        fileArray.map(async (file) => {
          try {
            const result = await cloudinary.uploader.upload(file.path, {
              folder: "products",
              width: 390,
              height: 450,
              crop: "fill",
              gravity: "auto",
            });
            return result.secure_url;
          } catch {
            return null;
          }
        })
      );
    }

    const product = new ProductModel({
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      size: hasSizeArray ? parsedSize : [],
      quantity: hasSizeArray ? 0 : Number(quantity),
      bestSeller: bestSeller === "true" || bestSeller === true,
      image: uploadedImages,
      seller: sellerId || null,
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// for product list for Seller self uplode
export const Listproduct = async (req, res) => {
  const sellerId = req.SellerId;

  if (!sellerId) {
    return res.status(400).json({
      success: false,
      message: "Seller ID is required",
    });
  }

  try {
    const products = await ProductModel.find({ seller: sellerId });
    return res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};
//  for seller   customer  list

export const ListCustomer = async (req, res) => {
  const sellerId = req.SellerId;
  if (!sellerId) {
    return res.status(400).json({
      success: false,
      message: "Seller ID is required",
    });
  }
  try {
  } catch (error) {}
};
///for watch inventory  for seller
export const AllproductInventory = async (req, res) => {
  const sellerId = req.SellerId;

  if (!sellerId) {
    return res.status(400).json({
      success: false,
      message: "Seller ID is required",
    });
  }

  try {
    const productInventory = await ProductModel.find({ seller: sellerId });
    return res.status(200).json({
      success: true,
      productInventory,
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/// For admin watch Seller deatils and approve ...
export const AllSellerList = async (req, res) => {
  try {
    const Sellerlist = await SellerModel.find();
    res.json({ success: true, Sellerlist });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

/// for seler approve my admin
export const UpdateSellerApproval = async (req, res) => {
  try {
    const { sellerId, isApproved } = req.body;

    if (!sellerId || typeof isApproved !== "boolean") {
      return res.status(400).json({ message: "Invalid input" });
    }

    const updatedSeller = await SellerModel.findByIdAndUpdate(
      sellerId,
      { isApproved },
      { new: true }
    );

    if (!updatedSeller) {
      return res.status(404).json({
        success: false,
        message: "Seller not found",
      });
    }

    res.json({
      success: true,
      message: `Seller approval updated to ${isApproved}`,
      seller: updatedSeller,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

/// for all Order List for Seller
export const CustomerOrder = async (req, res) => {
  const sellerId = req.SellerId;

  if (!sellerId) {
    return res.status(400).json({
      success: false,
      message: "Seller ID is required",
    });
  }

  try {
    const orders = await orderModel
      .find({
        items: {
          $elemMatch: {
            seller: new mongoose.Types.ObjectId(sellerId),
          },
        },
      })
      .lean();

    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/// for Selller Profile
export const ProfileSeller = async (req, res) => {
  const sellerId = req.SellerId;

  if (!sellerId) {
    return res.status(400).json({
      success: false,
      message: "Seller ID is required",
    });
  }

  try {
    const profile = await SellerModel.findById(sellerId);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Seller not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Seller fetched successfully",
      profile,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

// for update Seller profile this code
export const updateProfileSeller = async (req, res) => {
  try {
  const sellerId = req.SellerId;
    const updateData = req.body;

    if (!sellerId) {
      return res.status(400).json({ message: "Seller ID is required." });
    }
    const updatedSeller = await SellerModel.findByIdAndUpdate(
      sellerId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedSeller) {
      return res.status(404).json({ message: "Seller not found." });
    }

    return res.status(200).json({
      message: "Seller profile updated successfully.",
      seller: updatedSeller,
    });
  } catch (error) {
    console.error("Error updating seller:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

/// for the Seller dashboard analitics

export const getRevenueStats = async (req, res) => {
  try {
    const now = new Date();
    const startOfDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    ).getTime();
    const startOfMonth = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    ).getTime();
    const startOfYear = new Date(now.getFullYear(), 0, 1).getTime();

    const dailyRevenue = await orderModel.aggregate([
      { $match: { date: { $gte: startOfDay } } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const monthlyRevenue = await orderModel.aggregate([
      { $match: { date: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const yearlyRevenue = await orderModel.aggregate([
      { $match: { date: { $gte: startOfYear } } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const monthlyBreakdown = await orderModel.aggregate([
      { $match: { date: { $gte: startOfYear } } },
      {
        $group: {
          _id: { month: { $month: { $toDate: "$date" } } },
          total: { $sum: "$amount" },
        },
      },
      { $sort: { "_id.month": 1 } },
    ]);

    return res.status(200).json({
      success: true,
      revenue: {
        day: dailyRevenue[0]?.total || 0,
        month: monthlyRevenue[0]?.total || 0,
        year: yearlyRevenue[0]?.total || 0,
        monthlyBreakdown: monthlyBreakdown.map((item) => ({
          month: item._id.month,
          total: item.total,
        })),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// for Seller dashboard orderdeatise
const OrderSatus = async (req, res) => {
  const sellerId = req.SellerId;

  if (!sellerId) {
    return res.status(400).json({
      success: false,
      message: "Seller ID is required",
    });
  }
  try {
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

export default {
  SellerLogin,
  registerSeller,
  AddProduct,
  ListCustomer,
  Listproduct,
  AllproductInventory,
  AllSellerList,
  UpdateSellerApproval,
  CustomerOrder,
  ProfileSeller,
  getRevenueStats,
  OrderSatus,
  updateProfileSeller,
};
