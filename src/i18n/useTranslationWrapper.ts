import { useTranslation } from "react-i18next";

import { i18n } from "i18next";
import {LocalizationKeys} from "@/i18n/i18n.models";

interface TranslationResponse {
  t: (key: LocalizationKeys, options?: Record<string, unknown>) => string;
  i18n: i18n;
  ready: boolean;
}

export const useTranslationWrapper = (): TranslationResponse => {
  const { t, i18n, ready } = useTranslation("translation");

  const typedT = (key: LocalizationKeys, options?: Record<string, unknown>) =>
    t(key, options);

  return {
    t: typedT,
    i18n,
    ready,
  };
};
