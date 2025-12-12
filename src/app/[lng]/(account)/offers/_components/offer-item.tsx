import React from "react";
import FilledButton from "@/app/_components/buttons/filled-button";
import WhiteButton from "@/app/_components/buttons/white-button";

export interface OfferItemProps {
  variant: "white" | "black";
  title: string;
  description: string;
  buttonType: "filled" | "white";
  previewImage?: string;
}

const OfferItem = (props: OfferItemProps) => {
  const {
    variant,
    title,
    description,
    buttonType,
    previewImage = "/img/course-preview.png",
  } = props;
  return (
    <div className={`course-card offers-item ${variant}`}>
      <div className="preview-media">
        <div className="img-container">
          <img src={previewImage} alt={title} />
        </div>
        <div className="size-icon">
          <img src="/img/icons/account/search-black.svg" alt="icon" />
        </div>
      </div>
      <div className="title">
        <h3>{title}</h3>
      </div>
      <p>{description}</p>
      {buttonType === "filled" ? (
        <FilledButton title={"general.more"} />
      ) : (
        <WhiteButton title={"general.more"} />
      )}
    </div>
  );
};

export default OfferItem;
