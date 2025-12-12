import { useTranslation } from "react-i18next";
import ImageBackend from "@/app/_components/common/image-backend";

interface CourseFormatItemProps {
  titleKey: string;
  descriptionKey: string;
  imageKey: string;
}

const CourseFormatItem = (props: CourseFormatItemProps) => {
  const { titleKey, descriptionKey, imageKey } = props;
  const { t } = useTranslation(["translation", "course"]);

  return (
    <div className="course-format__item flip">
      <div className="front">
        <div className="img-container">
          <ImageBackend fileName={t(`course:${imageKey}`)} />
        </div>
        <div className="title">
          <h3>{t(`course:${titleKey}`)}</h3>
        </div>
      </div>
      <div className="back">
        <p>{t(`course:${descriptionKey}`)}</p>
      </div>
    </div>
  );
};

export default CourseFormatItem;