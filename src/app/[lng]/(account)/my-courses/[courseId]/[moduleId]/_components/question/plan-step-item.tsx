import { PlanStep } from "@/api/userCoursesApi/userCoursesModels";
import dayjs from "dayjs";
import { useState } from "react";
import DeletePlanModal from "./delete-plan.modal";

interface PlanStepProps {
  planStep: PlanStep;
  handleEdit: (planStep: PlanStep) => void;
}

const PlanStepItem = (props: PlanStepProps) => {
  const { planStep, handleEdit } = props;
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  return (
    <div className="step saved">
      <div className="fields">
        <div className="date-text">
          {dayjs(planStep.date).format("MM/DD/YYYY")}
        </div>
        <div className="step-text">{planStep.comment}</div>
        <div className="edit-icons">
          <div className="edit" onClick={() => handleEdit(planStep)}>
            <img src="/img/icons/account/edit-black.svg" />
            <img src="/img/icons/account/edit-main-color.svg" />
          </div>
          {/*TODO LAST спробувати покращити стор*/}
          <div className="delete" onClick={() => setShowDeleteModal(!showDeleteModal)}>
            <img src="/img/icons/account/delete-black.svg" />
            <img src="/img/icons/account/delete-main-color.svg" />
            {showDeleteModal && (
              <DeletePlanModal
                planId={planStep?.id || ""}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanStepItem;
