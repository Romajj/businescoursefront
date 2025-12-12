import React from "react";

export interface AdvantagesItemProps {
  imgSrc: string;
  title: string;
  text: string;
}

const AdvantagesItem = (props: AdvantagesItemProps) => {
  const { imgSrc, title, text } = props;

  return (
    <div className="advantages__item">
      <div className="icon">
        <img src={imgSrc} />
      </div>
      <h3>{title}</h3>
      <p className="text-gray">{text}</p>
    </div>
  );
};

export default AdvantagesItem;
