import { Message } from "../models/message.model.js";
import { Conversation } from "../models/conversation.model.js";

export const sendMessage = async (req, res) => {
  try {
    const senderId = req.id;
    const { receiverId, message } = req.body;

    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, receiverId],
      });
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      message,
      conversationId: conversation._id,
    });

    conversation.lastMessage = message;
    await conversation.save();

    return res.status(201).json({
      success: true,
      newMessage,
    });

  } catch (error) {
    console.log(error);
  }
};

export const getMessages = async (req, res) => {
  try {
    const senderId = req.id;
    const receiverId = req.params.receiverId;

    const conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    });

    if (!conversation) {
      return res.status(200).json({
        success: true,
        messages: [],
      });
    }

    const messages = await Message.find({
      conversationId: conversation._id,
    });

    return res.status(200).json({
      success: true,
      messages,
    });

  } catch (error) {
    console.log(error);
  }
};