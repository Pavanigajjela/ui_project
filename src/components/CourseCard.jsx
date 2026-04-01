import React from "react";
import "./CourseCard.css";

const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <h3>{course.title}</h3>
      <p>{course.instructor}</p>

      <div className="rating">
        {course.rating} ⭐⭐⭐⭐⭐
      </div>

      <div className="bottom">
        <span>❤️</span>
        <span className="price">₹{course.price}</span>
      </div>
    </div>
  );
};

export default CourseCard;