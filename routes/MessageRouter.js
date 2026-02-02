import express from "express";
import { createMessage, getMessages, markMessagesAsSeen } from "../controllers/MessageController.js";
import authSeller from "../middleweare/SellerAuth.js";
import adminAuth from "../middleweare/adminAuth.js";

const Massagerouter = express.Router();

 Massagerouter.post("/Send",authSeller,adminAuth, createMessage);

 Massagerouter.get("/",authSeller,adminAuth, getMessages);

 Massagerouter.patch("/seen",authSeller,adminAuth, markMessagesAsSeen);

export default Massagerouter;
