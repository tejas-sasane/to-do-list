const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const verify = require('../middleware/verifyToken');

// 1. CREATE A TASK
router.post('/', verify, async (req, res) => {
  const newTask = new Task({
    title: req.body.title,
    description: req.body.description,
    user: req.user.id // Taken from the verified token
  });
  try {
    const savedTask = await newTask.save();
    res.status(200).json(savedTask);
  } catch (err) {
    res.status(500).json(err);
  }
});

// 2. GET ALL TASKS FOR LOGGED-IN USER
router.get('/', verify, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
});

// 3. DELETE A TASK
router.delete('/:id', verify, async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json("Task deleted");
  } catch (err) {
    res.status(500).json(err);
  }
});

// UPDATE A TASK
router.put('/:id', verify, async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true } // This returns the modified document rather than the original
    );
    res.status(200).json(updatedTask);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;