import React from "react";
import ShortArrowButton from "@/app/_components/buttons/short-arrow-button";
import MainContainer from "@/app/_components/containers/main-container";
import Subtitle from "@/app/_components/subtitle";
import CoursesItem, {
  CoursesItemProps,
} from "@/app/[lng]/_components/popular-courses/popular-courses-item/popular-courses-item";
import { MediaEnum } from "@/app/[lng]/_components/popular-courses/popular-courses-item/preview-media";
import CustomSwiper from "@/app/_components/common/custom-swiper";
import { useGetAllCoursesQuery } from "@/api/userCoursesApi/userCoursesApi";
import { useTranslation } from "react-i18next";

const PopularCourses = () => {
  const { t } = useTranslation(["translation", "course", "category"]);
  const { data: courses, isLoading } = useGetAllCoursesQuery();
  const courseItems: CoursesItemProps[] = courses
    ? courses.map((course) => ({
        id: course.id,
        title: `course:${course.titleKey}`,
        description: `course:${course.shortDescriptionKey}`,
        media: {
          src: `course:${course.previewImageNameKey}`,
          type: MediaEnum.IMAGE,
          label: `category:${course.categoryKey}`,
        },
        price: course.price.toFixed(2),
        rating: course.averageRating,
        someInfoItems: [
          {
            imgSrc: "/img/icons/doc-main-gradient.svg",
            text: t("popular_courses.lessons", {
              count: 10,
            }),
          },
          {
            imgSrc: "/img/icons/time-main-gradient.svg",
            text: t("popular_courses.total_time", {
              hours: Math.floor(course.totalMinutes / 60),
              minutes: course.totalMinutes % 60,
            }),
          },
          {
            imgSrc: "/img/icons/user-main-gradient.svg",
            text: t("popular_courses.students", {
              count: course.studentsCount,
            }),
          },
        ],
      }))
    : [];

  if (isLoading) {
    return null;
  }

  return (
    <MainContainer sectionClassName="popular-courses">
      <Subtitle text={"popularCourses"} />
      <div className="title-wrap">
        <h2>{t("popular_courses.description")}</h2>
        <ShortArrowButton title={"moreCourses"} />
      </div>
      <CustomSwiper
        slidesPerView={3}
        items={courseItems}
        uniqueFieldName="title"
        className="grid-3"
        divStyles={{ display: "flex", flexWrap: "wrap" }}
        SliderItem={({ item }) => <CoursesItem key={item.id} {...item} />}
      />
    </MainContainer>
  );
};

export default PopularCourses;
