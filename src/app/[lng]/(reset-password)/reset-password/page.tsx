"use client";
import React from "react";
import { CustomForm } from "@/app/_components/form/customForm";
import * as yup from "yup";
import FormInput from "@/app/_components/form/form-input";
import { useApiResponse } from "@/helpers/helper";
import { useRouter } from "next/navigation";
import { usePatchUser } from "@/hooks/usePatchUser";
import { User } from "@/api/userApi/userModels";
import LogoWithTitle from "@/app/_components/common/logo-title-text";
import { errorKey } from "@/app/_components/form/formSection";
import SubmitButton from "@/app/_components/buttons/submit-button";
import { Patches } from "@/api/apiModels";

const resetPasswordSchema = yup.object().shape({
  password: yup.string().required(),
  confirmPassword: yup
    .string()
    .required()
    .oneOf([yup.ref("password")], errorKey("password_match")),
});

type ResetPasswordSchemaType = yup.InferType<typeof resetPasswordSchema>;

const defaultValues: ResetPasswordSchemaType = {
  password: "",
  confirmPassword: "",
};

const Page = () => {
  const handleSuccessAndError = useApiResponse();
  const patchUser = usePatchUser();
  const router = useRouter();

  const onSubmit = (data: ResetPasswordSchemaType) => {
    handleSuccessAndError(async () => {
      const patches: Patches<User>[] = [
        { op: "replace", path: "/password", value: data.password },
      ];
      await patchUser(patches);
      router.replace("/successful/reset");
    }, "");
  };

  return (
    <>
      <LogoWithTitle
        title="resetPassword.change_password"
        text="resetPassword.enter_new_password_description"
      />
      <CustomForm
        onSubmit={onSubmit}
        schema={resetPasswordSchema}
        defaultValues={defaultValues}
        className="reset-password-form"
      >
        <FormInput
          label={"resetPassword.new_password"}
          name="password"
          id="password"
          placeholder={"resetPassword.enter_new_password"}
        />
        <FormInput
          label={"resetPassword.confirm_password_label"}
          name="confirmPassword"
          id="confirm-password"
          placeholder={"resetPassword.enter_confirm_password"}
        />
        <SubmitButton title={"resetPassword.reset_password"} />
      </CustomForm>
    </>
  );
};

export default Page;
