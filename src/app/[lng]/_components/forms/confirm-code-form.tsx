"use client";
import SubmitButton from "@/app/_components/buttons/submit-button";
import { CustomForm } from "@/app/_components/form/customForm";
import FormInput from "@/app/_components/form/form-input";
import { errorKey } from "@/app/_components/form/formSection";
import React from "react";
import * as yup from "yup";

const confirmSchema = yup.object().shape({
  code: yup
    .string()
    .matches(/^[0-9]+$/, { message: errorKey("code_6_digits") })
    .min(6, errorKey("code_6_digits"))
    .max(6, errorKey("code_6_digits"))
    .required(),
});

export type ConfirmSchemaType = yup.InferType<typeof confirmSchema>;

const defaultValues: ConfirmSchemaType = {
  code: "",
};

interface ConfirmCodeFormProps {
  onSubmit: (data: ConfirmSchemaType) => void;
  className: string;
}

const ConfirmCodeForm = (props: ConfirmCodeFormProps) => {
  const { onSubmit, className } = props;

  return (
    <CustomForm
      onSubmit={onSubmit}
      schema={confirmSchema}
      defaultValues={defaultValues}
      className={className}
    >
      <FormInput
        name="code"
        id="confirm-email-code"
        placeholder=""
      />
      <SubmitButton title={"confirm_email.confirm_email_button"} />
    </CustomForm>
  );
};

export default ConfirmCodeForm;
