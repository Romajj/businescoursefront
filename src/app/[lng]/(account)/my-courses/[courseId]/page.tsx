"use client";
import { useParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import ModuleList from "./_components/module-list";
import { useGetCourseModulesQuery } from "@/api/userCoursesApi/userCoursesApi";
import { useAppDispatch } from "@/store/store";
import { showModal } from "@/modals/store/modal.store";
import CourseReviewModal from "./_components/course-review.modal";

const CoursePage = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { data, isLoading } = useGetCourseModulesQuery(courseId);
  const { t } = useTranslation(["translation", "course", "module"]);
  const dispatch = useAppDispatch();

  if (isLoading) return null;

  return (
    <div>
      <h2 onClick={() => dispatch(showModal(
            <CourseReviewModal courseId={courseId} />
          ))}>{t("single_course.title")}</h2>
      <ModuleList modules={data?.modules || []} />
    </div>
  );
};

export default CoursePage;
