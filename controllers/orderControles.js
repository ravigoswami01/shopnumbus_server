import orderModel from "../models/orderModel.js";
import UserModel from "../models/userModels.js";
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIP_SECRE_KEY);

const currency = "inr";
 const delivery_fee = 10;

// Place order using COD
const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethode: "COD",
      payment: false,
      date: Date.now(),
    };

    const NewOrder = new orderModel(orderData);
    await NewOrder.save();
    await UserModel.findByIdAndUpdate(userId, { cartData: {} });
    res.json({ success: true, message: "Order placed successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const placeOrderStripe = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    const { origin } = req.headers;
    
    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethode: "stripe",
      payment: false,
      date: Date.now(),
    };
    
    const newOrder = new orderModel(orderData);
    await newOrder.save();
    
    const lineItems = items.map((item) => ({
      price_data: {
        currency: currency,
        product_data: {
          name: item.name
        },
        unit_amount: item.price * 100
      },
      quantity: item.quantity
    }));
    
    lineItems.push({
      price_data: {
        currency: currency,
        product_data: {
          name: "delivery fee"
        },
        unit_amount: delivery_fee * 100
      },
      quantity: 1
    });

    const session = await stripe.checkout.sessions.create({
      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
      line_items: lineItems,
      mode: 'payment'
    });

    res.json({ success: true, session_url: session.url });
    
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
const verifyStripe = async (req, res) => {
  const { orderId, success, userId } = req.body;

  try {
    if (success === "true") {
      await orderModel.findByIdAndUpdate(orderId, { payment: true });
      await UserModel.findByIdAndUpdate(userId, { cartData: {} });
      res.json({ success: true, message: "Payment successful and order placed" });
    } else {
      await orderModel.findByIdAndDelete(orderId);
      res.json({ success: false, message: "Payment failed or cancelled" });
    }
  } catch (error) {
    console.error("Stripe verification error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


const placeOrderRazorpay = async (req, res) => {
  res.json({ success: false, message: "Razorpay payment not implemented yet" });
};

// Get all orders for admin
const allOrder = async (req, res) => {
  try {
    const orders = await orderModel.find().populate("userId", "name email");
    res.json({ success: true, orders });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Get all orders for a specific user
const UserOrder = async (req, res) => {
  try {
    const { userId } = req.body;
    const orders = await orderModel.find({ userId }).sort({ date: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Update order status (admin)
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    const updatedOrder = await orderModel.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    if (!updatedOrder) {
      return res.json({ success: false, message: "Order not found" });
    }
    res.json({
      success: true,
      message: "Order status updated",
      order: updatedOrder,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


/// for orderdetalies for Seller panale 



export {
  placeOrder,
  placeOrderStripe,
  placeOrderRazorpay,
  allOrder,
  UserOrder,
  updateStatus,
  verifyStripe,
};
