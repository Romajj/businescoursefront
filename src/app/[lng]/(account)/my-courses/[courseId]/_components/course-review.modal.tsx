import { closeModal } from "@/modals/store/modal.store";
import { useAppDispatch } from "@/store/store";
import React from "react";
import Modals from "@/modals/modals";
import { useApiResponse } from "@/helpers/helper";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import ModalFormWrapper from "@/app/_components/wrappers/modal-form-wrapper";
import * as yup from "yup";
import { CustomForm } from "@/app/_components/form/customForm";
import { useSubmitCourseReviewMutation } from "@/api/userCoursesApi/userCoursesApi";
import FormTextarea from "@/app/_components/form/form-textarea";
import { useFormContext } from "react-hook-form";
import EmptyButton from "@/app/_components/buttons/empty-button";
import SubmitButton from "@/app/_components/buttons/submit-button";
import FormRating from "@/app/_components/form/form-rating";

const reviewSchema = yup.object().shape({
  rating: yup.number().min(1).required(),
  review: yup.string().required(),
});

type ReviewSchemaType = yup.InferType<typeof reviewSchema>;

const defaultValues: ReviewSchemaType = {
  rating: 0,
  review: "",
};

interface CourseReviewModalProps {
  courseId: string;
}

const CourseReviewModal = (props: CourseReviewModalProps) => {
  const { courseId } = props;
  const dispatch = useAppDispatch();
  const { t, i18n } = useTranslationWrapper();
  const handleSuccessAndError = useApiResponse();
  const [submitCourseReview] = useSubmitCourseReviewMutation();

  const onBack = () => {
    dispatch(closeModal());
  };

  const onSubmit = async (data: ReviewSchemaType) => {
    await handleSuccessAndError(
      () =>
        submitCourseReview({
          courseId,
          rating: data.rating,
          review: data.review,
          language: i18n.language,
        }).unwrap(),
      t("account.courses.modals.review_modal.success_message")
    );
    dispatch(closeModal());
  };
  return (
    <Modals popupClassName="questionary-popup">
      <h3>{t("account.courses.modals.review_modal.title")}</h3>
      <p>{t("account.courses.modals.review_modal.description")}</p>
      <CustomForm
        onSubmit={onSubmit}
        schema={reviewSchema}
        defaultValues={defaultValues}
      >
        <ModalFormWrapper>
          <FormRating
            name="rating"
            label={t("account.courses.modals.review_modal.rating_label")}
          />
          <FormTextarea
            name="review"
            id="review"
            placeholder="general.your_message"
            label="account.courses.modals.review_modal.question"
          />
          <hr />
          <FormButtons onBack={onBack} />
        </ModalFormWrapper>
      </CustomForm>
    </Modals>
  );
};

const FormButtons: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { formState } = useFormContext();
  const { isValid, isSubmitting } = formState;

  return (
    <div className="btns">
      <EmptyButton onClick={onBack} title="general.back" />
      <SubmitButton
        title="account.courses.modals.review_modal.submit"
        disabled={!isValid || isSubmitting}
      />
    </div>
  );
};

export default CourseReviewModal;
