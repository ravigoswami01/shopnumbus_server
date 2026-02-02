import express from 'express';
import{ loginUser, registerUser, adminLogin, userList, requestReturn } from '../controllers/userControlles.js';
import adminAuth from '../middleweare/adminAuth.js';
import authUser from '../middleweare/auth.js';
import { updateUserProfile, Userprofile } from '../controllers/UserProfileControles.js'
   

const userRouter = express.Router();

userRouter.post('/login', loginUser);
userRouter.post('/register', registerUser); 
userRouter.post('/admin', adminLogin);
 

/// for admin watch user List 
 userRouter.get('/user_list', adminAuth ,userList )
 userRouter.post('/user_profile',  authUser , Userprofile)
 userRouter.put('/update_profile' , authUser , updateUserProfile)
 userRouter.post('/return_product/:id' , authUser,   requestReturn)

export default userRouter;