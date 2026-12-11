const prisma = require("../lib/prisma");

// get all messages
const getAllMessages = async (req, res) => {
  try {
    const messages = await prisma.message.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });
    return res.status(200).json(messages);
  } catch (error) {
    console.error("getAllMessages error:", error);
    return res.status(500).json({
      message: "Failed to fetch messages.",
    });
  }
};
// create new message
const createNewMessage = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({
        message: "Message content is required!",
      });
    }

    const message = await prisma.message.create({
      data: {
        content: content.trim(),
        userId: req.user.id,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });

    return res.status(201).json(message);
  } catch (error) {
    console.error("createNewMessage error:", error);
    return res.status(500).json({
      message: "Failed to create new message.",
    });
  }
};
