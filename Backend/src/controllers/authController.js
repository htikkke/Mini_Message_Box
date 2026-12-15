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
// Log-In
const LogIn = async (req, res) => {
  try {
    const { identifier, password } = req.body;
    if (!identifier || !password) {
      return res.status(400).json({
        message: "Username or Email and Password are required!",
      });
    }

    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: identifier }, { username: identifier }],
      },
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid User!",
      });
    }

    const isMatched = await bcrypt.compare(password, user.password);

    if (!isMatched) {
      return res.status(401).json({
        message: "Login informations are not matched!",
      });
    }
    // token
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login Successful!",
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login-Error:", error);
    return res.status(500).json({
      message: "Failed to Login!",
    });
  }
};
const LogOut = async (req, res) => {
  res.clearCookie("token");
  return res.status(200).json({
    message: "Logged Out Successfully!",
  });
};

module.exports = {
  Register,
  LogIn,
  LogOut,
};
