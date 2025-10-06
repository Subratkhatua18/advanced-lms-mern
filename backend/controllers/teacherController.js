const Course = require('../models/Course');
const Quiz = require('../models/Quiz');

exports.createCourse = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const course = await Course.create({ title, description, teacher: req.user._id });
    res.status(201).json(course);
  } catch (err) {
    next(err);
  }
};

exports.getMyCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ teacher: req.user._id }).populate('students', 'name email');
    res.json(courses);
  } catch (err) {
    next(err);
  }
};

exports.addMaterial = async (req, res, next) => {
  try {
    const courseId = req.params.id;
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (!course.teacher.equals(req.user._id)) return res.status(403).json({ message: 'Not authorized' });

    const material = {
      type: req.file.mimetype,
      url: `/uploads/${req.file.filename}`,
      filename: req.file.filename
    };
    course.materials.push(material);
    await course.save();
    res.json(course);
  } catch (err) {
    next(err);
  }
};

exports.createQuiz = async (req, res, next) => {
  try {
    const courseId = req.params.id;
    const { questions } = req.body; // expected array of {question, options, correctIndex}
    const quiz = await Quiz.create({ course: courseId, questions });
    res.status(201).json(quiz);
  } catch (err) {
    next(err);
  }
};

exports.getStudentsInCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id).populate('students', 'name email');
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course.students);
  } catch (err) {
    next(err);
  }
};
