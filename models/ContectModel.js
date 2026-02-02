import mongoose, { Schema } from "mongoose";


const ContectSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    },
    message: {
    type: String,
    required: true,
    trim: true
    },
     date: {
    type: Date,
    default: Date.now,
  },

})

const ContactModel = mongoose.model("Contact", ContectSchema);
export default ContactModel;