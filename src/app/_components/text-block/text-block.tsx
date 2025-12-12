import { LocalizationKeys } from "@/i18n/i18n.models";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import React from "react";

export interface TextBlockProps {
  text: LocalizationKeys;
  className?: string;
}

const TextBlock = (props: TextBlockProps) => {
  const { text, className } = props;
  const { t } = useTranslationWrapper();

  return <div className={`text ${className}`}>{t(text)}</div>;
};

export default TextBlock;
