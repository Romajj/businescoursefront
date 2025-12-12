"use client";
import { useParams } from "next/navigation";
import { useEffect, ReactNode } from "react";
import {
  useAnswerCompletedCourseQuestionaryMutation,
  useAnswerStartCourseQuestionaryMutation,
  useGetCourseModulesQuery,
} from "@/api/userCoursesApi/userCoursesApi";
import { useAppDispatch } from "@/store/store";
import { closeModal, showModal } from "@/modals/store/modal.store";
import QuestionTextAreaModal from "./_components/question-text-area.modal";
import { LocalizationKeys } from "@/i18n/i18n.models";
import CompletedCourseSuccessModal from "./_components/completed-course-success.modal";

const questionsStart: LocalizationKeys[] = [
  "account.courses.modals.start_modal.question_1",
  "account.courses.modals.start_modal.question_2",
  "account.courses.modals.start_modal.question_3",
  "account.courses.modals.start_modal.question_4",
  "account.courses.modals.start_modal.question_5",
];

const questionsCompleted: LocalizationKeys[] = [
  "account.courses.modals.completed_modal.question_1",
  "account.courses.modals.completed_modal.question_2",
  "account.courses.modals.completed_modal.question_3",
  "account.courses.modals.completed_modal.question_4",
  "account.courses.modals.completed_modal.question_5",
];

interface CourseLayoutProps {
  children: ReactNode;
}

const CourseLayout = ({ children }: CourseLayoutProps) => {
  const { courseId } = useParams<{ courseId: string }>();
  const { data, isLoading } = useGetCourseModulesQuery(courseId);
  const dispatch = useAppDispatch();
  const [answerStartCourseQuestionary] =
    useAnswerStartCourseQuestionaryMutation();
  const [answerCompletedCourseQuestionary] =
    useAnswerCompletedCourseQuestionaryMutation();

  useEffect(() => {
    if (data && !data.isStarted && !data.hasStartAnswers) {
      dispatch(
        showModal(
          <QuestionTextAreaModal
            questions={questionsStart}
            handleSubmit={(answers) => {
              answerStartCourseQuestionary({ courseId, answers });
              dispatch(closeModal());
            }}
          />
        )
      );
    }
  }, [data]);

  useEffect(() => {
    if (data?.isCompleted && !data?.hasCompletedAnswers) {
      dispatch(
        showModal(
          <QuestionTextAreaModal
            questions={questionsCompleted}
            handleSubmit={(answers) => {
              answerCompletedCourseQuestionary({ courseId, answers });
              dispatch(showModal(<CompletedCourseSuccessModal />));
            }}
          />
        )
      );
    }
  }, [data?.isCompleted, data?.hasCompletedAnswers]);

  if (isLoading) return null;

  return <>{children}</>;
};

export default CourseLayout;
