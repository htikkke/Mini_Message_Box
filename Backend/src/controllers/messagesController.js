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
