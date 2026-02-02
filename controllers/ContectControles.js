 import ContactModel from "../models/ContectModel.js";
import validator from "validator";
import {sendPromotionEmail} from '../service/nodemoneMail.js'
 

// Contact handler function
export const Contact = async (req, res) => {
  const { name, email, message, userId } = req.body;

  if (!email || !message || !name) {
    return res.status(400).json({
      success: false,
      message: "Name, email, and message are required",
    });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  try {
    const existingContact = await ContactModel.findOne({ email });
    if (existingContact) {
      return res.status(409).json({
        success: false,
        message: "This email has already been used to contact us",
      });
    }

    const newContact = new ContactModel({ name, email, message });
    await newContact.save();
    await sendPromotionEmail(email, name);

    res.status(201).json({
      success: true,
      message: "Contact created successfully",
    });
  } catch (error) {
    console.error("Error saving contact:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export default { Contact };