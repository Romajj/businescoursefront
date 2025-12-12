import React from "react";

export interface SomeInfoItemProps {
  imgSrc: string;
  text: string;
}

const SomeInfoItem = (props: SomeInfoItemProps) => {
  const { imgSrc, text } = props;

  return (
    <div>
      <img src={imgSrc} />
      <span>{text}</span>
    </div>
  );
};

export default SomeInfoItem;
