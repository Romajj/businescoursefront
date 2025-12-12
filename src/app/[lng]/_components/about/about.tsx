import React from "react";
import CounterItems from "@/app/[lng]/_components/about/counter-items";
import TextBlock from "@/app/_components/text-block/text-block";
import TextGrayBlock from "@/app/_components/text-block/text-gray-block";
import MainContainer from "@/app/_components/containers/main-container";
import Subtitle from "@/app/_components/subtitle";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";

const About = () => {
  const { t } = useTranslationWrapper();
  return (
    <MainContainer
      sectionClassName="about"
      additionalSectionContentClassName="grid-2"
    >
      <div className="content">
        <Subtitle text={"founder"} />
        <h2>{t("about.title")}</h2>
        <TextGrayBlock text={"about.description"} />
        <CounterItems />
      </div>

      <div className="media">
        <div className="img-container">
          <img src="/img/about.png" />
        </div>
        <TextBlock text={"about.media"} />
      </div>
    </MainContainer>
  );
};

export default About;
