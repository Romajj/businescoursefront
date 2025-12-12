"use client";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface CourseProgramItemProps {
  number: string;
  titleKey: string;
  descriptionKey: string;
  longDescriptionKey: string;
  items: string[];
}

const CourseProgramItem = (props: CourseProgramItemProps) => {
  const { number, titleKey, descriptionKey, longDescriptionKey, items } = props;
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation(["translation", "module"]);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`course-program__item ${isOpen ? 'open' : ''}`}>
      <div className="course-program__title-wrap" onClick={toggleOpen}>
        <div className="number">{number}</div>
        <div className="text">
          <h3 className="title">{t(`module:${titleKey}`)}</h3>
          <div className="description">{t(`module:${descriptionKey}`)}</div>
        </div>
        <div className="open-close">
          <div className="open">+</div>
          <div className="close">-</div>
        </div>
      </div>
      <div className="course-program__content">
        <div></div>
        <div>
          <p>{t(`module:${longDescriptionKey}`)}</p>
          <ul>
            {items.map((item, index) => (
              <li key={index}>{t(`module:${item}`)}</li>
            ))}
          </ul>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default CourseProgramItem;