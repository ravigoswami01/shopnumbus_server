import Message from "../models/MessageModel.js";

export const createMessage = async (req, res) => {
  try {
    const senderId = req.headers['senderid'] || req.headers['SenderId'];
    const receiverId = req.headers['receiverid'] || req.headers['ReceiverId'];
    const { message, senderRole } = req.body;

    // Scenario 1: Create a new message
    if (message && senderId && receiverId && senderRole) {
      const newMessage = new Message({
        senderId,
        receiverId,
        message,
        senderRole,
      });

      await newMessage.save();
      return res.status(201).json(newMessage);
    }

    // Scenario 2: Fetch messages by receiverId
    if (receiverId && !message) {
      const messages = await Message.find({ receiverId });
      return res.status(200).json(messages);
    }

    // If neither scenario matches
    return res.status(400).json({ error: 'Invalid request. Missing required fields.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

 export const getMessages = async (req, res) => {
  try {
    const { senderId, receiverId } = req.query;
    const messages = await Message.find({
      $or: [
        { senderId, receiverId },
        { senderId: receiverId, receiverId: senderId },
      ],
    }).sort({ timestamp: 1 });
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Mark messages as seen
export const markMessagesAsSeen = async (req, res) => {
  try {
    const { senderId, receiverId } = req.body;
    await Message.updateMany(
      { senderId, receiverId, isSeen: false },
      { $set: { isSeen: true } }
    );
    res.status(200).json({ message: "Messages marked as seen" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
