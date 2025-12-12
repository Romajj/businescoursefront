"use client";
import Contact from "@/app/[lng]/_components/contact";
import "../../../../../../public/css/styles-to-sections.css";
import "../../../../../../public/css/catalog-course-single.css";
import { useTranslation } from "react-i18next";
import CourseAdvantages from "./_components/course-advantages/course-advantages";
import CourseAuthor from "./_components/course-author/course-author";
import CourseFormat from "./_components/course-format/course-format";
import CourseHero from "./_components/course-hero/course-hero";
import CourseProgram from "./_components/course-program/course-program";
import { CounterItemProps } from "@/app/[lng]/_components/about/counter-items";
import { useParams, useRouter } from "next/navigation";
import { useAddUserCourseMutation, useGetCourseCatalogueByIdQuery } from "@/api/userCoursesApi/userCoursesApi";
import { useApiResponse } from "@/helpers/helper";

const studentImages = [
  "/img/student1.webp",
  "/img/student2.jpeg",
  "/img/student3.webp",
  "/img/student4.jpeg",
  "/img/student5.webp",
];

const authorCounterData: CounterItemProps[] = [
  { title: "20,000+", subTitle: "students" },
  { title: "345+", subTitle: "courses" },
  { title: "50+", subTitle: "teachers" },
  { title: "75+", subTitle: "certificates" },
];

const Page = () => {
  const {courseId} = useParams<{ courseId: string }>();
  const { t } = useTranslation();
  const router = useRouter();
  const handleSuccessAndError = useApiResponse();
  
  const {data, isLoading} = useGetCourseCatalogueByIdQuery(courseId!);
  const [addUserCourse] = useAddUserCourseMutation();

  if (isLoading || !data) {
    return null;
  }

  const handleStartClick = () => {
    handleSuccessAndError(async () => {
      await addUserCourse({ courseId }).unwrap();
    }, "");
    router.push("/my-courses");  };

  return (
    <>
      <CourseHero
        categoryKey={data.category.name}
        titleKey={data.titleKey}
        descriptionKey={data.shortDescriptionKey}
        price={data.price}
        onStartClick={handleStartClick}
        studentCount={data.studentsCount}
        studentImages={studentImages}
        previewImagesNameKeys={data.previewImagesNameKeys}
      />

      <CourseAdvantages
        title={t("single_course.course_results")}
        advantages={data.advantages}
      />

      <CourseFormat        title={t("single_course.course_format")}
        description={t("single_course.course_format_description")}
        formats={data.formats}
      />

      <CourseProgram
        title={t("single_course.course_program")}
        modules={data.modules}
      />

      <CourseAuthor        subtitle={t("single_course.about_author")}
        title={t("single_course.author_title")}
        description={t("single_course.author_description")}
        authorImage="/img/student5.webp"
        authorQuote={t("single_course.author_quote")}
        counterData={authorCounterData}
      />

      <Contact />
    </>
  );
};

export default Page;