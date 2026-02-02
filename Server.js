import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import connectDB from "./config/index.js";
import cloudinary from "./config/Cloudnary.js"; 
import userRouter from "./routes/UserRouter.js";
import productrouter from "./routes/productRouter.js";
import cartRouter from "./routes/cardRouter.js";
import orderRouter from "./routes/orderRoutes.js";
import CostumerRouter from "./routes/CostumeRouter.js";
import SellerRouter from "./routes/SellerRouter.js";
import contactRouter from "./routes/ContectRouter.js";
import EmailRouter from "./routes/emailRouter.js";
import {initSocket} from "./config/socket.js"
import Massagerouter from "./routes/MessageRouter.js";
 
const app = express();
const port = process.env.PORT || 3000;
 
connectDB();
 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());


app.get("/", (req, res) => {
  res.send("Welcome to the Server!");
});

app.use("/api/users", userRouter);
app.use("/api/product", productrouter);
app.use("/api/card", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/Costomer", CostumerRouter)
app.use("/api/Seller" , SellerRouter)
app.use("/api/contact", contactRouter);
app.use("/api/user" , EmailRouter)
app.use("/api/Chat" , Massagerouter)
 

const server = app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

initSocket(server);