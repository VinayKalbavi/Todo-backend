const User = require("../models/User")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();


//Register
exports.register = async (req, res) => {
  try{
    const {email, password} = req.body;

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({
      email, 
      password: hashed
    });

    await user.save();

    res.json({ message: "User Registered"});
  } catch(err) {
    res.status(500).json({message: "ERROR registering user"})
  }
};

//LOGIN
exports.login = async (req, res) => {
  try{
    const {email, password} = req.body;

    const user =  await User.findOne({ email});

    if(!user){
      return res.status(400).json({ message: "User not found"});
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
      return res.status(400).json({message: "Wrong password"});
    }

    const token = jwt.sign(
      { id: user._id},
      process.env.JWT_SECRET,
      { expiresIn: "1h"}
    );

    res.json({token})

  }catch(err){
    res.status(500).json({message: "Login error"})
  }
}