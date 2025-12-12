"use client";
import React from "react";
import ConfirmEmailHeader from "./_components/confirmHeader";
import MainWrapper from "../(auth)/_components/main-wrapper";
import { useRouter } from "next/navigation";
import "../../../../public/css/confirm-email-page.css";
import EmptyButton from "@/app/_components/buttons/empty-button";
import ConfirmCodeForm, {
  ConfirmSchemaType,
} from "../_components/forms/confirm-code-form";
import { useCheckRecoveryCodeMutation } from "@/api/userApi/userApi";
import { useApiResponse } from "@/helpers/helper";

const Page = () => {
  const [checkRecoveryCode] = useCheckRecoveryCodeMutation();
  const handleSuccessAndError = useApiResponse();

  const router = useRouter();

  const onSubmit = (data: ConfirmSchemaType) => {
    handleSuccessAndError(async () => {
      await checkRecoveryCode(data.code).unwrap();
      router.replace("/successful/registration");
    }, "");
  };

  return (
    <MainWrapper>
      <ConfirmEmailHeader />
      <ConfirmCodeForm onSubmit={onSubmit} className="confirm-email-form" />
      <EmptyButton title={"general.back"} onClick={() => router.back()} />
    </MainWrapper>
  );
};

export default Page;
