import MainContainer from "@/app/_components/containers/main-container";
import CourseProgramItem from "./course-program-item";
import { GetCourseCatalogueByIdModuleResponse } from "@/api/userCoursesApi/userCoursesModels";

interface CourseProgramProps {
  title: string;
  modules: GetCourseCatalogueByIdModuleResponse[];
}

const CourseProgram = (props: CourseProgramProps) => {
  const { title, modules } = props;

  return (
    <MainContainer sectionClassName="course-program">
      <h2>{title}</h2>
      <div className="course-program__items">
        {modules.map((module, index) => (
          <CourseProgramItem
            key={module.id}
            number={String(index + 1).padStart(2, '0')}
            titleKey={module.title}
            descriptionKey={module.shortDescription}
            longDescriptionKey={module.longDescriptionKey}
            items={module.shortDescriptionListItems}
          />
        ))}
      </div>
    </MainContainer>
  );
};

export default CourseProgram;