import { useTranslation } from "react-i18next";
import { QuestionTest } from "@/api/userCoursesApi/userCoursesModels";
import Answer from "./answer";

interface QuestionResultProps {
  questionTest: QuestionTest;
}

const QuestionResult = (props: QuestionResultProps) => {
  const { questionTest } = props;
  const { t } = useTranslation(["translation", "module"]);

  const userAnswers = questionTest.answers.filter(
    (userAnswer) => userAnswer.isUserAnswer === true
  );

  const hasFailedQuestion = userAnswers.some(
    (userAnswer) => userAnswer.isRight === false
  );

  return (
    <div>
      <div className="checkbox-title">
        {t(`module:${questionTest.questionKey}`)}
        {hasFailedQuestion ? (
          <img src="/img/icons/account/error-icon.svg" alt="" />
        ) : (
          <img src="/img/icons/account/green-success.svg" alt="" />
        )}
      </div>
      {questionTest.answers.map((answer, index) => {
        return (
          <Answer
            key={answer.answerId}
            answer={answer}
            index={index}
            className={`${
              answer.isUserAnswer &&
              `${answer?.isRight ? "checkbox-success" : "checkbox-error"}`
            }`}
          />
        );
      })}
    </div>
  );
};

export default QuestionResult;
