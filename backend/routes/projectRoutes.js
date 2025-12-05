const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post(
  "/",
  authMiddleware,
  authorizeRoles("admin", "manager"),
  async (req, res) => {
    try {
      const { title, description } = req.body;

      if (!title) {
        return res.status(400).json({ message: "Title is required" });
      }

      const project = await Project.create({
        title,
        description,
        createdBy: req.user._id,
      });

      res.status(201).json({
        message: "Project created",
        project,
      });
    } catch (error) {
      console.error("Create project error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

router.get(
  "/",
  authMiddleware,
  authorizeRoles("admin", "manager", "user"),
  async (req, res) => {
    try {
      const projects = await Project.find().populate(
        "createdBy",
        "name email role"
      );
      res.json({ projects });
    } catch (error) {
      console.error("Get projects error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("manager"),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description } = req.body;

      const project = await Project.findById(id);

      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }

      if (title !== undefined) project.title = title;
      if (description !== undefined) project.description = description;

      const updated = await project.save();

      res.json({ message: "Project updated", project: updated });
    } catch (error) {
      console.error("Update project error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  async (req, res) => {
    try {
      const { id } = req.params;

      const project = await Project.findById(id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }

      await project.deleteOne();

      res.json({ message: "Project deleted successfully" });
    } catch (error) {
      console.error("Delete project error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
