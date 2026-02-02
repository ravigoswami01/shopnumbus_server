import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please enter product name"],
  },
  description: {
    type: String,
    required: [true, "Please enter product description"],
  },
  price: {
    type: Number,
    required: [true, "Please enter product price"],
    default: 0.0,
  },
  image: {
    type: [String],
    required: [true, "Product images are required"],
  },
  category: {
    type: String,
    required: [true, "Please select category for this product"],
  },
  subCategory: {
    type: String,
    required: [true, "Please select a subcategory"],
  },
  size: {
    type: [
      {
        size: { type: String, required: true },
        quantity: { type: Number, required: true, min: 0 },
      },
    ],
    default: [],
  },
  quantity: {
    type: Number,
    default: 0,
  },
  bestSeller: {
    type: Boolean,
    default: false,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  cartData: {
    type: {},
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Seller",
    default: null,
  },
});

// 🛠️ Automatically calculate total quantity from sizes
productSchema.pre("save", function (next) {
  const hasSize = Array.isArray(this.size) && this.size.length > 0;

  if (hasSize) {
    // Add up all quantities in size-based entries
    const totalSizeQuantity = this.size.reduce((sum, item) => {
      return sum + (item.quantity || 0);
    }, 0);

    // Set the calculated total to quantity field
    this.quantity = totalSizeQuantity;
  } else {
    const hasQuantity = !isNaN(Number(this.quantity)) && Number(this.quantity) > 0;

    if (!hasQuantity) {
      return next(new Error("Provide either size-based inventory or a quantity > 0."));
    }
  }

  next();
});

const ProductModel = mongoose.model("Product", productSchema);
export default ProductModel;