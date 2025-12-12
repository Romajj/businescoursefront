import React from "react";

export interface AddressItemProps {
  link: string;
  imgSrc: string;
  text: string;
  className: string;
}

const AddressItem = (props: AddressItemProps) => {
  const { link, imgSrc, text, className } = props;

  return (
    <a href="#" className={className}>
      <img src={imgSrc} />
      <span>{text}</span>
    </a>
  );
};

export default AddressItem;
