const mongoose = require('mongoose');

/**
 * Attendance Schema - Records daily attendance for students
 * @property {ObjectId} student - Reference to the student
 * @property {Date} date - Date of attendance
 * @property {String} status - Present or Absent
 * @property {ObjectId} teacher - Reference to the teacher who marked attendance
 */
const attendanceSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['Present', 'Absent'],
    required: true
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate attendance records for same student on same date
attendanceSchema.index({ student: 1, date: 1 }, { unique: true });

// Index for faster queries by teacher and date
attendanceSchema.index({ teacher: 1, date: 1 });

module.exports = mongoose.model('Attendance', attendanceSchema);
