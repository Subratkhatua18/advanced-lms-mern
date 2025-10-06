const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: String,
  options: [String],
  correctIndex: Number
});

const quizSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  questions: [questionSchema],
  results: [{ studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, score: Number }]
});

module.exports = mongoose.model('Quiz', quizSchema);
