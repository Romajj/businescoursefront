import { useGetQuestionTestsQuery } from "@/api/userCoursesApi/userCoursesApi";
import Modals from "@/modals/modals";
import { useParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import QuestionResult from "./result-question";
import { useAppDispatch } from "@/store/store";
import { closeModal, showModal } from "@/modals/store/modal.store";
import TestModal from "./test.modal";
import ButtonBlock, { BlockButton } from "@/app/_components/buttons/button-block";
import ModalFormWrapper from "@/app/_components/wrappers/modal-form-wrapper";

const TestResultModal = () => {
  const { courseId, moduleId } = useParams<{ courseId: string, moduleId: string }>();
  const { t } = useTranslation(["translation", "module"]);
  const { data } = useGetQuestionTestsQuery({courseId, moduleId});
  const dispatch = useAppDispatch();

  // Calculate if test is passed (70% or higher)
  const testResult = data?.result || 0;
  const isPassed = testResult >= 70;

  const buttons: BlockButton[] = [
    {
      title: t("general.close"),
      onClick: () => dispatch(closeModal()),
      className: "empty-btn",
    },
    {
      title: t("account.courses.modules.modals.again"),
      onClick: () => dispatch(showModal(<TestModal questionTests={data?.questionTests || []} />)),
      className: "filled-btn",
    },
  ];

  return (
    <Modals>
      <h3>{t("account.courses.modules.modals.test_result_title")}</h3>
      <div className="result">
        <div className="result-title">
          <span className={isPassed ? "green" : "red"}>
            {t(isPassed ? "account.courses.modules.modals.passed" : "account.courses.modules.modals.not_passed")}
          </span>
          {t("account.courses.modules.modals.result", { count: testResult })}
        </div>
        <p>
          {t("account.courses.modules.modals.test_result_description")}
        </p>
      </div>
      <ModalFormWrapper>
        {data?.questionTests.map((question) => (
          <QuestionResult
            key={question.questionTestId}
            questionTest={question}
          />
        ))}
        <ButtonBlock buttons={buttons} />
      </ModalFormWrapper>
    </Modals>
  );
};

export default TestResultModal;
