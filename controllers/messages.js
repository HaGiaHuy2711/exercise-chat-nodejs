const Message = require("../schemas/message");

exports.getMessagesByUserId = async (req, res) => {
  try {
const currentUserId =
  req.user?._id || req.query.currentUserId || req.body.currentUserId;    const { userID } = req.params;

    if (!currentUserId) {
      return res.status(400).json({
        message: "Thiếu currentUserId",
      });
    }

    if (!userID) {
      return res.status(400).json({
        message: "Thiếu userID",
      });
    }

    const messages = await Message.find({
      $or: [
        { from: currentUserId, to: userID },
        { from: userID, to: currentUserId },
      ],
    }).sort({ createdAt: 1 });

    return res.status(200).json({
      message: "Lấy danh sách tin nhắn thành công",
      data: messages,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi server",
      error: error.message,
    });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const currentUserId = req.user?._id || req.body.currentUserId;
    const { userID } = req.params;
    const { type, text } = req.body;

    if (!currentUserId) {
      return res.status(400).json({
        message: "Thiếu currentUserId",
      });
    }

    if (!userID) {
      return res.status(400).json({
        message: "Thiếu userID",
      });
    }

    if (!type || !["text", "file"].includes(type)) {
      return res.status(400).json({
        message: "type phải là 'text' hoặc 'file'",
      });
    }

    if (!text) {
      return res.status(400).json({
        message: "Thiếu nội dung text hoặc đường dẫn file",
      });
    }

    const newMessage = await Message.create({
      from: currentUserId,
      to: userID,
      messageContent: {
        type,
        text,
      },
    });

    return res.status(201).json({
      message: "Gửi tin nhắn thành công",
      data: newMessage,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi server",
      error: error.message,
    });
  }
};

exports.getLastMessages = async (req, res) => {
  try {
    const currentUserId = req.user?._id || req.body.currentUserId;

    if (!currentUserId) {
      return res.status(400).json({
        message: "Thiếu currentUserId",
      });
    }

    const messages = await Message.find({
      $or: [{ from: currentUserId }, { to: currentUserId }],
    }).sort({ createdAt: -1 });

    const lastMessagesMap = new Map();

    messages.forEach((message) => {
      const otherUserId =
        message.from.toString() === currentUserId.toString()
          ? message.to.toString()
          : message.from.toString();

      if (!lastMessagesMap.has(otherUserId)) {
        lastMessagesMap.set(otherUserId, message);
      }
    });

    return res.status(200).json({
      message: "Lấy tin nhắn cuối cùng của mỗi cuộc trò chuyện thành công",
      data: Array.from(lastMessagesMap.values()),
    });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi server",
      error: error.message,
    });
  }
};