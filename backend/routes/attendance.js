const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const Student = require('../models/Student');
const auth = require('../middleware/auth');

/**
 * @route   POST /api/attendance
 * @desc    Submit attendance for multiple students
 * @access  Private
 */
router.post('/', auth, async (req, res) => {
  try {
    const { attendanceRecords, date } = req.body;

    if (!attendanceRecords || !Array.isArray(attendanceRecords)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide attendance records as an array'
      });
    }

    const attendanceDate = date ? new Date(date) : new Date();
    // Set time to start of day for consistency
    attendanceDate.setHours(0, 0, 0, 0);

    // Delete existing attendance for this date (to allow updates)
    const studentIds = attendanceRecords.map(record => record.studentId);
    await Attendance.deleteMany({
      student: { $in: studentIds },
      date: attendanceDate,
      teacher: req.user.id
    });

    // Create new attendance records
    const attendanceData = attendanceRecords.map(record => ({
      student: record.studentId,
      status: record.status,
      date: attendanceDate,
      teacher: req.user.id
    }));

    const savedAttendance = await Attendance.insertMany(attendanceData);

    res.status(201).json({
      success: true,
      message: 'Attendance submitted successfully',
      count: savedAttendance.length,
      attendance: savedAttendance
    });
  } catch (error) {
    console.error('Error submitting attendance:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while submitting attendance'
    });
  }
});

/**
 * @route   GET /api/attendance/summary
 * @desc    Get attendance summary with percentages
 * @access  Private
 */
router.get('/summary', auth, async (req, res) => {
  try {
    // Get all students for this teacher
    const students = await Student.find({ teacher: req.user.id });
    const studentIds = students.map(s => s._id);

    // Get all attendance records for these students
    const attendanceRecords = await Attendance.find({
      student: { $in: studentIds },
      teacher: req.user.id
    }).populate('student', 'name rollNumber');

    // Calculate statistics
    const totalRecords = attendanceRecords.length;
    const presentCount = attendanceRecords.filter(r => r.status === 'Present').length;
    const absentCount = attendanceRecords.filter(r => r.status === 'Absent').length;

    // Calculate per-student statistics
    const studentStats = students.map(student => {
      const studentAttendance = attendanceRecords.filter(
        r => r.student._id.toString() === student._id.toString()
      );
      
      const total = studentAttendance.length;
      const present = studentAttendance.filter(r => r.status === 'Present').length;
      const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : 0;

      return {
        studentId: student._id,
        name: student.name,
        rollNumber: student.rollNumber,
        totalDays: total,
        presentDays: present,
        absentDays: total - present,
        percentage: parseFloat(percentage)
      };
    });

    // Calculate daily statistics
    const dailyStats = {};
    attendanceRecords.forEach(record => {
      const dateKey = record.date.toISOString().split('T')[0];
      if (!dailyStats[dateKey]) {
        dailyStats[dateKey] = { date: dateKey, present: 0, absent: 0 };
      }
      if (record.status === 'Present') {
        dailyStats[dateKey].present++;
      } else {
        dailyStats[dateKey].absent++;
      }
    });

    const dailyData = Object.values(dailyStats).sort((a, b) => 
      new Date(a.date) - new Date(b.date)
    );

    res.json({
      success: true,
      summary: {
        totalStudents: students.length,
        totalRecords,
        presentCount,
        absentCount,
        overallPercentage: totalRecords > 0 
          ? ((presentCount / totalRecords) * 100).toFixed(2) 
          : 0
      },
      studentStats,
      dailyData
    });
  } catch (error) {
    console.error('Error fetching attendance summary:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching attendance summary'
    });
  }
});

/**
 * @route   GET /api/attendance/date/:date
 * @desc    Get attendance for a specific date
 * @access  Private
 */
router.get('/date/:date', auth, async (req, res) => {
  try {
    const date = new Date(req.params.date);
    date.setHours(0, 0, 0, 0);

    const attendance = await Attendance.find({
      teacher: req.user.id,
      date
    }).populate('student', 'name rollNumber');

    res.json({
      success: true,
      date: date.toISOString().split('T')[0],
      count: attendance.length,
      attendance
    });
  } catch (error) {
    console.error('Error fetching attendance by date:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching attendance'
    });
  }
});

module.exports = router;
