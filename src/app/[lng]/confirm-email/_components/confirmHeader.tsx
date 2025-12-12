"use client";
import { useSendEmailVerificationMutation } from "@/api/userApi/userApi";
import LogoWithTitle from "@/app/_components/common/logo-title-text";
import { LanguageEnum } from "@/app/_components/language/language.models";
import { useApiResponse } from "@/helpers/helper";
import TransWrapper from "@/i18n/TransWrapper";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { selectDecodedToken } from "@/store/auth.slice";
import { useAppSelector } from "@/store/store";
import React from "react";

const ConfirmEmailHeader = () => {
  const { t, i18n } = useTranslationWrapper();
  const handleSuccessAndError = useApiResponse();
  const [sendEmailVerification] = useSendEmailVerificationMutation();
  const decodedToken = useAppSelector(selectDecodedToken);
  const email = decodedToken?.email;

  const sendAgain = () => {
    handleSuccessAndError(sendEmailVerification({ language: LanguageEnum[i18n.language as keyof typeof LanguageEnum] }).unwrap, "");
  };

  return (
    <LogoWithTitle title={"confirm_email.title"}>
      <div className="pb-5">
        <p>
          <TransWrapper
            i18nKey="confirm_email.registration_code_sent"
            value={{ email: email || "info@gmail.com" }}
          />
        </p>
      </div>
      <p>
        {t("confirm_email.no_letter")}{" "}
        <span className="text-button" onClick={sendAgain}>
          {t("confirm_email.resend")}
        </span>
      </p>
    </LogoWithTitle>
  );
};

export default ConfirmEmailHeader;
