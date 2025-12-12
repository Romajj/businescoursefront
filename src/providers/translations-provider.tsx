'use client';

import {I18nextProvider} from 'react-i18next';
import {createInstance} from 'i18next';
import initTranslations from "@/i18n";
import {useEffect} from "react";
import {ToArray} from "@/helpers/enum.helper";
import {registerLocale} from "i18n-iso-countries";
import {LanguageEnum} from "@/app/_components/language/language.models";

interface TranslationsProviderProps {
    resources: any
    lang: string
    children: React.ReactNode
}

export default function TranslationsProvider(props: TranslationsProviderProps) {
    const {resources, children, lang} = props;
    const i18n = createInstance();
    initTranslations(lang, i18n, resources);

    useEffect(() => {
        ToArray(LanguageEnum).forEach(item =>  registerLocale(require(`i18n-iso-countries/langs/${item.value}.json`)))
    }, []);

    return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
