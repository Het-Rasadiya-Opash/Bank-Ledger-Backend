const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const { sendRegistrationEmail } = require("../services/email.service");
const tokenBlackListModel = require("../models/tokenBlackList.model");
/**
 * - user register controller
 * - POST /api/auth/register
 */
async function userRegisterController(req, res) {
  const { email, name, password } = req.body;

  const isExists = await userModel.findOne({ email });

  if (isExists) {
    return res.status(422).json({
      success: false,
      message: "User already exists with email",
      status: "failed",
    });
  }

  const user = await userModel.create({
    email,
    name,
    password,
  });

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });
  res.cookie("token", token);

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    status: "success",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
    token,
  });
  await sendRegistrationEmail(user.email, user.name);
}

/**
 * - user login controller
 * - POST /api/auth/login
 */
async function userLoginController(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select("+password");

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials",
      status: "failed",
    });
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials",
      status: "failed",
    });
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });
  res.cookie("token", token);

  res.status(200).json({
    success: true,
    message: "User loggedin successfully",
    status: "success",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
    token,
  });
}

async function logoutController(req, res) {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(400).json({
      message: "Logged out ",
    });
  }
  res.cookie("token", "");
  await tokenBlackListModel.create({
    token: token,
  });
  res.clearCookie("token");
  res.status(200).json({
    message: "Logged out successfully",
  });
}

module.exports = {
  userRegisterController,
  logoutController,
  userLoginController,
};
