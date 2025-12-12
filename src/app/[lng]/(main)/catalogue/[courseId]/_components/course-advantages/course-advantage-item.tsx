import { useTranslation } from "react-i18next";

interface CourseAdvantageItemProps {
  titleKey: string;
  textKey: string;
}

const CourseAdvantageItem = (props: CourseAdvantageItemProps) => {
  const {titleKey, textKey } = props;
  const { t } = useTranslation(["translation", "course"]);

  return (
    <div className="advantages-of-the-course__item">
      <div className="title">
        <div className="icon">
          <img src="/img/icons/account/success-main-gradient.svg" alt="Success" />
        </div>
        <h3>{t(`course:${titleKey}`)}</h3>
      </div>
      <div className="text">
        {t(`course:${textKey}`)}
      </div>
    </div>
  );
};

export default CourseAdvantageItem;