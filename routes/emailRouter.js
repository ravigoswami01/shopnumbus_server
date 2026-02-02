import express from "express";
import sendPromotionEmail from "../service/nodemoneMail.js";

 
const EmailRouter = express.Router();

EmailRouter.post("/send-email", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res
      .status(400)
      .json({ success: false, message: "Email is required" });
  }

  try {
    await sendPromotionEmail(email);
    res.status(200).json({ success: true, message: "Promotional email sent" });
  } catch (err) {
    res
      .status(500)
      .json({
        success: false,
        message: "Failed to send email",
        error: err.message,
      });
  }
});

export default EmailRouter;
