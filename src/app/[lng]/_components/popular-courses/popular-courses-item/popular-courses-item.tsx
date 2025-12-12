import React from "react";
import SomeInfoItem, {
  SomeInfoItemProps,
} from "@/app/[lng]/_components/popular-courses/popular-courses-item/some-info-item";
import PreviewMedia, {
  MediaModel,
} from "@/app/[lng]/_components/popular-courses/popular-courses-item/preview-media";
import LongArrowButton from "@/app/_components/buttons/long-arrow-button";
import CustomRating from "@/app/_components/common/rating";
import { useAddUserCourseMutation } from "@/api/userCoursesApi/userCoursesApi";
import { useApiResponse } from "@/helpers/helper";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

export interface CoursesItemProps {
  id: string;
  title: string;
  description: string;
  media: MediaModel;
  someInfoItems: SomeInfoItemProps[];
  price: string;
  rating?: number;
  isFavorite?: boolean;
}

const CoursesItem = (props: CoursesItemProps) => {
  const { id, title, description, media, someInfoItems, price, rating = 0, isFavorite } =
    props;
  const router = useRouter();
  const [addUserCourse] = useAddUserCourseMutation();
  const handleSuccessAndError = useApiResponse();
  const {t} = useTranslation(["translation", "course"]);

  const hadnleAddCourse = () => {
    handleSuccessAndError(async () => {
      await addUserCourse({ courseId: id }).unwrap();
    }, "");
    router.push("/my-courses");
  };
  
  return (
    <div className="popular-courses__item course-card">
      <PreviewMedia {...media} />
      <div className="title">
        <h3>{t(title)}</h3>
        <img
          src={
            isFavorite
              ? "/img/icons/account/heart-filled-main-gradient.svg"
              : "/img/icons/account/heart-main.svg"
          }
          className="wishlist-icon"
        />
      </div>
      <CustomRating rating={rating} />
      <p>{t(description)}</p>
      <div className="some-info">
        {someInfoItems.map((item, index) => (
          <SomeInfoItem key={index} {...item} />
        ))}
      </div>
      <div className="buy-info">
        <div className="price">${price}</div>
        <div>
          <LongArrowButton title={"moreDetails"} onClick={hadnleAddCourse}/>
        </div>
      </div>
    </div>
  );
};

export default CoursesItem;
