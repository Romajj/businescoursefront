import WhiteButton from "@/app/_components/buttons/white-button";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import React from "react";

const Banner = () => {
  const { t } = useTranslationWrapper();
  return (
    <section className="banner container mb-sp">
      <div className="section-bg-wrap">
        <video src="/video/v1.mp4" autoPlay muted loop />
      </div>
      <div className="container">
        <div className="section-content">
          <h2>{t("main_page_banner.title")}</h2>
          <p>{t("main_page_banner.description")}</p>
          <WhiteButton title="takeTest"/>
        </div>
      </div>
    </section>
  );
};

export default Banner;
