import MainContainer from "@/app/_components/containers/main-container";
import InfiniteSlider from "./infinite-slider";
import { useTranslation } from "react-i18next";

const OurPartnersBlock = () => {
  const { t } = useTranslation();

  return (
    <MainContainer sectionClassName="our-partners">
      <div className="subtitle">{t("about.partners.title")}</div>
      <h2>{t("about.partners.heading")}</h2>
      <p className="text-gray">
        {t("about.partners.description")}
      </p>
      <InfiniteSlider />
    </MainContainer>
  );
};

export default OurPartnersBlock;
