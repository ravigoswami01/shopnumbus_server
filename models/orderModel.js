import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  image: { type: [String] },
  category: { type: String },
  subCategory: { type: String },
  description: { type: String },
  size: { type: String },
  bestSeller: { type: Boolean },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "Seller" },
});

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  items: { type: [itemSchema], required: true },
  amount: { type: Number, required: true },
  address: {
    type: Object,
    required: true,
  },
  status: {
    type: String,
    required: true,
    default: "order Placed",
    enum: [
      "order Placed",
      "Packing",
      "Shipped",
      "Out for Delivery",
      "Delivered",
      "Return Requested",
    ],
  },
  paymentMethode: { type: String, required: true },
  payment: { type: Boolean, required: true, default: false },
  date: { type: Number, required: true },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "Seller" },

  returnRequested: { type: Boolean, default: false },
  returnReason: { type: String },
  returnStatus: { type: String },
  returnDate: { type: Date },
});

const orderModel =
  mongoose.models.order || mongoose.model("order", orderSchema);
export default orderModel;
