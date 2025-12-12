import React from "react";
import AdvantagesItem, {
  AdvantagesItemProps,
} from "@/app/[lng]/_components/advantages/advantages-item";
import MainContainer from "@/app/_components/containers/main-container";
import Subtitle from "@/app/_components/subtitle";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";

const advantagesItems: AdvantagesItemProps[] = [
  {
    imgSrc: "/img/icons/business-gradient.svg",
    title: "At vero eos et",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus.",
  },
  {
    imgSrc: "/img/icons/cards-gradient.svg",
    title: "Ut enim ad minima veniam",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus.",
  },
  {
    imgSrc: "/img/icons/diamond-gradient.svg",
    title: "Excepteur sint occaecat",
    text: "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus.",
  },
];

const Advantages = () => {
  const { t } = useTranslationWrapper();
  return (
    <MainContainer sectionClassName="advantages gray-bg">
      <Subtitle text={"whyUs"} />
      <h2>{t("advantages.title")}</h2>
      <div className="advantages__items grid-3">
        {advantagesItems.map((item, index) => (
          <AdvantagesItem key={index} {...item} />
        ))}
      </div>
    </MainContainer>
  );
};

export default Advantages;
