import initTranslations from "@/i18n/index";

export async function initTranslationsServer(
    lang: string,
    i18nInstance?:any,
    resources?:any
) {
    return initTranslations(lang, i18nInstance, resources);
}