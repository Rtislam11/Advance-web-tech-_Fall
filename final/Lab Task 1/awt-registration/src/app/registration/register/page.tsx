
"use client";

import { useState, useEffect } from "react";
import {
  initialCourses,
  student,
  MAX_CREDITS,
  MAX_SEATS,
} from "../data";
type RegistrationReceipt = {
  studentName: string;
  studentId: string;
  courses: string[];
  totalCredits: number;
  confirmedAt: string;
};
export default function RegisterPage() {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [courses, setCourses] = useState(initialCourses);
  const [message, setMessage] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);
  const [receipt, setReceipt] = useState<RegistrationReceipt | null>(null);
  useEffect(() => {
    const savedCourses = localStorage.getItem("aiub-selected-courses");
    const savedReceipt = localStorage.getItem("aiub-registration-receipt");
    if (savedCourses) {
      try {
        const parsedCourses = JSON.parse(savedCourses);

        if (Array.isArray(parsedCourses)) {
          setSelectedCourses(
            parsedCourses.filter(
              (code) =>
                typeof code === "string" &&
                initialCourses.some((course) => course.code === code)
            )
          );
        }
      } catch {
        localStorage.removeItem("aiub-selected-courses");
      }
    }
    if (savedReceipt) {
  try {
    setReceipt(JSON.parse(savedReceipt));
  } catch {
    localStorage.removeItem("aiub-registration-receipt");
  }
}
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(
      "aiub-selected-courses",
      JSON.stringify(selectedCourses)
    );
  }, [selectedCourses, isLoaded]);
  const selectedDetails = courses.filter((course) =>
    selectedCourses.includes(course.code)
  );

  const totalCredits = selectedDetails.reduce(
    (total, course) => total + course.credits,
    0
  );

  function addCourse(code: string) {
    const course = courses.find((item) => item.code === code);

    if (!course) return;

if (selectedCourses.includes(code)) {
  setMessage(`You have already taken ${course.name}.`);
  return;
}

const missingPrerequisites = course.prereq.filter(
  (prerequisite) => !student.completed.includes(prerequisite)
);

if (missingPrerequisites.length > 0) {
  setMessage(
    `Cannot take ${course.name}. Prerequisite not completed: ${missingPrerequisites.join(", ")}.`
  );
  return;
}

if (course.enrolled >= MAX_SEATS) {
  setMessage(`${course.name} is FULL (${MAX_SEATS}/${MAX_SEATS}).`);
  return;
}

if (totalCredits + course.credits > MAX_CREDITS) {
  setMessage(
    `Cannot take ${course.name}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`
  );
  return;
}

    setSelectedCourses([...selectedCourses, code]);

setCourses(
  courses.map((item) =>
    item.code === code
      ? { ...item, enrolled: item.enrolled + 1 }
      : item
  )
);

setMessage(`${course.name} registered successfully.`);
  }

  function removeCourse(code: string) {
  const course = courses.find((item) => item.code === code);

  setSelectedCourses(
    selectedCourses.filter((item) => item !== code)
  );

  setCourses(
    courses.map((item) =>
      item.code === code
        ? { ...item, enrolled: Math.max(0, item.enrolled - 1) }
        : item
    )
  );

  setReceipt(null);
  localStorage.removeItem("aiub-registration-receipt");

  setMessage(
    course
      ? `${course.name} dropped successfully.`
      : "Course removed successfully."
  );
}
function confirmRegistration() {
  if (selectedCourses.length === 0) return;

  const newReceipt: RegistrationReceipt = {
    studentName: student.name,
    studentId: student.id,
    courses: [...selectedCourses],
    totalCredits,
    confirmedAt: new Date().toLocaleString(),
  };

  setReceipt(newReceipt);

  localStorage.setItem(
    "aiub-registration-receipt",
    JSON.stringify(newReceipt)
  );

  setMessage("Registration confirmed successfully!");
}

  return (
    <main className="page-container">
      <h1>Course Registration</h1>
      <p>Select your courses for the current semester.</p>
      {!isLoaded && (
  <p className="registration-message">
    Loading your saved courses...
  </p>
)}
      <section className="registration-summary">
        <h2>Student: {student.name}</h2>
        <p>Student ID: {student.id}</p>
        <p>
          Selected Credits: <strong>{totalCredits}/{MAX_CREDITS}</strong>
        </p>
        <p>Selected Courses: {selectedCourses.length}</p>
        <p>
  Registration Status:{" "}
  <strong>
    {receipt
  ? "Confirmed"
  : selectedCourses.length > 0
    ? "In Progress"
    : "Not Started"}
  </strong>
</p>
      </section>

      {message && (
  <p className={`registration-message ${
    message.includes("successfully") ? "success-message" : "error-message"
  }`}>
    {message}
  </p>
)}

      <h2>Available Courses</h2>

      <div className="course-grid">
        {courses.map((course) => {
          const alreadySelected = selectedCourses.includes(course.code);
          const full = course.enrolled >= MAX_SEATS;

          return (
            <article className="course-card" key={course.code}>
              <h3>{course.name}</h3>
              <p><strong>Code:</strong> {course.code}</p>
              <p><strong>Credits:</strong> {course.credits}</p>
              <p>
                <strong>Prerequisites:</strong>{" "}
                {course.prereq.length
                  ? course.prereq.join(", ")
                  : "None"}
              </p>
              <p>
                <strong>Seats:</strong> {course.enrolled}/{MAX_SEATS}
              </p>
              <p>
  <strong>Status:</strong>{" "}
  {full ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}
</p>

              <button
                className="register-button"
                onClick={() => addCourse(course.code)}
                disabled={!isLoaded || full || alreadySelected}
              >
                {full
                  ? "Course Full"
                  : alreadySelected
                    ? "Selected"
                    : "Add Course"}
              </button>
            </article>
          );
        })}
      </div>

      <section className="selected-courses">
        <h2>My Selected Courses</h2>
        <button
  className="register-button"
  disabled={selectedCourses.length === 0}
  onClick={() => {
  setCourses(
    courses.map((course) =>
      selectedCourses.includes(course.code)
        ? { ...course, enrolled: Math.max(0, course.enrolled - 1) }
        : course
    )
  );

  setSelectedCourses([]);
  setReceipt(null);
  localStorage.removeItem("aiub-registration-receipt");
  setMessage("All selected courses have been dropped.");
}}
>
  Clear All Courses
</button>
        {selectedDetails.length === 0 ? (
          <p>No courses selected yet.</p>
        ) : (
          selectedDetails.map((course) => (
            <div className="selected-course" key={course.code}>
              <span>
                {course.code} — {course.name} ({course.credits} credits)
              </span>

              <button onClick={() => removeCourse(course.code)}>
                Remove
              </button>
            </div>
          ))
        )}

        <h3>Total Credits: {totalCredits}/{MAX_CREDITS}</h3>
        <button
  className="register-button"
  disabled={!isLoaded || selectedCourses.length === 0}
  onClick={confirmRegistration}
>
  Confirm Registration
</button>
      </section>
      {receipt && (
  <section className="selected-courses registration-receipt">
    <h2>Registration Confirmation Receipt</h2>

    <p><strong>Student Name:</strong> {receipt.studentName}</p>
    <p><strong>Student ID:</strong> {receipt.studentId}</p>
    <p><strong>Confirmation Date:</strong> {receipt.confirmedAt}</p>

    <h3>Registered Courses</h3>

    {receipt.courses.map((code) => {
      const course = initialCourses.find(
        (item) => item.code === code
      );

      if (!course) return null;

      return (
        <div className="selected-course" key={code}>
          <span>{course.code} — {course.name}</span>
          <strong>{course.credits} credits</strong>
        </div>
      );
    })}

    <h3>Total Credits: {receipt.totalCredits}</h3>
    <p>Registration receipt saved successfully.</p>
  </section>
)}
    </main>
  );
}
