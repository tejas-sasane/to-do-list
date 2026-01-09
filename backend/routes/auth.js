const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fetchuser = require('../middleware/fetchuser');

// ROUTE 1: REGISTER
router.post('/register', async (req, res) => {
  try {
    let user = await User.findOne({ email: req.body.email });
    if (user) {
      return res.status(400).json("User with this email already exists");
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    user = new User({
      username: req.body.username,
      email: req.body.email,
      password: hashedPassword,
    });

    const savedUser = await user.save();
    res.status(200).json(savedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
});

// ROUTE 2: LOGIN
router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    // SPECIFIC ERROR MESSAGE HERE:
    if (!user) return res.status(404).json("No user exists with this email");

    const validPassword = await bcrypt.compare(req.body.password, user.password);
    // SPECIFIC ERROR MESSAGE HERE:
    if (!validPassword) return res.status(400).json("Incorrect password");

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    const { password, ...others } = user._doc;
    res.status(200).json({ ...others, token });
  } catch (err) {
    res.status(500).json(err);
  }
});

// ROUTE 3: GET USER
router.get('/getuser', fetchuser, async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).select("-password");
    res.send(user);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error");
  }
});

// ROUTE 4: UPDATE USER (Email & Password Only)
router.put('/updateuser', fetchuser, async (req, res) => {
  const { email, password } = req.body; // Removed username from destructuring

  const newUserData = {};
  // Only allow email updates
  if (email) newUserData.email = email;
  
  // Only update password if provided
  if (password && password.length > 0) {
    const salt = await bcrypt.genSalt(10);
    newUserData.password = await bcrypt.hash(password, salt);
  }

  try {
    let user = await User.findById(req.user.id);
    if (!user) { return res.status(404).send("Not Found"); }

    // Update the user
    user = await User.findByIdAndUpdate(req.user.id, { $set: newUserData }, { new: true });
    
    res.json({ email: user.email });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error");
  }
});

module.exports = router;