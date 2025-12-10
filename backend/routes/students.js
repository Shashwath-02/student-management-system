const express = require("express");
const router = express.Router();
const {
  createStudent,
  getStudents,
  getStudent,
  updateStudent,
  deleteStudent
} = require("../controllers/studentController");

const upload = require("../middleware/upload");

// CREATE student (with image upload)
router.post("/", upload.single("profilePic"), createStudent);

// READ all students
router.get("/", getStudents);

// READ single student by ID
router.get("/:id", getStudent);

// UPDATE student
router.put("/:id", upload.single("profilePic"), updateStudent);

// DELETE student
router.delete("/:id", deleteStudent);

module.exports = router;

