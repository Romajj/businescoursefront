import { createInstance, i18n } from "i18next";
import { initReactI18next } from "react-i18next/initReactI18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { i18nConfig } from "../../i18nConfig";
import LanguageDetector from "i18next-browser-languagedetector";

export default async function initTranslations(
  lang: string,
  i18nInstance?: any,
  resources?: any
) {
  i18nInstance = i18nInstance || createInstance();

  i18nInstance.use(initReactI18next);
  i18nInstance.use(LanguageDetector);

  i18nInstance.use(
    resourcesToBackend(async (language: string, namespace: string) => {
      if (namespace === "translation") {
        return import(`../../public/locales/${language}.json`);
      }
      if (namespace) {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/translation/${namespace}`, {
            headers: {
              "language": language,
          }
        }
        );

        return response.json();
      }
    })
  );

  await i18nInstance.init({
    debug: false, // Додає логування
    lang: lang,
    fallbackLng: i18nConfig.defaultLocale,
    supportedLngs: i18nConfig.locales,
    resources: resources,
    preload: resources ? [] : i18nConfig.locales,
    interpolation: {
      escapeValue: false,
    },
    partialBundledLanguages: true,
  });

  return {
    i18n: i18nInstance,
    resources: i18nInstance.services.resourceStore.data,
    t: i18nInstance.t,
  };
}
