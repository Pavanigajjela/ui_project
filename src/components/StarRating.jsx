import React from "react";

const StarRating = ({ rating }) => {
  const totalStars = 5;

  return (
    <div>
      {[...Array(totalStars)].map((_, i) => {
        const starValue = i + 1;

        return (
          <span key={i}>
            {rating >= starValue ? "★" : rating >= starValue - 0.5 ? "☆" : "☆"}
          </span>
        );
      })}
      <span> ({rating})</span>
    </div>
  );
};

export default StarRating;