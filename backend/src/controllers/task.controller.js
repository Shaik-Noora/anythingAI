const Task = require("../models/Task");
const { createTaskSchema } = require("../validators/task.validator");
const mongoose = require("mongoose");

/**
 * CREATE TASK
 */
exports.createTask = async (req, res, next) => {
  try {
    const { error } = createTaskSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.message });

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      createdBy: req.user.id
    });

    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

/**
 * GET TASKS
 * user → own tasks
 * admin → all tasks
 */
exports.getTasks = async (req, res, next) => {
  try {
    const filter =
      req.user.role === "admin"
        ? {}
        : { createdBy: req.user.id };

    const tasks = await Task.find(filter).populate("createdBy", "email role");
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

/**
 * UPDATE TASK
 */


exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (
      req.user.role !== "admin" &&
      task.createdBy.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;

    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update failed" });
  }
};




/**
 * DELETE TASK
 */
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (
      req.user.role !== "admin" &&
      task.createdBy.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    await task.deleteOne();
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
};
