from dataclasses import dataclass, field
@dataclass
class Course:
    code: str
    capacity: int
    enrolled_count: int = 0
    def has_seat(self): return self.enrolled_count < self.capacity
@dataclass
class Student:
    student_id: int
    name: str
    # One student can be associated with multiple Course instances.
    courses: list = field(default_factory=list)
    def enroll(self, course):
        if not course.has_seat(): raise ValueError("course is full")
        if course in self.courses: raise ValueError("already enrolled")
        course.enrolled_count += 1
        self.courses.append(course)
if __name__ == "__main__":
    course = Course("PY101", 2)
    student = Student(1, "Asha")
    student.enroll(course)
    print(student.name, [c.code for c in student.courses])
