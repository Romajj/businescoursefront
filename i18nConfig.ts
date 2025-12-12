import {ToArray} from "@/helpers/enum.helper";
import {LanguageEnum} from "@/app/_components/language/language.models";

const defaultLocale = 'en';
const languages: string[] = ToArray(LanguageEnum).map(x => x.value);

export const i18nConfig = {
    locales: languages,
    defaultLocale: defaultLocale
};
