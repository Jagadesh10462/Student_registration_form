// const mongoose = require('mongoose');


// const StudentSchema = new mongoose.Schema({
// name: { type: String, required: true, trim: true },
// email: { type: String, required: true, trim: true, lowercase: true },
// enrollmentNo: { type: String, required: true, unique: true, trim: true },
// course: { type: String, required: true, trim: true },
// createdAt: { type: Date, default: Date.now }
// });


// module.exports = mongoose.model('Student', StudentSchema);

const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  enrollmentNo: { type: String, required: true, unique: true },
  course: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
