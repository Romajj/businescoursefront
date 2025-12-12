"use client";
import React from "react";
import { CustomForm } from "@/app/_components/form/customForm";
import * as yup from "yup";
import FormInput from "@/app/_components/form/form-input";
import { useApiResponse } from "@/helpers/helper";
import { useLoginMutation } from "@/api/userApi/userApi";
import { LoginRequest } from "@/api/userApi/userModels";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/store";
import { setToken } from "@/store/auth.slice";
import TabsWrapper from "@/app/[lng]/(auth)/_components/tabs-wrapper";
import Link from "next/link";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import SubmitButton from "@/app/_components/buttons/submit-button";

const loginSchema = yup.object().shape({
  email: yup.string().email().required(),
  password: yup.string().required(),
});

type LoginSchemaType = yup.InferType<typeof loginSchema>;

const defaultValues: LoginSchemaType = {
  email: "",
  password: "",
};

const Page = () => {
  const handleSuccessAndError = useApiResponse();
  const dispatch = useAppDispatch();
  const [login] = useLoginMutation();
  const router = useRouter();
  const { t } = useTranslationWrapper();

  const onSubmit = (data: LoginSchemaType) => {
    const body: LoginRequest = {
      email: data.email,
      password: data.password,
    };

    handleSuccessAndError(async () => {
      const token = await login(body).unwrap();
      dispatch(setToken({ token }));
      router.push("/profile");
    }, "");
  };

  return (
    <TabsWrapper>
      <CustomForm
        onSubmit={onSubmit}
        schema={loginSchema}
        defaultValues={defaultValues}
        className="login-form"
      >
        <FormInput
          label={"auth.email"}
          name="email"
          id="login-email"
          placeholder="example@gmail.com"
        />
        <FormInput
          label={"auth.password"}
          name="password"
          id="login-password"
          type="password"
          placeholder="********"
        />
        <Link className="forgot-password" href={"/send-code"}>
          {t("auth.forgot_password")}
        </Link>
        <SubmitButton title={"auth.login"} />
      </CustomForm>
    </TabsWrapper>
  );
};

export default Page;
