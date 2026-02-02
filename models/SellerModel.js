import mongoose from "mongoose";

const sellerSchema = new mongoose.Schema({
  SellerId: { type: String, require: true },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  storeName: {
    type: String,
    trim: true,
  },
  phone: {
    type: String,
    trim: true,
  },
  address: {
    type: String,
    trim: true,
  },
  profileImage: {
    type: Array,
    default: "",
  },
  gstNumber: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
  },
  panNumber: {
    type: String,
    trim: true,
  },
  businessType: {
    type: String,
    enum: ["individual", "company", "partnership", "Manufacturer"],
    default: "individual",
  },
  role: {
    type: String,
    default: "seller",
  },
  isApproved: {
    type: Boolean,
    default: false,
   },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const SellerModel =
  mongoose.models.Seller || mongoose.model("Seller", sellerSchema);
export default SellerModel;
