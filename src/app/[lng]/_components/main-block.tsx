import React from "react";
import ShortArrowButton from "@/app/_components/buttons/short-arrow-button";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";

const MainBlock = () => {
  const { t } = useTranslationWrapper();

  return (
    <section className="main-block">
      <div className="bg-wrap">
        <video src="/video/v1.mp4" autoPlay muted loop />
      </div>

      <div className="container">
        <div className="section-content">
          <div className="subtitle">{t("platformOnlineLearning")}</div>
          <h1>{t("main.title")}</h1>
          <p>{t("main.description")} </p>
          <ShortArrowButton title={"ctaGetStarted"} />
        </div>
      </div>
    </section>
  );
};

export default MainBlock;
