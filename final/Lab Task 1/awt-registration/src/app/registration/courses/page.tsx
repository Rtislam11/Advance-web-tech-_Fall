
"use client";

import { useState } from "react";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredCourses = initialCourses.filter((course) => {
    const matchesSearch =
      course.name.toLowerCase().includes(search.toLowerCase()) ||
      course.code.toLowerCase().includes(search.toLowerCase());

    const available = course.enrolled < MAX_SEATS;

    const matchesFilter =
      filter === "all" ||
      (filter === "available" && available) ||
      (filter === "full" && !available);

    return matchesSearch && matchesFilter;
  });

  return (
    <main className="page-container">
      <h1>Available Courses</h1>
      <p>Browse and search courses available for registration.</p>

      <div className="course-search">
        <input
          type="text"
          placeholder="Search by course name or code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Courses</option>
          <option value="available">Available Seats</option>
          <option value="full">Full Courses</option>
        </select>
      </div>

      <div className="course-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => {
            const full = course.enrolled >= MAX_SEATS;

            return (
              <article className="course-card" key={course.code}>
                <h2>{course.name}</h2>
                <p><strong>Code:</strong> {course.code}</p>
                <p><strong>Credits:</strong> {course.credits}</p>
                <p>
                  <strong>Prerequisites:</strong>{" "}
                  {course.prereq.length
                    ? course.prereq.join(", ")
                    : "None"}
                </p>
                <p>
                  <strong>Enrolled:</strong> {course.enrolled}/{MAX_SEATS}
                </p>
                <p className={full ? "course-full" : "course-available"}>
                  {full ? "Course Full" : "Seats Available"}
                </p>
              </article>
            );
          })
        ) : (
          <p className="no-courses">No matching courses found.</p>
        )}
      </div>
    </main>
  );
}
