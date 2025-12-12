import { LocalizationKeys } from "@/i18n/i18n.models";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import React from "react";

interface SubtitleProps {
  text: LocalizationKeys;
}

const Subtitle = (props: SubtitleProps) => {
  const { text } = props;
  const { t } = useTranslationWrapper();
  return <span className="subtitle">{t(text)}</span>;
};

export default Subtitle;
