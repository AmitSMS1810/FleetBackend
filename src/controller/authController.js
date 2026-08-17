const admin = require("firebase-admin");
const { getAuth } = require("firebase-admin/auth");
const User = require("../models/userModel");
const generateToken = require("../utils/generateToken");

const register = async (req, res) => {
  try {
    const { idToken, name = "", email = "" } = req.body;

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: "Firebase ID Token is required",
      });
    }

    const auth = getAuth(admin.getApp());
    const decodedToken = await auth.verifyIdToken(idToken);

    const firebaseUid = decodedToken.uid;
    const phone = decodedToken.phone_number;

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: "Phone number not found",
      });
    }

    let user = await User.findOne({ phone });

    if (user) {
      return res.status(200).json({
        success: true,
        message: "User already exists",
        isNewUser: false,
        token: generateToken(user._id),
        user,
      });
    }

    user = await User.create({
      phone,
      firebaseUid,
      name,
      email,
    });

    return res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      isNewUser: true,
      token: generateToken(user._id),
      user,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { idToken, name = "", email = "" } = req.body;

    // Check token
    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: "Firebase ID Token is required",
      });
    }

    // Verify Firebase Token
    const auth = getAuth(admin.getApp());
    const decodedToken = await auth.verifyIdToken(idToken);

    const firebaseUid = decodedToken.uid;
    const phone = decodedToken.phone_number;

    if (!phone) {
      return res.status(400).json({
        success: false,
        message: "Phone number not found",
      });
    }

    // Check Existing User
    let user = await User.findOne({ phone });

    let isNewUser = false;

    // Auto Register
    if (!user) {
      user = await User.create({
        phone,
        firebaseUid,
        name,
        email,
      });

      isNewUser = true;
    }

    // Generate JWT
    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: isNewUser
        ? "User Registered Successfully"
        : "Login Successfully",

      isNewUser,

      token,

      user,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  login,
  register,
};