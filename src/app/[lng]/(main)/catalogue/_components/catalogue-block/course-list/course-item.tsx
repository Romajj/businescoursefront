import React from "react";
import CustomRating from "@/app/_components/common/rating";
import { useTranslation } from "react-i18next";

export interface AuthorInfo {
  image: string;
  name: string;
  description: string;
}

export interface CourseItemProps {
  id: string;
  title: string;
  category: string;
  isFavorite?: boolean;
  rating?: number;
  author: AuthorInfo;
  onToggleFavorite?: (id: string) => void;
  onClick?: () => void;
}

const CourseItem = (props: CourseItemProps) => {
  const { 
    id, 
    title, 
    category, 
    isFavorite = false, 
    rating = 4.5, 
    author, 
    onToggleFavorite,
    onClick
  } = props;

  const {t} = useTranslation(["translation", "course", "category"]);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(id);
    }
  };

  return (
    <div className="list-of-courses__item" onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}>
      <div className="content">
        <img
          src="/img/icons/account/heart-main.svg"
          className="wishlist-icon"
          onClick={handleFavoriteClick}
        />
        <img
          src="/img/icons/account/heart-filled-main-gradient.svg"
          className={`wishlist-icon-2 ${isFavorite ? "visible" : ""}`}
          onClick={handleFavoriteClick}
        />
        <div className="category">{t(`category:${category}`)}</div>
        <div className="title">
          <h4>{t(`course:${title}`)}</h4>
        </div>
        <CustomRating rating={rating} />
      </div>

      <div className="author">
        <div>
          <div className="img-container">
            <img src={author.image} alt={author.name} />
          </div>
        </div>
        <div>
          <div className="name">{author.name}</div>
          <div className="description">{author.description}</div>
        </div>
      </div>
    </div>
  );
};

export default CourseItem;