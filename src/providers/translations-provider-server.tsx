import React from 'react';
import initTranslations from "@/i18n";
import TranslationsProvider from "@/providers/translations-provider";

interface TranslationsProviderServerProps {
    lng: string
    children: React.ReactNode
}

const TranslationsProviderServer = async(props: TranslationsProviderServerProps) => {
    const {lng, children} = props
    const {resources} = await initTranslations(lng);

    return (
        <TranslationsProvider lang={lng} resources={resources}>
            {children}
        </TranslationsProvider>
    );
};

export default TranslationsProviderServer;