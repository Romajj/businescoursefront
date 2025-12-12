"use client";
import { useCreateRecoveryCodeMutation } from "@/api/userApi/userApi";
import LogoWithTitle from "@/app/_components/common/logo-title-text";
import { LanguageEnum } from "@/app/_components/language/language.models";
import { useApiResponse } from "@/helpers/helper";
import TransWrapper from "@/i18n/TransWrapper";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { selectDecodedToken } from "@/store/auth.slice";
import { useAppSelector } from "@/store/store";
import React from "react";

const ConfirmCodeHeader = () => {
  const { t, i18n } = useTranslationWrapper();
  const handleSuccessAndError = useApiResponse();
  const [createRecoveryCode] = useCreateRecoveryCodeMutation();
  const decodedToken = useAppSelector(selectDecodedToken);
  const email = decodedToken?.email;

  const sendAgain = () => {
    handleSuccessAndError(createRecoveryCode({ language: LanguageEnum[i18n.language as keyof typeof LanguageEnum] }).unwrap, "");
  };

  return (
    <LogoWithTitle title={"confirm_email.title"}>
      <div className="pb-5">
        <p>
          <TransWrapper
            i18nKey="resetPassword.reset_code_sent"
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

export default ConfirmCodeHeader;
