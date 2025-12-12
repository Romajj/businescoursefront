"use client";
import {
  useGetModuleByIdQuery,
  useGetQuestionFreesQuery,
  useGetQuestionTestsQuery,
} from "@/api/userCoursesApi/userCoursesApi";
import { useTranslation } from "react-i18next";
import VideoPlayer from "../../../../../_components/common/videoPlayer";
import { useParams, useSearchParams } from "next/navigation";
import FileItem from "./_components/fileItem";
import { getFileSrc } from "@/helpers/file.helper";
import WorkBook from "./_components/workBook/workBook";
import { useAppDispatch } from "@/store/store";
import { showModal } from "@/modals/store/modal.store";
import TestModal from "./_components/test/test.modal";
import QuestionModal from "./_components/question/question.modal";
import { useState } from "react";
import QuestionPlanModal from "./_components/question/question-plan.modal";
import TestResultModal from "./_components/test/test-result.modal";
import { FileInputContextProvider } from "@/context/file-input.context";
import ButtonBlock, {
  BlockButton,
} from "@/app/_components/buttons/button-block";

const ModulePage = () => {
  const { courseId, moduleId } = useParams<{
    courseId: string;
    moduleId: string;
  }>();
  const searchParams = useSearchParams();
  const { t, i18n } = useTranslation(["translation", "module"]);
  const { data: module } = useGetModuleByIdQuery({ courseId, moduleId });
  const { data: questionTests } = useGetQuestionTestsQuery({
    courseId,
    moduleId,
  });
  const { data: questionFrees } = useGetQuestionFreesQuery({
    courseId,
    moduleId,
  });

  const [openWorkBook, setOpenWorkBook] = useState(false);
  const dispatch = useAppDispatch();

  const hasQuestionFreeAnswers = questionFrees?.questionFrees.some(
    (q) => q.answer !== null
  );

  const handleOpenWorkBook = () => {
    setOpenWorkBook(!openWorkBook);
  };
  const handleOpenTestModal = () => {
    dispatch(
      showModal(
        (questionTests?.result || questionTests?.result == 0) ? (
          <TestResultModal />
        ) : (
          <TestModal questionTests={questionTests?.questionTests || []} />
        )
      )
    );
  };
  const handleOpenQuestionModal = () => {
    dispatch(
      showModal(
        hasQuestionFreeAnswers ? (
          <QuestionPlanModal />
        ) : (
          <QuestionModal questionFrees={questionFrees?.questionFrees || []} />
        )
      )
    );
  };

  const moduleButtons: BlockButton[] = [
    {
      title: t("account.courses.modules.work_book"),
      onClick: handleOpenWorkBook,
      className: "empty-btn",
    },
    {
      title: t("account.courses.modules.test"),
      onClick: handleOpenTestModal,
      className: "empty-btn",
    },
    {
      title: t("account.courses.modules.questions"),
      onClick: handleOpenQuestionModal,
      className: "empty-btn",
    },
  ];

  return (
    <div>
      <div className="module-title">
        <span>{searchParams.get("index")}.</span>
        <h2>{t(`module:${module?.titleKey}`)}</h2>
      </div>
      <div className="single-module-content">
        <VideoPlayer src={getFileSrc(t(`module:${module?.videoSrc}`))} />
        <div className="tests">
          <ButtonBlock buttons={moduleButtons} />
          {openWorkBook && (
            <FileInputContextProvider>
              <WorkBook />
            </FileInputContextProvider>
          )}
        </div>
        <div className="materials">
          <h3>{t("account.courses.modules.materials")}</h3>
          <div className="materials__items">
            {module?.fileNamesKeys && module.fileNamesKeys[i18n.language] && 
              module.fileNamesKeys[i18n.language].map((fileNameKey) => (
                <FileItem key={fileNameKey} fileId={fileNameKey} />
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModulePage;
