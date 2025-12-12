import { LocalizationKeys } from "@/i18n/i18n.models";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import React from "react";

interface SubmitButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title: LocalizationKeys;
}

const SubmitButton = (props: SubmitButtonProps) => {
  const { title, ...rest } = props;
  const { t } = useTranslationWrapper();
  return (
    <button className="btn filled-btn" type="submit" {...rest}>
      {t(title)}
    </button>
  );
};

export default SubmitButton;
