const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');
const multer = require('multer');
const path = require('path');
const {
  listCourses,
  enroll,
  uploadAssignment,
  getProgress
} = require('../controllers/studentController');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

router.use(authMiddleware, authorizeRoles('student'));

router.get('/courses', listCourses);
router.post('/enroll/:id', enroll);
router.post('/assignment/upload', upload.single('file'), uploadAssignment);
router.get('/progress', getProgress);

module.exports = router;
