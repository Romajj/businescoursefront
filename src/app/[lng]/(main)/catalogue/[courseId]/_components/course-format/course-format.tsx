import MainContainer from "@/app/_components/containers/main-container";
import TextGrayBlock from "@/app/_components/text-block/text-gray-block";
import CourseFormatItem from "./course-format-item";
import { LocalizationKeys } from "@/i18n/i18n.models";
import { CourseFormatModel } from "@/api/userCoursesApi/userCoursesModels";

interface CourseFormatProps {
  title: string;
  description: string;
  formats: CourseFormatModel[];
}

const CourseFormat = (props: CourseFormatProps) => {
  const { title, description, formats } = props;

  return (
    <MainContainer sectionClassName="course-format gray-bg">
      <h2>{title}</h2>
      <TextGrayBlock text={description as LocalizationKeys} />
      <div className="course-format__items grid-4">
        {formats.map((format) => (
          <CourseFormatItem
            key={format.id}
            titleKey={format.titleKey}
            descriptionKey={format.descriptionKey}
            imageKey={format.imageKey}
          />
        ))}
      </div>
    </MainContainer>
  );
};

export default CourseFormat;