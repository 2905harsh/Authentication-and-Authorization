const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// register controller
const registerUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    // all fields are required
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the details",
      });
    }

    // check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create a new user
    const newUser = User.create({
      username,
      email,
      password: hashedPassword,
      role: role || "user", // if role is not provided, default to 'user'
    });

    if(newUser){
      res.status(201).json({
        success: true,
        message: "User registered successfully",
        user: newUser,
      });
    }else{
      res.status(400).json({
        success: false,
        message: "Error in registering user",
      });
    }

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error in registering user",
      error: err.message,
    });
  }
};

// login controller
const loginUser = async (req, res) => {
  try {
    const {email, password } = req.body;
    // all fields are required
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the details",
      });
    }
    // check if user exists
    const user = await User.findOne({email});
    if(!user){
      return res.status(400).json({
        success: false,
        message: "User does not exist",
      });
    }

    // compare the password
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }else{
      const accessToken = jwt.sign({
        userId :user._id,
        username: user.username,
        role: user.role
      }, process.env.JWT_SECRET_KEY,{
        expiresIn: '15m' // token will expire in 15 minutes
      });
      res.status(200).json({
        success: true,
        message: "User logged in successfully",
        accessToken
      })
    }


  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error in login user",
      error: err.message,
    });
  }
};
module.exports = { registerUser, loginUser };
