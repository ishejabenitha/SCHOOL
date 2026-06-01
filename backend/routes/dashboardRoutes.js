const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Student = require('../models/Student');
const Course = require('../models/Course');

router.get('/', protect, async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalCourses = await Course.countDocuments();
    const avgMarks = await Student.aggregate([
      { $group: { _id: null, avg: { $avg: '$studentMarks' } } }
    ]);
    const topStudent = await Student.findOne().sort({ studentMarks: -1 }).lean();

    res.json({
      totalStudents,
      totalCourses,
      averageMarks: avgMarks.length > 0 ? Math.round(avgMarks[0].avg * 100) / 100 : 0,
      topStudent: topStudent ? topStudent.studentName : null
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
