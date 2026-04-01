import React from "react";
import { useNavigate } from "react-router-dom";
import courses from "../data/courses";
import Header from "../components/Header";
import "./Courses.css";

const Courses = () => {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      <div className="courses-page">

        <h1 className="title">Explore Courses 🚀</h1>

        <div className="course-grid">
          {courses.map((course) => (
            <div
              key={course.id}
              className="course-card"
              onClick={() => navigate(`/course/${course.id}`)}
            >
              {/* IMAGE */}
              <img src={course.image} alt={course.title} />

              {/* DETAILS */}
              <h3>{course.title}</h3>
              <p className="instructor">{course.instructor}</p>

              <div className="course-info">
                <span>⭐ {course.rating}</span>
                <span className="price">₹{course.price}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

export default Courses;