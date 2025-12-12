import React from "react";
import { useTranslation } from "react-i18next";
import { AnswerResult } from "@/api/userCoursesApi/userCoursesModels";

interface AnswerProps {
    answer: AnswerResult;
    index: number;
    isSelected?: boolean;
    onSelect?: (answer: AnswerResult) => void;
    className?: string;
  }


  const Answer = ({ answer, index, isSelected, onSelect = () => {}, className }: AnswerProps) => {
  const { t } = useTranslation(["translation", "module"]);
     return (
        <div className={`checkbox-wrap ${isSelected ? "checked" : ""} ${className}`}>
          <input
            type="checkbox"
            id={answer.answerId}
            value={answer.answerId}
            onChange={() => onSelect(answer)}
          />
          <label htmlFor={answer.answerId}>{t(`module:${answer.textKey}`)}</label>
        </div>
      );
};

export default Answer;
