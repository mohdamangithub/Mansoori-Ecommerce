import UserModel from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//Create JWT TOKEN
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

//Route for User Register
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // ✅ Step 1: Check missing fields
    if (!name || !email || !password)
      return res.json({
        success: false,
        message: "Please provide name, email, and password",
      });

    // ✅ Step 2: Check if user already exists
    const userExists = await UserModel.findOne({ email });
    if (userExists)
      return res.json({ success: false, message: "User already exists" });

    // ✅ Step 3: Validating email format & strong password
    if (!validator.isEmail(email))
      return res.json({
        success: false,
        message: "Please enter a valid email",
      });
    if (password.length < 8)
      return res.json({
        success: false,
        message: "Please enter a strong password",
      });

    // ✅ Step 4: Hashing User Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // ✅ Step 5: Create new user
    const newUser = new UserModel({ name, email, password: hashedPassword });
    const user = await newUser.save();

    // ✅ Step 6: Generate JWT Token
    const token = createToken(user._id);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: user.name
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//Route for User Login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    // ✅ Step 1: Check missing fields
    if (!email || !password)
      return res.json({
        success: false,
        message: "Please provide email, and password",
      });

    // ✅ Step 2: Validating email
    if (!validator.isEmail(email))
      return res.json({
        success: false,
        message: "Please enter a valid email",
      });

    // ✅ Step 3: Check user exists or not
    const user = await UserModel.findOne({ email });
    if (!user)
      return res.status(404).json({ success: false, message: "User does'nt exists" });

    // ✅ Step 4: Password Checked
    const isPasswordMatched = await bcrypt.compare(password, user.password);
    if (!isPasswordMatched)
      return res.json({ success: false, message: "Invalid Crendentials" });

    // ✅ Step 5: Generate JWT Token
    const token = createToken(user._id);

    res.status(200).json({
      success: true,
      message: "User Logged In successfully",
      token,
      user: user.name
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

  const getMyProfile = async (req, res) => {
    const user = await UserModel.findById(req.body.userId)

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      success: true,
      username: user.name,
    });
  };

//Route for Admin Login
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(email + password, process.env.JWT_SECRET);
      res.status(200).json({ success: true, token });
    } else {
      res.status(400).json({ success: false, message: "Invalid Crendentials" });
    }
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export { registerUser, loginUser, getMyProfile, adminLogin };
