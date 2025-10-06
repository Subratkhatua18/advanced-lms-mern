const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');
const multer = require('multer');
const path = require('path');
const {
  createCourse,
  getMyCourses,
  addMaterial,
  createQuiz,
  getStudentsInCourse
} = require('../controllers/teacherController');

// Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

router.use(authMiddleware, authorizeRoles('teacher'));

router.post('/courses', createCourse);
router.get('/mycourses', getMyCourses);
router.post('/courses/:id/material', upload.single('file'), addMaterial);
router.post('/courses/:id/quiz', createQuiz);
router.get('/courses/:id/students', getStudentsInCourse);

module.exports = router;
