"use client";
import EmptyListBanner from "../_components/empty-list-banner";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import WhiteBannerWrapper from "../_components/white-banner-wrapper";
import MyCourseItem, { MyCourseItemProps } from "./_components/my-course-item";
import { useGetUserCoursesQuery } from "@/api/userCoursesApi/userCoursesApi";

const MyCoursesPage = () => {
  const { t } = useTranslationWrapper();
  const { data } = useGetUserCoursesQuery();
  return (
    <WhiteBannerWrapper>
      <h2>{t("account.my_courses")}</h2>
      {Array.isArray(data) && data.length > 0 ? (
        <div className="my-courses-cards grid-2">
          {data?.map((course, index) => (
            <MyCourseItem
              key={index}
              id={course.id}
              title={course.titleKey}
              category={course.categoryKey}
              imageUrl={course.imageKey}
              completedModulesCount={course.completedModulesCount}
              modulesCount={course.modulesCount}
            />
          ))}
        </div>
      ) : (
        <EmptyListBanner
          title={"account.courses.empty_title"}
          description={"account.courses.empty_description"}
        />
      )}
    </WhiteBannerWrapper>
  );
};

export default MyCoursesPage;
