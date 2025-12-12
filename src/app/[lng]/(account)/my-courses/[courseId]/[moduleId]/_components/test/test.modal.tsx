import { closeModal, showModal, showModalSelfClosing } from "@/modals/store/modal.store";
import { useAppDispatch } from "@/store/store";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AnswerQuestionTestEntry,
  QuestionTest,
  AnswerResult,
  AnswerTest,
} from "@/api/userCoursesApi/userCoursesModels";
import Answer from "./answer";
import Modals from "@/modals/modals";
import { useApiResponse } from "@/helpers/helper";
import { useAnswerQuestionTestMutation } from "@/api/userCoursesApi/userCoursesApi";
import { useParams } from "next/navigation";
import TestResultModal from "./test-result.modal";
import ModalFormWrapper from "@/app/_components/wrappers/modal-form-wrapper";

interface TestModalProps {
  questionTests: QuestionTest[];
}

const TestModal = (props: TestModalProps) => {
  const { questionTests } = props;
  const { courseId, moduleId } = useParams<{
    courseId: string;
    moduleId: string;
  }>();
  const dispatch = useAppDispatch();
  const [answerQuestionTest] = useAnswerQuestionTestMutation();
  const handleSuccessAndError = useApiResponse();
  const { t } = useTranslation(["translation", "module"]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerQuestionTestEntry[]>([]);

  const currentQuestion = questionTests[currentQuestionIndex];

  const existingEntry = answers.find(
    (entry) => entry.questionId === currentQuestion.questionTestId
  );
  const [currentSelectedAnswers, setCurrentSelectedAnswers] = useState<
    AnswerTest[]
  >(existingEntry?.questionAnswers || []);

  const isNextDisabled = currentSelectedAnswers.length === 0;
  const isLastQuestion = currentQuestionIndex === questionTests.length - 1;

  const handleAnswerSelect = (answer: AnswerResult) => {
    const isAlreadySelected = currentSelectedAnswers.some(
      (a) => a.answerId === answer.answerId
    );

    if (isAlreadySelected) {
      setCurrentSelectedAnswers(
        currentSelectedAnswers.filter((a) => a.answerId !== answer.answerId)
      );
    } else {
      setCurrentSelectedAnswers([
        ...currentSelectedAnswers,
        { answerId: answer.answerId, isRight: answer.isRight },
      ]);
    }
  };

  const saveCurrentAnswers = () => {
    const questionId = currentQuestion.questionTestId;

    const updatedAnswers = answers.filter(
      (entry) => entry.questionId !== questionId
    );

    if (currentSelectedAnswers.length > 0) {
      updatedAnswers.push({
        questionId,
        questionAnswers: currentSelectedAnswers,
      });
    }

    return updatedAnswers;
  };

  const moveToNextQuestion = () => {
    const updatedAnswers = saveCurrentAnswers();
    setAnswers(updatedAnswers);

    const nextIndex = currentQuestionIndex + 1;
    setCurrentQuestionIndex(nextIndex);

    const nextQuestion = questionTests[nextIndex];
    const nextQuestionEntry = updatedAnswers.find(
      (entry) => entry.questionId === nextQuestion.questionTestId
    );
    setCurrentSelectedAnswers(nextQuestionEntry?.questionAnswers || []);
  };

  const onSubmit = async () => {
    const updatedAnswers = saveCurrentAnswers();
    setAnswers(updatedAnswers);

    if (!isLastQuestion) {
      moveToNextQuestion();
      return;
    }

    await handleSuccessAndError(
      () =>
        answerQuestionTest({
          courseId,
          moduleId,
          answers: updatedAnswers,
        }).unwrap(),
      ""
    );
    dispatch(showModalSelfClosing(<TestResultModal />));
  };

  const currentAnswerIds = currentSelectedAnswers.map((a) => a.answerId);

  return (
    <Modals popupClassName="test">
      <ModalFormWrapper>
        <div>
          <div className="checkbox-title">
            {t(`module:${currentQuestion.questionKey}`)}
          </div>
          {currentQuestion.answers.map((answer, index) => (
            <Answer
              key={answer.answerId}
              answer={answer}
              index={index}
              isSelected={currentAnswerIds.includes(answer.answerId)}
              onSelect={handleAnswerSelect}
            />
          ))}
        </div>
        <hr />
        <div className="btns">
          <a onClick={() => dispatch(closeModal())} className="btn empty-btn">
            {t("general.close")}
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
export default TestModal;
