import express from 'express'
import  {addToCart , updateCart , getUserCart} from '../controllers/cardControles.js    '
import authUser from '../middleweare/auth.js';
import { Userprofile } from "../controllers/UserProfileControles.js"
 
const cartRouter = express.Router();

cartRouter.post('/get' ,authUser, getUserCart)
cartRouter.post('/add' , authUser, addToCart)
cartRouter.post('/update' ,authUser, updateCart)
cartRouter.get('/profile',authUser,  Userprofile )


export default cartRouter