const Course = require('../models/Course');
const Assignment = require('../models/Assignment');
const Quiz = require('../models/Quiz');

exports.listCourses = async (req, res, next) => {
  try {
    const courses = await Course.find().populate('teacher', 'name email');
    res.json(courses);
  } catch (err) {
    next(err);
  }
};

exports.enroll = async (req, res, next) => {
  try {
    const courseId = req.params.id;
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    if (!course.students.includes(req.user._id)) {
      course.students.push(req.user._id);
      await course.save();
    }
    res.json({ message: 'Enrolled successfully' });
  } catch (err) {
    next(err);
  }
};

exports.uploadAssignment = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const { courseId } = req.body;
    const assignment = await Assignment.create({
      course: courseId,
      student: req.user._id,
      fileUrl: `/uploads/${req.file.filename}`,
      filename: req.file.filename
    });
    res.status(201).json(assignment);
  } catch (err) {
    next(err);
  }
};

exports.getProgress = async (req, res, next) => {
  try {
    // Basic progress: number of enrolled courses, assignments count, quiz scores
    const enrolledCourses = await Course.find({ students: req.user._id }).select('title');
    const assignments = await Assignment.find({ student: req.user._id });
    const quizResults = []; // For demo, collect quiz results from Quiz.results
    const quizzes = await Quiz.find({ 'results.studentId': req.user._id });
    quizzes.forEach(q => {
      q.results.forEach(r => {
        if (r.studentId.equals(req.user._id)) quizResults.push({ quizId: q._id, score: r.score });
      });
    });
    res.json({ enrolledCourses, assignments, quizResults });
  } catch (err) {
    next(err);
  }
};
