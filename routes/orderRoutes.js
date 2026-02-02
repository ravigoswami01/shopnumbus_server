import express from 'express'
import { placeOrder, placeOrderStripe, placeOrderRazorpay,  allOrder, UserOrder, updateStatus,verifyStripe } from '../controllers/orderControles.js'
import authUser from '../middleweare/auth.js';
import adminAuth from '../middleweare/adminAuth.js';

const orderRouter = express.Router();
/// for admin panale 
orderRouter.post('/list', adminAuth, allOrder )
orderRouter.post('/status' , adminAuth , updateStatus)

/// paymetnt mode 
orderRouter.post('/place' ,authUser, placeOrder)
orderRouter.post('/stripe' ,authUser, placeOrderStripe)
orderRouter.post('/razorpay' ,authUser, placeOrderRazorpay )

/// user 
orderRouter.post('/userorder',authUser, UserOrder)

/// verify payment to stripe
orderRouter.post('/verifyStrip', authUser, verifyStripe);

export default orderRouter