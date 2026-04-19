const Task = require("../models/Task");
const { ApiError } = require("../middleware/errorMiddleware");

// GET ALL
exports.getTasks = async (req, res, next) => {
  const tasks = await Task.find();
  res.json(tasks);
};

// CREATE
exports.createTask = async (req, res, next) => {
  const task = await Task.create(req.body);
  res.status(201).json(task);
};

// DELETE
exports.deleteTask = async (req, res, next) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return next(new ApiError("Task not found", 404));
  }

  await task.deleteOne();
  res.json({ message: "Deleted successfully" });
};