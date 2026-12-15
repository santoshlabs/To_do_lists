import express from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";

const router = express.Router();

const validateId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID"
    });
  }
  next();
};

const validateTaskData = (req, res, next) => {
  const { title, description, isCompleted, dueDate } = req.body;

  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    return res.status(400).json({
      success: false,
      message: "Title must be a non-empty string"
    });
  }

  if (typeof title === "string" && title.trim().length > 100) {
    return res.status(400).json({
      success: false,
      message: "Title cannot exceed 100 characters"
    });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({
      success: false,
      message: "Description must be a string"
    });
  }

  if (isCompleted !== undefined && typeof isCompleted !== "boolean") {
    return res.status(400).json({
      success: false,
      message: "isCompleted must be a boolean"
    });
  }

  if (
    dueDate !== undefined &&
    dueDate !== null &&
    (typeof dueDate !== "string" ||
      !dueDate.trim() ||
      !Number.isFinite(Date.parse(dueDate)))
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid dueDate"
    });
  }

  next();
};

// Create a task
router.post("/", validateTaskData, async (req, res, next) => {
  try {
    if (typeof req.body.title !== "string" || !req.body.title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required"
      });
    }

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      isCompleted: req.body.isCompleted,
      dueDate: req.body.dueDate
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
});

// Get all tasks, optionally filter by completion status
router.get("/", async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.completed !== undefined) {
      if (!["true", "false"].includes(req.query.completed)) {
        return res.status(400).json({
          success: false,
          message: "completed must be true or false"
        });
      }
      filter.isCompleted = req.query.completed === "true";
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
});

// Get one task
router.get("/:id", validateId, async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

// Update supplied task fields
router.put("/:id", validateId, validateTaskData, async (req, res, next) => {
  try {
    const allowedFields = ["title", "description", "isCompleted", "dueDate"];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one valid field to update"
      });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
});

// Delete a task
router.delete("/:id", validateId, async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    next(error);
  }
});

export default router;
