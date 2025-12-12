"use client";
import React from "react";
import "../../../../../public/css/confirm-email-page.css";
import ConfirmCodeHeader from "./_components/confirmCodeHeader";
import ConfirmCodeForm, { ConfirmSchemaType } from "../../_components/forms/confirm-code-form";
import { useCheckRecoveryCodeMutation } from "@/api/userApi/userApi";
import { useRouter } from "next/navigation";
import { useApiResponse } from "@/helpers/helper";

const Page = () => {
  const [checkRecoveryCode] = useCheckRecoveryCodeMutation();
  const handleSuccessAndError = useApiResponse();
  const router = useRouter();

  const onSubmit = (data: ConfirmSchemaType) => {
    handleSuccessAndError(async () => {
      await checkRecoveryCode(data.code).unwrap();
      router.replace("/reset-password");
    }, "");
  };

  return (
    <>
      <ConfirmCodeHeader />
      <ConfirmCodeForm onSubmit={onSubmit} className="confirm-code-form"/>
    </>
  );
};

export default Page;
