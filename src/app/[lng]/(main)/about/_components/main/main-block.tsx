import MainContainer from "@/app/_components/containers/main-container";
import MainSwiper from "./main-swiper";
import CounterItems, { CounterItem } from "./counter-item";
import { useTranslation } from "react-i18next";

const counterData: CounterItem[] = [
  { number: "20,000+", text: "about.counters.students" },
  { number: "345+", text: "about.counters.courses" },
  { number: "50+", text: "about.counters.teachers" },
  { number: "75+", text: "about.counters.certificates" },
];

const MainBlockAbout = () => {
  const { t } = useTranslation();  

  return (
    <MainContainer
      sectionClassName="main-block about-page"
      additionalSectionContentClassName="grid-2"
    >
      <div className="content">
        <div>
          <h1>{t("about.main_title")}</h1>
          <div className="text text-gray">
            <p>{t("about.main_description")}</p>
          </div>
          <CounterItems items={counterData} />
        </div>
      </div>
      <div className="media">
        <MainSwiper />
      </div>
    </MainContainer>
  );
};

export default MainBlockAbout;
