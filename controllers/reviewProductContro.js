import Feedback from "../models/feedbackModel.js";
import { v2 as cloudinary } from "cloudinary";

export const reviewProduct = async (req, res) => {
  const { email, rating, comment, productId } = req.body;

  if (!email || !rating || !comment || !productId) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  try {
    const files = req.files || {};
    const imageFields = ["image1", "image2", "image3", "image4"];
    const fileArray = imageFields
      .map((key) => files[key]?.[0] || null)
      .filter(Boolean);

    let imageUrls = [];
     
    if (fileArray.length > 0) {
      imageUrls = await Promise.all(
        fileArray.map(async (file) => {
          try {
            const result = await cloudinary.uploader.upload(file.path, {
              folder: "products",
              resource_type: "auto",
              width: 390,
              height: 450,
              crop: "fill",
              gravity: "auto",
            });
            return result.secure_url;
            
          } catch (uploadErr) {
            console.error("Cloudinary upload failed:", uploadErr);
            return null;
          }
        })
      );
       imageUrls = imageUrls.filter(Boolean);
       
    }

    const feedback = await new Feedback({
      email,
      rating,
      comment,
      productId,
      image: imageUrls,
    }).save();

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully",
      feedback,
    });
  } catch (error) {
    console.error("Review submission error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getFeedbackList = async (req, res) => {
  try {
    const feedbackList = await Feedback.find();
    res.status(200).json({
      success: true,
      feedbackList,
    });
  } catch (error) {
    console.error("Fetching feedback failed:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export default {
  reviewProduct,
  getFeedbackList,
};