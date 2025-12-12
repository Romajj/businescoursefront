import { useDeleteModulePlanStepMutation } from "@/api/userCoursesApi/userCoursesApi";
import { useApiResponse } from "@/helpers/helper";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { closeModal } from "@/modals/store/modal.store";
import { useAppDispatch } from "@/store/store";
import { useParams } from "next/navigation";

interface DeletePlanModalProps {
  planId: string;
}

const DeletePlanModal = (props: DeletePlanModalProps) => {
  const { planId } = props;
  const { t } = useTranslationWrapper();
  const { courseId, moduleId } = useParams<{
    courseId: string;
    moduleId: string;
  }>();
  const [deletePlanStep] = useDeleteModulePlanStepMutation();
  const handleSuccessAndError = useApiResponse();
  const dispatch = useAppDispatch();

  const handleDelete = () => {
    handleSuccessAndError(
      () => deletePlanStep({ courseId, moduleId, planStepId: planId }),
      ""
    );
  };

  return (
    <div className="delete-check">
      <div>{t("general.delete")}?</div>
      <div>
        <a onClick={handleDelete} className="btn filled-btn">
          {t("general.yes")}
        </a>
        <a className="btn empty-btn" onClick={() => dispatch(closeModal())}>
          {t("general.no")}
        </a>
      </div>
    </div>
  );
};

export default DeletePlanModal;
