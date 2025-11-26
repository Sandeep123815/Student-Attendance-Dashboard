require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Student = require('./models/Student');
const Attendance = require('./models/Attendance');

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Student.deleteMany({});
    await Attendance.deleteMany({});
    console.log('Cleared existing data');

    // Create a teacher
    const teacher = new User({
      name: 'John Doe',
      email: 'teacher@school.com',
      password: 'password123',
      className: '10-A'
    });
    await teacher.save();
    console.log('Teacher created:', teacher.email);

    // Create students
    const studentNames = [
      'Alice Johnson',
      'Bob Smith',
      'Charlie Brown',
      'Diana Prince',
      'Ethan Hunt',
      'Fiona Apple',
      'George Wilson',
      'Hannah Montana',
      'Ian Malcolm',
      'Julia Roberts'
    ];

    const students = [];
    for (let i = 0; i < studentNames.length; i++) {
      const student = new Student({
        name: studentNames[i],
        rollNumber: String(i + 1).padStart(3, '0'),
        className: teacher.className,
        teacher: teacher._id
      });
      await student.save();
      students.push(student);
    }
    console.log(`Created ${students.length} students`);

    // Create sample attendance records for the past 5 days
    const today = new Date();
    for (let dayOffset = 0; dayOffset < 5; dayOffset++) {
      const date = new Date(today);
      date.setDate(date.getDate() - dayOffset);
      date.setHours(0, 0, 0, 0);

      for (const student of students) {
        // Randomly mark students as present (80% chance)
        const isPresent = Math.random() > 0.2;
        
        const attendance = new Attendance({
          student: student._id,
          date: date,
          status: isPresent ? 'Present' : 'Absent',
          teacher: teacher._id
        });
        await attendance.save();
      }
    }
    console.log('Created sample attendance records for past 5 days');

    console.log('\n✅ Seed data created successfully!');
    console.log('\nLogin Credentials:');
    console.log('Email: teacher@school.com');
    console.log('Password: password123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
