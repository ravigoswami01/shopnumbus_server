import { v2 as cloudinary } from "cloudinary";
import ProductModel from "../models/prdoductModels.js";

const addProduct = async (req, res) => {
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

  // Validate required fields
  if (!name || !description || !price || !category || !subCategory) {
    return res.status(400).json({
      success: false,
      message: "Please provide name, description, price, category, and subCategory.",
    });
  }

  // Improved inventory logic for new schema
  let hasSizeArray = Array.isArray(size) && size.length > 0 && typeof size[0] === 'object' && size[0].size && size[0].quantity !== undefined;
  let hasQuantity = quantity !== undefined && !isNaN(quantity) && Number(quantity) > 0;

  if ((hasSizeArray && hasQuantity) || (!hasSizeArray && !hasQuantity)) {
    return res.status(400).json({
      success: false,
      message: "Provide either size (array of objects) or quantity (number) — not both or neither.",
    });
  }

  try {
    const files = req.files || {};
    const imageFields = ["image1", "image2", "image3", "image4"];
    const fileArray = imageFields.map(key => files[key]?.[0] || null).filter(Boolean);

    let uploadedImages = [];
    if (fileArray.length > 0) {
      uploadedImages = await Promise.all(
        fileArray.map(async (file) => {
          try {
            const result = await cloudinary.uploader.upload(file.path, {
              folder: "products",
              resource_type: "auto",
              width: 390,
              height: 450,
              crop: "fill",
              gravity: "auto"
            });
            return result.secure_url;
          } catch (uploadErr) {
            console.error(`Cloudinary upload failed:`, uploadErr);
            return null;
          }
        })
      );
    }
    const productData = {
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      size: hasSizeArray ? size : [],
      bestSeller: bestSeller === "falsh" || bestSeller === true,
      image: uploadedImages,
      date: new Date(),
      quantity: hasSizeArray ? 0 : Number(quantity),
    };

    const product = new ProductModel(productData);
    await product.validate();
    await product.save();

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      productId: product._id
    });
  } catch (error) {
    console.error("Error saving product:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

const listProduct = async (req, res) => {
  try {
    const products = await ProductModel.find();
    res.json({ success: true, products });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Error fetching products" });
  }
};

const removeProduct = async (req, res) => {
  try {
    const { _id } = req.body;

    if (!_id) {
      return res
        .status(400)
        .json({ success: false, message: "Product ID is required" });
    }

    const deletedProduct = await ProductModel.findByIdAndDelete(_id);

    if (!deletedProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ success: false, message: "Error deleting product" });
  }
};

const singleProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await ProductModel.findById(productId);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching product" });
  }
};

const updateInventory = async (req, res) => {
  try {
    const { productId, quantity, size } = req.body;
    if (!productId || !quantity || isNaN(quantity) || Number(quantity) <= 0) {
      return res.status(400).json({ success: false, message: "Product ID and valid quantity are required" });
    }
    const product = await ProductModel.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    if (product.size && Array.isArray(product.size) && product.size.length > 0) {
      if (!size) {
        return res.status(400).json({ success: false, message: "Size is required for this product" });
      }
      const sizeObj = product.size.find(s => s.size === size);
      if (!sizeObj) {
        return res.status(404).json({ success: false, message: "Size not found for this product" });
      }
      if (sizeObj.quantity < quantity) {
        return res.status(400).json({ success: false, message: "Insufficient stock for this size" });
      }
      sizeObj.quantity -= Number(quantity);
    } else {
      // No sizes, use main quantity
      if (product.quantity < quantity) {
        return res.status(400).json({ success: false, message: "Insufficient stock" });
      }
      product.quantity -= Number(quantity);
    }
    await product.save();
    res.json({ success: true, message: "Inventory updated successfully" });
  } catch (error) {
    console.error("Error updating inventory:", error);
    res.status(500).json({ success: false, message: "Error updating inventory" });
  }
};

export { listProduct, addProduct, removeProduct, singleProduct, updateInventory };
