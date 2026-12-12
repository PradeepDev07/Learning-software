// SERVICE: owns student business rules and data; it deliberately knows nothing about Express req/res.
const students = [
  {
    id: 1,
    name: "Arun Kumar",
    email: "arun@example.com",
    course: "Computer Science"
  },
  {
    id: 2,
    name: "Priya",
    email: "priya@example.com",
    course: "Information Technology"
  }
];

let nextId = 3;

function getAllStudents() {
  return students;
}

function getStudentById(id) {
  const student = students.find((item) => item.id === id);

  if (!student) {
    const error = new Error("Student not found");
    error.statusCode = 404;
    error.code = "STUDENT_NOT_FOUND";
    throw error;
  }

  return student;
}

function createStudent(data) {
  const { name, email, course } = data || {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof course !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !course.trim()
  ) {
    const error = new Error("Name, email and course are required");
    error.statusCode = 400;
    error.code = "VALIDATION_ERROR";
    throw error;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingStudent = students.find(
    (item) => item.email === normalizedEmail
  );

  if (existingStudent) {
    const error = new Error("Email already exists");
    error.statusCode = 409;
    error.code = "EMAIL_ALREADY_EXISTS";
    throw error;
  }

  const student = {
    id: nextId++,
    name: name.trim(),
    email: normalizedEmail,
    course: course.trim()
  };

  students.push(student);
  return student;
}

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent
};
