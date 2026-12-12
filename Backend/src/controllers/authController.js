const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../lib/prisma");

// Register-new-user
const Register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "All fields are required!",
      });
    }

    const existuser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    if (existuser) {
      return res.status(409).json({
        message: "Email or username already exists!",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashPassword,
      },
      select: {
        id: true,
        email: true,
        username: true,
      },
    });

    return res.status(201).json({
      message: "Registered Successfully!",
      user,
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({
      message: "Failed to register user.",
    });
  }
};
