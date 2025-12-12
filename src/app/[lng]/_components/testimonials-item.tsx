import CustomRating from "@/app/_components/common/rating";
import React from "react";

export interface TestimonialsItemProps {
  text: string;
  authorName: string;
  rating: number;
  portrait: string;
}

const TestimonialsItem = (props: TestimonialsItemProps) => {
  const { text, authorName, rating, portrait } = props;
  return (
    <a href="#" className="testimonials__item">
      <div className="text text-gray">{text}</div>
      <div className="author">
        <div className="img-container">
          <img src={portrait} alt={authorName} />
        </div>
        <div>
          <div className="name">{authorName}</div>
          <CustomRating rating={rating} />
        </div>
      </div>
    </a>
  );
};

export default TestimonialsItem;
