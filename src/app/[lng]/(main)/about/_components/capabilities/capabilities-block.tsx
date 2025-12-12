import MainContainer from "@/app/_components/containers/main-container";
import Subtitle from "@/app/_components/subtitle";
import TextGrayBlock from "@/app/_components/text-block/text-gray-block";
import { useTranslation } from "react-i18next";
import CapabilitiesSwiper from "./capabilities-swiper";

const CapabilitiesBlock = () => {
  const { t } = useTranslation();

  return (
    <MainContainer sectionClassName="capabilities">
      <Subtitle text="about.capabilities.title" />
      <h2>{t("about.capabilities.heading")}</h2>
      <TextGrayBlock text="about.capabilities.description" />
      <div className="grid-2 content">
        <div className="media">
          <CapabilitiesSwiper />
        </div>
        <div className="text">
          <p>{t("about.capabilities.text_content")}</p>
          <ul className="check-mark-list">
            <li>{t("about.capabilities.list_item")}</li>
            <li>{t("about.capabilities.list_item")}</li>
            <li>{t("about.capabilities.list_item")}</li>
          </ul>
        </div>
      </div>
    </MainContainer>
  );
};

export default CapabilitiesBlock;
