import { useAppDispatch } from "@/store/store";
import React from "react";
import Modals from "@/modals/modals";
import { closeModal, showModal, showModalSelfClosing } from "@/modals/store/modal.store";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { useParams } from "next/navigation";
import CourseReviewModal from "./course-review.modal";

const CompletedCourseSuccessModal = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslationWrapper();
  const { courseId } = useParams<{ courseId: string }>();

  const handleLeaveReview = () => {
    dispatch(showModalSelfClosing(
      <CourseReviewModal courseId={courseId} />
    ));
  };

  return (
    <Modals popupClassName="thank-you questionary-popup">
      <div className="icon">
        <img src="/img/icons/account/success-main-gradient.png" />
      </div>
      <div className="account-title">
        <span className="main-color">
          {t("account.courses.modals.completed_success_modal.congratulations")}
        </span>
        <p>{t("account.courses.modals.completed_success_modal.subtitle")}</p>
      </div>
      <p>{t("account.courses.modals.completed_success_modal.description")}</p>

      <div className="btns">
        <a onClick={() => dispatch(closeModal())} className="btn empty-btn">
          {t("general.close")}
        </a>
        <a onClick={handleLeaveReview} className="btn filled-btn">
          {t("account.courses.modals.completed_success_modal.leave_review")}
        </a>
      </div>
    </Modals>
  );
};

export default CompletedCourseSuccessModal;
