import { LocalizationKeys } from "@/i18n/i18n.models";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import React from "react";

export interface BaseButtonProps extends React.HTMLProps<HTMLAnchorElement> {
  title: LocalizationKeys;
  onClick?: () => void;
}

const BaseButton = (props: BaseButtonProps) => {
  const { title, onClick, className, children, type, ...rest } = props;
  const { t } = useTranslationWrapper();

  return (
    <a className={`btn ${className}`} onClick={onClick} type={type} {...rest}>
      {t(title)}
      {children}
    </a>
  );
};

export default BaseButton;
