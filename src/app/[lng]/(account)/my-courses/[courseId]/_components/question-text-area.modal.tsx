import { closeModal } from "@/modals/store/modal.store";
import { useAppDispatch } from "@/store/store";
import React from "react";
import Modals from "@/modals/modals";
import { useApiResponse } from "@/helpers/helper";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { LocalizationKeys } from "@/i18n/i18n.models";
import ModalFormWrapper from "@/app/_components/wrappers/modal-form-wrapper";

interface QuestionTextAreaModalProps {
    questions: LocalizationKeys[];
    handleSubmit: (answers: string[]) => void;
}

const QuestionTextAreaModal = (props: QuestionTextAreaModalProps) => {
  const { handleSubmit, questions } = props;
  const dispatch = useAppDispatch();
  const { t } = useTranslationWrapper();
  const handleSuccessAndError = useApiResponse();
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<string[]>(() =>
    Array(questions.length).fill("")
  );
  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswer = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const answerText = e.target.value;
    setAnswers(prevAnswers => {
      const updatedAnswers = [...prevAnswers];
      updatedAnswers[currentQuestionIndex] = answerText;
      return updatedAnswers;
    });
  };

  const onBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      return;
    }
    dispatch(closeModal());
  };

  const onSubmit = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      return;
    }
    handleSubmit(answers);
  };

  const isNextDisabled = answers[currentQuestionIndex].trim() === "";

  return (
    <Modals popupClassName="questionary-popup">
      <ModalFormWrapper>
        <div>
          <label htmlFor="message">
            {t(currentQuestion)}
          </label>
          <textarea
            id="message"
            placeholder={t("general.your_message")}
            value={answers[currentQuestionIndex]}
            onChange={handleAnswer}
          />
        </div>
        <hr />
        <div className="btns">
          <a onClick={onBack} className="btn empty-btn">
            {t("general.back")}
          </a>
          <button
          type="button"
            onClick={onSubmit}
            className={`btn ${isNextDisabled ? "empty-btn" : "filled-btn"}`}
            disabled={isNextDisabled}
          >
            {t("general.continue")}
          </button>
        </div>
      </ModalFormWrapper>
    </Modals>
  );
};

export default QuestionTextAreaModal;