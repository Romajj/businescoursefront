import {
  useCreateOrUpdateModulePlanStepsMutation,
  useGetUserPlansByModuleIdQuery,
} from "@/api/userCoursesApi/userCoursesApi";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import Modals from "@/modals/modals";
import { useParams } from "next/navigation";
import PlanEdit, { PlanEditSchemaType } from "./edit-plan";
import PlanStepItem from "./plan-step-item";
import React from "react";
import { PlanStep } from "@/api/userCoursesApi/userCoursesModels";
import { useApiResponse } from "@/helpers/helper";
import { useAppDispatch } from "@/store/store";
import { closeModal } from "@/modals/store/modal.store";
import ButtonBlock, {
  BlockButton,
} from "@/app/_components/buttons/button-block";

const QuestionPlanModal = () => {
  const { courseId, moduleId } = useParams<{
    courseId: string;
    moduleId: string;
  }>();
  const [planId, setPlanId] = React.useState("");
  const { t } = useTranslationWrapper();
  const { data } = useGetUserPlansByModuleIdQuery({ courseId, moduleId });
  const dispatch = useAppDispatch();
  const [createOrUpdatePlanSteps] = useCreateOrUpdateModulePlanStepsMutation();
  const handleSuccessAndError = useApiResponse();

  const handleEditPlanStep = (planStep: PlanStep) => {
    setPlanId(planStep?.id || "");
  };

  const handleAddStep = () => {
    setPlanId(" ");
  };
  const onSubmit = (data: PlanEditSchemaType) => {
    setPlanId("");
    handleSuccessAndError(
      () => createOrUpdatePlanSteps({ courseId, moduleId, planStep: data }),
      ""
    );
  };

  const buttons: BlockButton[] = [
    {
      title: t("general.back"),
      onClick: () => dispatch(closeModal()),
      className: "empty-btn",
    },
    {
      title: t("account.courses.modules.modals.plan_next_step"),
      onClick: handleAddStep,
      className: "filled-btn",
    },
  ];

  return (
    <Modals popupClassName="questionary-popup self">
      <div className="account-title">
        {t("account.courses.modules.modals.plan_title")}
      </div>
      <div className="steps">
        {data?.plans?.map((plan) => (
          <PlanStepItem planStep={plan} handleEdit={handleEditPlanStep} />
        ))}
        {planId && (
          <PlanEdit
            planStep={data?.plans?.find((plan) => plan.id == planId)}
            onSubmit={onSubmit}
          />
        )}
      </div>
      <ButtonBlock buttons={buttons} />
    </Modals>
  );
};

export default QuestionPlanModal;
