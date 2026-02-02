import express from "express";
import UserModel from "../models/userModels.js";
import orderModel from "../models/orderModel.js";
 
 export const Userprofile = async (req, res) => {
   const { userId } = req.body; 
    
    try {
    const profile = await UserModel.find({_id: userId });
    const order = await orderModel.find({userId})
    let UserDetails = [...profile , ...order]
    res.status(200).json({
      success: true,
      UserDetails,
    });
  } catch (error) {
    console.error("Fetching  profile  failed:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


export const updateUserProfile = async (req, res) => {
  try {
    const { userId, name, email } = req.body;

    if (!userId || !name || !email) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const updatedUser = await UserModel.findByIdAndUpdate(
      userId,
      { name, email },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export default {Userprofile, updateUserProfile};
