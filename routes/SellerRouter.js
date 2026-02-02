import express from "express";
import {
  AddProduct,
  AllproductInventory,
  Listproduct,
  ListCustomer,
  registerSeller,
  SellerLogin,
  AllSellerList,
  UpdateSellerApproval,
  CustomerOrder,
  ProfileSeller,
  getRevenueStats,
  updateProfileSeller,
} from "../controllers/SellerControles.js";
import upload from "../middleweare/multer.js";
import adminAuth from "../middleweare/adminAuth.js";
import authSeller from "../middleweare/SellerAuth.js";

const SellerRouter = express.Router();

SellerRouter.post("/register", upload.single("profileImage"), registerSeller);
SellerRouter.post("/login", SellerLogin);

//for router for add product
SellerRouter.post(
  "/add_Product",
  authSeller,
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  AddProduct
);

// for watch list User
SellerRouter.get("/get_Customer	", authSeller, ListCustomer);

// for watch list for uplode product
SellerRouter.post("/list_Product", authSeller, Listproduct);

// for watch  all list product in the server

SellerRouter.get("/list_inventory_product", authSeller, AllproductInventory);

// for admin watch Seller list Router
SellerRouter.get("/Seller_list", adminAuth, AllSellerList);

/// for update Seller Status for admin side
SellerRouter.put("/Seller_approved", adminAuth, UpdateSellerApproval);

// for customer odear for Seller

SellerRouter.get("/Order_list", authSeller, CustomerOrder);

// for Seller Profile
SellerRouter.get("/Seller_Profile", authSeller, ProfileSeller);

/// for seller profile Update
SellerRouter.put(
  "/update_profileSeller",
  authSeller,
  upload.single("profileImage"),
  updateProfileSeller
);


// for seller deashboard analitics
SellerRouter.get("/Analitics", authSeller, getRevenueStats);

export default SellerRouter;
