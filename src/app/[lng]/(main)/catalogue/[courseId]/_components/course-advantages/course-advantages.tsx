import MainContainer from "@/app/_components/containers/main-container";
import CourseAdvantageItem from "./course-advantage-item";
import { CourseAdvantageModel } from "@/api/userCoursesApi/userCoursesModels";

interface CourseAdvantagesProps {
  title: string;
  advantages: CourseAdvantageModel[];
}

const CourseAdvantages = (props: CourseAdvantagesProps) => {
  const { title, advantages } = props;

  return (
    <MainContainer sectionClassName="advantages-of-the-course">
      <h2>{title}</h2>
      <div className="advantages-of-the-course__items grid-3">        {advantages.map((advantage) => (
          <CourseAdvantageItem
            key={advantage.id}
            titleKey={advantage.titleKey}
            textKey={advantage.textKey}
          />
        ))}
      </div>
    </MainContainer>
  );
};

export default CourseAdvantages;