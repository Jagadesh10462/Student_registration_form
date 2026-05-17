// const express = require('express');
// const router = express.Router();
// const Student = require('../models/Student');


// // Create student
// router.post('/', async (req, res) => {
// const { name, email, enrollmentNo, course } = req.body;
// if (!name || !email || !enrollmentNo || !course) {
// return res.status(400).json({ message: 'Please provide all required fields.' });
// }


// try {
// // prevent duplicate enrollmentNo
// const existing = await Student.findOne({ enrollmentNo });
// if (existing) return res.status(409).json({ message: 'Enrollment number already exists.' });


// const student = new Student({ name, email, enrollmentNo, course });
// await student.save();
// res.status(201).json(student);
// } catch (err) {
// console.error(err);
// res.status(500).json({ message: 'Server error' });
// }
// });


// // Get all students
// router.get('/', async (req, res) => {
// try {
// const students = await Student.find().sort({ createdAt: -1 });
// res.json(students);
// } catch (err) {
// console.error(err);
// res.status(500).json({ message: 'Server error' });
// }
// });


// module.exports = router;

// const express = require('express');
// const router = express.Router();
// const Student = require('../models/studentModel');

// // Create a new student
// router.post('/students', async (req, res) => {
//   try {
//     const student = await Student.create(req.body);
//     res.status(201).json(student);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// // Get all students
// router.get('/students', async (req, res) => {
//   try {
//     const students = await Student.find();
//     res.json(students);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// module.exports = router;


const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Create student
router.post('/', async (req, res) => {
  const { name, email, enrollmentNo, course } = req.body;

  if (!name || !email || !enrollmentNo || !course) {
    return res.status(400).json({ message: 'Please provide all required fields.' });
  }

  try {
    const existing = await Student.findOne({ enrollmentNo });
    if (existing) return res.status(409).json({ message: 'Enrollment number already exists.' });

    const student = new Student({ name, email, enrollmentNo, course });
    await student.save();

    res.status(201).json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

