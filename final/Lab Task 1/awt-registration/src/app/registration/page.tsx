
import Link from "next/link";
import {
  student,
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
} from "./data";

export default function HomePage() {
  return (
    <div>
      <div className="card">
        <h1>AIUB Course Registration System</h1>
        <p>
          Welcome to the Advanced Web Technology course
          registration portal.
        </p>
      </div>

      <div className="card">
        <h2>Student Information</h2>
        <p><strong>Student ID:</strong> {student.id}</p>
        <p><strong>Name:</strong> {student.name}</p>
        <p>
          <strong>Completed Courses:</strong>{" "}
          {student.completed.length}
        </p>
        <p><strong>Maximum Credits:</strong> {MAX_CREDITS}</p>
      </div>

      <div className="card">
        <h2>Registration Overview</h2>
        <p>
          <strong>Available Courses:</strong>{" "}
          {initialCourses.length}
        </p>
        <p>
          <strong>Maximum Seats Per Course:</strong>{" "}
          {MAX_SEATS}
        </p>
        <p><strong>Credit Limit:</strong> {MAX_CREDITS}</p>
      </div>

      <div className="card">
        <h2>Registration Rules</h2>
        <ul>
          <li>Maximum 17 credits per student.</li>
          <li>Maximum 40 students per course.</li>
          <li>Prerequisites must be completed.</li>
          <li>A course cannot be registered twice.</li>
          <li>Students can drop registered courses.</li>
        </ul>
      </div>

      <div className="card">
        <h2>Quick Navigation</h2>
        <p>
          <Link href="/registration/courses">
            <button>View All Courses</button>
          </Link>
        </p>
        <p>
          <Link href="/registration/register">
            <button>Register Courses</button>
          </Link>
        </p>
      </div>
    </div>
  );
}
