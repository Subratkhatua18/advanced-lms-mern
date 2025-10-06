require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Course = require('../models/Course');
const bcrypt = require('bcryptjs');

const seed = async () => {
  try {
    await connectDB();
    await User.deleteMany({});
    await Course.deleteMany({});

    const salt = await bcrypt.genSalt(10);
    const adminPass = await bcrypt.hash('admin123', salt);
    const teacherPass = await bcrypt.hash('teacher123', salt);
    const studentPass = await bcrypt.hash('student123', salt);

    const admin = await User.create({ name: 'Admin User', email: 'admin@example.com', password: adminPass, role: 'admin' });
    const teacher = await User.create({ name: 'Teacher One', email: 'teacher@example.com', password: teacherPass, role: 'teacher' });
    const student1 = await User.create({ name: 'Student One', email: 'student1@example.com', password: studentPass, role: 'student' });
    const student2 = await User.create({ name: 'Student Two', email: 'student2@example.com', password: studentPass, role: 'student' });

    const course = await Course.create({
      title: 'React Basics',
      description: 'Introductory course to React',
      teacher: teacher._id,
      materials: [],
      students: [student1._id]
    });

    console.log('Seed complete. Accounts:');
    console.log('Admin: admin@example.com / admin123');
    console.log('Teacher: teacher@example.com / teacher123');
    console.log('Student: student1@example.com / student123');
    console.log('Student: student2@example.com / student123');

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
