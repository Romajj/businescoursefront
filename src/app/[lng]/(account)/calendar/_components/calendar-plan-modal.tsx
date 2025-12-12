import { CustomForm } from "@/app/_components/form/customForm";
import FormInput from "@/app/_components/form/form-input";
import CustomDatePicker from "../../my-courses/[courseId]/[moduleId]/_components/question/custom-date-picker";
import * as yup from "yup";
import SubmitButton from "@/app/_components/buttons/submit-button";
import dayjs from "dayjs";
import { PlanStep } from "@/api/userCoursesApi/userCoursesModels";
import Modals from "@/modals/modals";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { useAppDispatch } from "@/store/store";
import { closeModal } from "@/modals/store/modal.store";
import ButtonBlock, {
  BlockButton,
} from "@/app/_components/buttons/button-block";

const calendarPlanSchema = yup.object().shape({
  id: yup.string().optional(),
  comment: yup.string().required("Comment is required"),
  date: yup.date().required("Date is required"),
});

export type CalendarPlanSchemaType = yup.InferType<typeof calendarPlanSchema>;

interface CalendarPlanModalProps {
  selectedDate: Date | null;
  existingPlan?: PlanStep;
  onSubmit: (data: CalendarPlanSchemaType) => void;
  onDelete?: () => void;
  onRefresh: () => void;
}

const CalendarPlanModal = (props: CalendarPlanModalProps) => {
  const { selectedDate, existingPlan, onSubmit, onDelete, onRefresh } = props;
  const { t } = useTranslationWrapper();
  const dispatch = useAppDispatch();

  const defaultValues = {
    id: existingPlan?.id || "",
    comment: existingPlan?.comment || "",
    date: selectedDate || existingPlan?.date || dayjs().toDate(),
  };

  const handleSubmit = (data: CalendarPlanSchemaType) => {
    onSubmit(data);
    dispatch(closeModal());
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete();
      dispatch(closeModal());
    }
  };

  const buttons: BlockButton[] = [
    {
      title: t("general.back"),
      onClick: () => dispatch(closeModal()),
      className: "empty-btn",
    },
    ...(existingPlan && onDelete
      ? [
          {
            title: t("general.delete"),
            onClick: handleDelete,
            className: "delete-btn",
          },
        ]
      : []),
  ];

  return (
    <Modals popupClassName="questionary-popup self">
      <div className="account-title">
        {t("account.courses.modules.modals.plan_title")}
      </div>
      <div className="steps">
          <CustomForm
            onSubmit={handleSubmit}
            schema={calendarPlanSchema}
            defaultValues={defaultValues}
          >
            <div className="fields">
              <FormInput name="comment" placeholder="Lorem ipsum" />
            </div>
            <SubmitButton title={"general.save"} style={{ marginTop: '20px', width: '100%' }} />
          </CustomForm>
      </div>
      <ButtonBlock buttons={buttons} />
    </Modals>
  );
};

export default CalendarPlanModal;
