const User = require('../model/users')
const asyncHandler = require('express-async-handler')
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const SignUp = asyncHandler(async (req, res) => {
    const {nom,email, password} = req.body;
    const takenEmail = await User.findOne({ email });
  
    if ( takenEmail) {
      return res.status(200).json({ message: "Email has already been taken" });
    } else {
  
      //* Hash Password
      const hashedPassword = await bcrypt.hash(password, 10)
      //* Create User
      const user = await User.create(
        {
        nom,
        email,
        password: hashedPassword
        }
      );
  
      if (user) {
        res.status(201).json({
          user:user})
      } else {
        res.status(200)
        throw new Error('Invalid user data')
      }
    }
  });

//* Login
const Login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
  
    // Check for user email
    const user = await User.findOne({ email });
  
    if (!user) {
      return res.json({
        message: "Invalid Email"
      });
    }
  
    if (await bcrypt.compare(password, user.password)) {
      const token = generateToken(user._id);
  
      user.remember_token = token;
      await user.save();
  
      res.json({
        user: user,
        token:token
      });
    } else {
      return res.json({
        message: "Invalid Password"
      });
    }
  });
  
  

  //* Generate token
const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {
      expiresIn: "3h",
    })
  }


//* update password
const updatePassword = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { oldPassword, newPassword } = req.body;
  
    const user = await User.findOne({_id:id});
  
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
  
    const isPasswordValid = await bcrypt.compare(oldPassword, user.password);
    if (!isPasswordValid) {
      return res.status(200).json({ message: 'Invalid old password' });
    }
  
    const hashedPassword = await bcrypt.hash(newPassword, 10);
  
    user.password = hashedPassword;
    await User.updateOne({_id:id},{$set:{password:hashedPassword}});
  
    res.json({ message: 'Password updated successfully' });
  });

  //todo : reset password by email using nodemailer 
  module.exports = {
    SignUp,
    Login,
    updatePassword
  }