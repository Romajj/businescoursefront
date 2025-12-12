"use client";
import React from "react";
import { CustomForm } from "@/app/_components/form/customForm";
import * as yup from "yup";
import FormInput from "@/app/_components/form/form-input";
import { useApiResponse } from "@/helpers/helper";
import {
  useCreateRecoveryCodeMutation,
  useCreateResetTokenMutation,
} from "@/api/userApi/userApi";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/store";
import { setToken } from "@/store/auth.slice";
import LogoWithTitle from "@/app/_components/common/logo-title-text";
import SubmitButton from "@/app/_components/buttons/submit-button";
import { LanguageEnum } from "@/app/_components/language/language.models";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";

const emailSchema = yup.object().shape({
  email: yup.string().email().required(),
});

type EmailSchemaType = yup.InferType<typeof emailSchema>;

const defaultValues: EmailSchemaType = {
  email: "",
};

const Page = () => {
    const { t, i18n } = useTranslationWrapper();
  const handleSuccessAndError = useApiResponse();
  const dispatch = useAppDispatch();
  const [createResetToken] = useCreateResetTokenMutation();
  const [createRecoveryCode] = useCreateRecoveryCodeMutation();
  const router = useRouter();

  const onSubmit = (data: EmailSchemaType) => {
    handleSuccessAndError(async () => {
      const token = await createResetToken(data.email).unwrap();
      dispatch(setToken({ token }));
      await createRecoveryCode({language: LanguageEnum[i18n.language as keyof typeof LanguageEnum]}).unwrap();
      router.push("/confirm-code");
    }, "");
  };

  return (
    <>
      <LogoWithTitle text="resetPassword.enter_email_for_reset" />
      <CustomForm
        onSubmit={onSubmit}
        schema={emailSchema}
        defaultValues={defaultValues}
        className="email-form"
      >
        <FormInput
          label={"resetPassword.your_email"}
          name="email"
          id="email"
          placeholder="example@gmail.com"
        />
        <SubmitButton title={"resetPassword.reset_password"} />
      </CustomForm>
    </>
  );
};

export default Page;
