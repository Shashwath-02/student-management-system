const Student = require('../models/Student');
const fs = require('fs');
const path = require('path');

exports.createStudent = async (req, res) => {
  try {
    const payload = {
      name: req.body.name,
      email: req.body.email,
      age: req.body.age ? Number(req.body.age) : undefined,
      course: req.body.course
    };
    if (req.file) payload.profilePic = req.file.filename;
    const student = await Student.create(payload);
    res.status(201).json(student);
  } catch (err) {
    // mongoose duplicate key or validation
    res.status(400).json({ error: err.message });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const payload = {
      name: req.body.name,
      email: req.body.email,
      age: req.body.age ? Number(req.body.age) : undefined,
      course: req.body.course
    };

    if (req.file) payload.profilePic = req.file.filename;

    const updated = await Student.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true
    });

    if (!updated) return res.status(404).json({ message: 'Student not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    // try to delete profile pic file (best-effort)
    if (student.profilePic) {
      const filePath = path.join(process.cwd(), process.env.UPLOAD_DIR || 'uploads', student.profilePic);
      fs.unlink(filePath, (err) => {
        /* ignore errors — file may not exist */
      });
    }

    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

