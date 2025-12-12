"use client"
import ContactsBlock from "../about/_components/contact-block";
import MainContainer from "@/app/_components/containers/main-container";
import Subtitle from "@/app/_components/subtitle";
import TextGrayBlock from "@/app/_components/text-block/text-gray-block";
import Banner from "@/app/[lng]/_components/banner";
import InfiniteSlider from "../about/_components/partners/infinite-slider";
import CertificatesSwiper from "./_components/certificates-swiper";
import { useTranslation } from "react-i18next";
import "../../../../../public/css/about.css";
import "../../../../../public/css/styles-to-sections.css";

const CertificatesPage = () => {
  const { t } = useTranslation();
  
  return (
    <>
      <MainContainer sectionClassName="capabilities" additionalSectionContentClassName="section__content">
        <Subtitle text="about.capabilities.title" />
        <h2>{t("about.capabilities.heading")}</h2>
        <TextGrayBlock text="about.capabilities.description" />
        <div className="grid-2 content">
          <div className="media">
            <CertificatesSwiper />
          </div>
          <div className="text">
            <p>{t("about.capabilities.text_content")}</p>
            <ul className="check-mark-list">
              <li>{t("about.capabilities.list_item")}</li>
            </ul>
          </div>
        </div>
        <div className="description">
          <p>{t("about.main_description")}</p>
          <ul className="check-mark-list">
            <li>{t("about.capabilities.list_item")}</li>
          </ul>
        </div>
      </MainContainer>

      <Banner />

      <MainContainer sectionClassName="our-partners pb-0" additionalSectionContentClassName="section__content">
        <Subtitle text="about.partners.title" />
        <h2>{t("about.partners.heading")}</h2>
        <TextGrayBlock text="about.partners.description" />
        <InfiniteSlider />
      </MainContainer>

      <ContactsBlock />
    </>
  );
};

export default CertificatesPage;
