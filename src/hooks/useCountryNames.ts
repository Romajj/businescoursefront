import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { getNames } from "i18n-iso-countries";

export const useCountryNames = () => {
  const { i18n } = useTranslationWrapper();
  const language = i18n.language;

  const names = getNames(language);
  const countryNames = Object.keys(names).map((key) => ({
    key,
    value: names[key],
  }));

  return {countryNames}
};
