"use client";
import React from "react";
import { ToArray } from "@/helpers/enum.helper";
import { useTranslation } from "react-i18next";
import { usePathname, useSearchParams } from "next/navigation";
import { LanguageEnum } from "@/app/_components/language/language.models";
import { setCookie } from "cookies-next";
import ArrowDown from "/public/img/icons/arrow-down.svg";

interface LanguageSelectorProps {
  arrowColor?: string;
}
type LanguageItem = {
  language: LanguageEnum;
  imgSrc: string;
};

const languageItems: LanguageItem[] = ToArray(LanguageEnum).map((lang) => ({
  language: +lang.key,
  imgSrc: `/img/icons/${lang.value}-flag.svg`,
}));

const LanguageSelector = (props: LanguageSelectorProps) => {
  const { arrowColor = "#FFFEFE" } = props;
  const [showList, setShowList] = React.useState<boolean>(false);
  const { i18n } = useTranslation();
  const language = LanguageEnum[i18n.language as keyof typeof LanguageEnum];

  const pathName = usePathname();
  const searchParams = useSearchParams();
  
  const handleOnClick = () => {
    setShowList(!showList);
  };

  const handleOnChangeLanguage = async (lang: LanguageEnum) => {
    const prevLanguage = language;
    const currentLanguage = LanguageEnum[lang];

    await i18n.changeLanguage(currentLanguage);
    handleOnClick();

    const newPathName = pathName.replace(
      LanguageEnum[prevLanguage],
      currentLanguage
    );
    window.history.replaceState(null, "", `${newPathName}?${searchParams.toString()}`);
    setCookie("NEXT_LOCALE", currentLanguage);
  };

  const languageList = languageItems.filter(
    (item) => item.language !== language
  );
  const currentLanguage = languageItems.find(
    (item) => item.language === language
  );

  return (
    <div className="lang-switch">
      <div className="show-item" onClick={handleOnClick}>
        <img src={currentLanguage?.imgSrc} />
        <ArrowDown fill={arrowColor} />
      </div>
      <div className={`list ${showList ? "" : "none"}`}>
        <ul>
          {languageList.map((item) => (
            <li
              key={item.language}
              onClick={() => handleOnChangeLanguage(item.language)}
            >
              <img src={item.imgSrc} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LanguageSelector;
