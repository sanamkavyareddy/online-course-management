const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

/* CREATE course */
router.post("/", async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* READ all courses */
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

/* READ course by ID (always return array) */
router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.json(course ? [course] : []);
});

/* UPDATE course */
router.put("/:id", async (req, res) => {
  const updatedCourse = await Course.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedCourse);
});

/* DELETE course */
router.delete("/:id", async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: "Course deleted" });
});

module.exports = router;
