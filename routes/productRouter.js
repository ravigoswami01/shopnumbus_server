import express from 'express';
import {  listProduct,addProduct, removeProduct, singleProduct,updateInventory } from '../controllers/productControle.js';
import upload from '../middleweare/multer.js';
import adminAuth from '../middleweare/adminAuth.js';
 
const productrouter = express.Router();

productrouter.post('/add', adminAuth, upload.fields([
  {name:'image1',maxCount:1},
  {name:'image2',maxCount:1},
  {name:'image3',maxCount:1},
  {name:'image4',maxCount:1}
]), addProduct);
productrouter.get('/list',listProduct);    
productrouter.post('/delete', adminAuth, removeProduct);
productrouter.get('/single',adminAuth,  singleProduct);
productrouter.post('/update-inventory', updateInventory);


export default productrouter