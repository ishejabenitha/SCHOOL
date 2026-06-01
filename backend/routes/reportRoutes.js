const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Course = require('../models/Course');

router.get('/', async (req, res) => {
  try {
    const students = await Student.find().sort({ studentMarks: -1 }).lean();
    const courses = await Course.find().lean();
    const totalStudents = students.length;
    const totalCourses = courses.length;
    const avgMarks = totalStudents > 0
      ? Math.round((students.reduce((s, st) => s + st.studentMarks, 0) / totalStudents) * 100) / 100
      : 0;
    const passed = students.filter((s) => s.studentMarks >= 40).length;
    const failed = totalStudents - passed;

    res.json({ students, courses, totalStudents, totalCourses, avgMarks, passed, failed });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
