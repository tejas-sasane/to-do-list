const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');
const verify = require('../middleware/verifyToken');

router.post('/', verify, async (req, res) => {
  const newFeedback = new Feedback({
    username: req.body.username,
    message: req.body.message
  });
  try {
    const savedFeedback = await newFeedback.save();
    res.status(200).json(savedFeedback);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;