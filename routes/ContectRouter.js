import  express from 'express';
import {Contact} from '../controllers/ContectControles.js';
import authUser from '../middleweare/auth.js';


const contactRouter = express.Router();
contactRouter.post('/create', authUser,Contact);

export default contactRouter;