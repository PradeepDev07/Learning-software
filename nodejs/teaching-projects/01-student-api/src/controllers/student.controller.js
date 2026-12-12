// CONTROLLER: adapts HTTP requests to service operations; business rules stay out of this layer.
const studentService = require("../services/student.service");

function getAllStudents(req, res) {
  const students = studentService.getAllStudents();
  res.status(200).json({ data: students });
}

function getStudentById(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error("Invalid student ID");
    error.statusCode = 400;
    error.code = "INVALID_STUDENT_ID";
    throw error;
  }

  const student = studentService.getStudentById(id);
  res.status(200).json({ data: student });
}

function createStudent(req, res) {
  const student = studentService.createStudent(req.body);
  res.status(201).json({ data: student });
}

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent
};
