import * as yup from "yup";
import { errorKey } from "@/app/_components/form/formSection";

export const firstStepSchema = yup.object().shape({
  email: yup.string().email().required(),
  password: yup.string().required(),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], errorKey("confirm_password"))
    .required(),
});

type FirstStepSchemaType = yup.InferType<typeof firstStepSchema>;

export const firstStepDefaultValues: FirstStepSchemaType = {
  email: "",
  password: "",
  confirmPassword: "",
};
