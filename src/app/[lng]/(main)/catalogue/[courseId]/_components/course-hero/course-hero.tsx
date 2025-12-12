import MainContainer from "@/app/_components/containers/main-container";
import FilledButton from "@/app/_components/buttons/filled-button";
import { useTranslation } from "react-i18next";
import { LocalizationKeys } from "@/i18n/i18n.models";
import CoursePreviewImage from "./course-preview-image";

interface CourseHeroProps {
  categoryKey: string;
  titleKey: string;
  descriptionKey: string;
  price: number;
  onStartClick: () => void;
  studentCount: number;
  studentImages: string[];
  previewImagesNameKeys: {
    [language: string]: string[];
  };
}

const CourseHero = (props: CourseHeroProps) => {
  const {
    categoryKey,
    titleKey,
    descriptionKey,
    price,
    onStartClick,
    studentCount,
    studentImages,
    previewImagesNameKeys,
  } = props;
  const { t, i18n } = useTranslation(["translation", "course", "category"]);

  return (
    <MainContainer
      sectionClassName="main-block catalog-course-single"
      additionalSectionContentClassName="grid-2"
    >
      <div>
        <div className="category">
          <span>{t(`category:${categoryKey}`)}</span>
        </div>
        <h1>{t(`course:${titleKey}`)}</h1>
        <p>{t(`course:${descriptionKey}`)}</p>
        <p>
          {t("single_course.cost")}:
          <span className="catalog-course-single__price">${price}</span>
        </p>
        <div className="btns">
          <FilledButton
            title={t("single_course.start") as LocalizationKeys}
            className="start-btn"
            onClick={onStartClick}
          >
            <img src="/img/icons/start-btn-icon.svg" alt="Start" />
          </FilledButton>
          <div className="joined-students">
            <div className="images">
              {studentImages.map((image, index) => (
                <div key={index} className="img-container">
                  <img src={image} alt={`Student ${index + 1}`} />
                </div>
              ))}
            </div>
            <div className="text">
              {t("single_course.students_joined", { count: studentCount })}
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="course-main-images">
          {previewImagesNameKeys && previewImagesNameKeys[i18n.language] &&
            previewImagesNameKeys[i18n.language].map((fileNameKey) => (
              <CoursePreviewImage key={fileNameKey} imageKey={fileNameKey} />
            ))
          }
        </div>
      </div>
    </MainContainer>
  );
};

export default CourseHero;
