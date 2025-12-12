import * as yup from "yup";

export const secondStepSchema = yup.object().shape({
  accountType: yup.string().required(),
});

type SecondStepSchemaType = yup.InferType<typeof secondStepSchema>;

export const secondStepDefaultValues: SecondStepSchemaType = {
  accountType: "",
};
