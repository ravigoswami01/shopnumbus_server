import express from "express";
import {
  reviewProduct,
  getFeedbackList,
} from "../controllers/reviewProductContro.js";
import authUser from "../middleweare/auth.js";
import upload from "../middleweare/multer.js";

const CostumerRouter = express.Router();

CostumerRouter.post("/feedback_user", upload.fields([
  {name:'image1',maxCount:1},
  {name:'image2',maxCount:1},
  {name:'image3',maxCount:1},
  {name:'image4',maxCount:1}
]),reviewProduct
);
CostumerRouter.get("/feedback_List",   getFeedbackList);

export default CostumerRouter;
