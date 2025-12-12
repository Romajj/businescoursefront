import * as yup from "yup";

export const fourthStepSchema = yup.object().shape({
  country: yup.string().required(),
  activityArea: yup.string().required(),
  phone: yup.string().required(),
});

type FourthStepSchemaType = yup.InferType<typeof fourthStepSchema>;

export const fourthStepDefaultValues: FourthStepSchemaType = {
  country: "",
  activityArea: "",
  phone: "",
};
