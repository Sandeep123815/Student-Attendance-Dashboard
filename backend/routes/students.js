const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const auth = require('../middleware/auth');

/**
 * @route   GET /api/students
 * @desc    Get all students for the logged-in teacher's class
 * @access  Private
 */
router.get('/', auth, async (req, res) => {
  try {
    const students = await Student.find({ 
      teacher: req.user.id 
    }).sort({ rollNumber: 1 });

    res.json({
      success: true,
      count: students.length,
      students
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching students'
    });
  }
});

/**
 * @route   POST /api/students
 * @desc    Add a new student (for initial setup)
 * @access  Private
 */
router.post('/', auth, async (req, res) => {
  try {
    const { name, rollNumber } = req.body;

    if (!name || !rollNumber) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name and roll number'
      });
    }

    const student = new Student({
      name,
      rollNumber,
      className: req.user.className,
      teacher: req.user.id
    });

    await student.save();

    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      student
    });
  } catch (error) {
    console.error('Error adding student:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Roll number already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error while adding student'
    });
  }
});

module.exports = router;
