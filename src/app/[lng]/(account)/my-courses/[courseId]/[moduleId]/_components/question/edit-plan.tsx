import { CustomForm } from "@/app/_components/form/customForm";
import CustomDatePicker from "./custom-date-picker";
import * as yup from "yup";
import SubmitButton from "@/app/_components/buttons/submit-button";
import dayjs from "dayjs";
import FormInput from "@/app/_components/form/form-input";
import { PlanStep } from "@/api/userCoursesApi/userCoursesModels";

const planEditSchema = yup.object().shape({
  id: yup.string(),
  comment: yup.string().required(),
  date: yup.date().required(),
});

export type PlanEditSchemaType = yup.InferType<typeof planEditSchema>;

interface PlanEditProps {
  planStep?: PlanStep;
  onSubmit: (data: PlanEditSchemaType) => void;
}

const PlanEdit = (props: PlanEditProps) => {
  const { planStep, onSubmit } = props;

  const defaultValues = {
    id: "",
    comment: "",
    date: dayjs().toDate(),
  };

  const startValues = {
    id: planStep?.id || "",
    comment: planStep?.comment || "",
    date: planStep?.date || dayjs().toDate(),
  };

  return (
    <div className="step">
      <CustomForm
        onSubmit={onSubmit}
        schema={planEditSchema}
        defaultValues={defaultValues}
        startValues={startValues}
      >
        <div className="fields">
          <FormInput name="comment" type="text" placeholder="Lorem ipsum" />
          <CustomDatePicker name="date" />
        </div>
        <SubmitButton title={"general.save"} />
      </CustomForm>
    </div>
  );
};

export default PlanEdit;
