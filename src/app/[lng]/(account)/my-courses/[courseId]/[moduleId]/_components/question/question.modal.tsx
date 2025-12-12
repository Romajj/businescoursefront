import {
  AnswerQuestionFreeEntry,
  UserQuestionFree,
} from "@/api/userCoursesApi/userCoursesModels";
import { closeModal, showModal, showModalSelfClosing } from "@/modals/store/modal.store";
import { useAppDispatch } from "@/store/store";
import React from "react";
import { useTranslation } from "react-i18next";
import { useClickAway } from "react-use";
import QuestionPlanNextModal from "./question-plan-next.modal";
import Modals from "@/modals/modals";
import { useAnswerQuestionFreesMutation } from "@/api/userCoursesApi/userCoursesApi";
import { useApiResponse } from "@/helpers/helper";
import { useParams } from "next/navigation";
import ButtonBlock, {
  BlockButton,
} from "@/app/_components/buttons/button-block";
import ModalFormWrapper from "@/app/_components/wrappers/modal-form-wrapper";

interface QuestionModalProps {
  questionFrees: UserQuestionFree[];
}

const QuestionModal = (props: QuestionModalProps) => {
  const { questionFrees } = props;
  const { courseId } = useParams<{ courseId: string }>();
  const dispatch = useAppDispatch();
  const { t } = useTranslation(["translation", "module"]);
  const handleSuccessAndError = useApiResponse();
  const [answerQuestionFrees] = useAnswerQuestionFreesMutation();
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<AnswerQuestionFreeEntry[]>([]);
  const currentQuestion = questionFrees[currentQuestionIndex];

  const handleAnswer = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const questionId = currentQuestion.questionFreeId;
    const answerText = e.target.value;
    const updatedAnswers = answers.some((a) => a.questionId === questionId)
      ? answers.map((a) =>
          a.questionId === questionId ? { ...a, answer: answerText } : a
        )
      : [...answers, { questionId, answer: answerText }];

    setAnswers(updatedAnswers);
  };

  const currentAnswer = answers.find(
    (a) => a.questionId === currentQuestion.questionFreeId
  );

  const onBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      return;
    }
    dispatch(closeModal());
  };

  const onSubmit = async () => {
    if (currentQuestionIndex < questionFrees.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      return;
    }
    await handleSuccessAndError(
      () => answerQuestionFrees({ answers, courseId }).unwrap(),
      ""
    );
    dispatch(showModalSelfClosing(<QuestionPlanNextModal />));
  };

  const buttons: BlockButton[] = [
    {
      title: t("general.back"),
      onClick: onBack,
      className: "empty-btn",
    },
    {
      title: t("general.continue"),
      onClick: onSubmit,
      className: "filled-btn",
    },
  ];

  return (
    <Modals popupClassName="questionary-popup">
      <h3>Lorem ipsum dolor sit amet, consectetur.</h3>
      <ModalFormWrapper>
        <div>
          <label htmlFor="message">
            {t(`module:${currentQuestion.questionKey}`)}
          </label>
          <textarea
            id="message"
            placeholder={t("general.your_message")}
            onChange={handleAnswer}
            value={currentAnswer?.answer || ""}
          />
        </div>
        <hr />
        <ButtonBlock buttons={buttons} />
      </ModalFormWrapper>
    </Modals>
  );
};

export default QuestionModal;
