
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { initialCourses, student,MAX_SEATS } from "../../data";

export default function CourseDetailsPage() {
  const params = useParams();
  const code = decodeURIComponent(params.code as string);

  const course = initialCourses.find(
  (item) => item.code.replace(" ", "-") === code
);

  if (!course) {
    return (
      <main className="page-container">
        <h1>Course Not Found</h1>
        <Link href="/registration/courses">Back to Courses</Link>
      </main>
    );
  }
 const missingPrerequisites = course.prereq.filter(
  (prerequisite) => !student.completed.includes(prerequisite)
);

const isEligible = missingPrerequisites.length === 0;
  const availableSeats = MAX_SEATS - course.enrolled;

  return (
    <main className="page-container">
      <div className="course-details-card">
        <h1>{course.name}</h1>

        <p><strong>Course Code:</strong> {course.code}</p>
        <p><strong>Credits:</strong> {course.credits}</p>
        <p>
          <strong>Prerequisites:</strong>{" "}
          {course.prereq.length
            ? course.prereq.join(", ")
            : "None"}
        </p>
        <p><strong>Enrolled Students:</strong> {course.enrolled}</p>
        <p><strong>Maximum Seats:</strong> {MAX_SEATS}</p>
        <p><strong>Available Seats:</strong> {availableSeats}</p>

        <p className={availableSeats > 0 ? "course-available" : "course-full"}>
          {availableSeats > 0 ? "Seats Available" : "Course Full"}
        </p>
        <p>
  <strong>Eligibility:</strong>{" "}
  <span className={isEligible ? "course-available" : "course-full"}>
    {isEligible ? "Eligible" : "Not Eligible"}
  </span>
</p>

{!isEligible && (
  <p className="course-full">
    Missing prerequisite: {missingPrerequisites.join(", ")}
  </p>
)}
        <Link
          href="/registration/courses"
          className="back-button"
        >
          Back to Courses
        </Link>
      </div>
    </main>
  );
}
