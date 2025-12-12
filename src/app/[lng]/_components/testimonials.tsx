import React from "react";
import Subtitle from "@/app/_components/subtitle";
import CustomSwiper from "@/app/_components/common/custom-swiper";
import TestimonialsItem, {
  TestimonialsItemProps,
} from "@/app/[lng]/_components/testimonials-item";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";

const testimonialItems: TestimonialsItemProps[] = [
  {
    text: "“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”",
    authorName: "John Doe",
    rating: 4.5,
    portrait: "/img/portrait.jpg",
  },
  {
    text: "“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”",
    authorName: "Jane Smith",
    rating: 4.5,
    portrait: "/img/portrait.jpg",
  },
  {
    text: "“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”",
    authorName: "Alice Jones",
    rating: 4.5,
    portrait: "/img/portrait.jpg",
  },
  {
    text: "“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”",
    authorName: "John Doe",
    rating: 4.5,
    portrait: "/img/portrait.jpg",
  },
  {
    text: "“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”",
    authorName: "Jane Smith",
    rating: 4.5,
    portrait: "/img/portrait.jpg",
  },
  {
    text: "“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”",
    authorName: "Alice Jones",
    rating: 4.5,
    portrait: "/img/portrait.jpg",
  },
];

const Testimonials = () => {
  const { t } = useTranslationWrapper();
  return (
    <section className="testimonials gray-bg">
      <div className="container">
        <div className="section-content">
          <Subtitle text={"header.feeds"} />
          <h2>{t("testimonials.title")}</h2>
          <CustomSwiper
            slidesPerView={3}
            items={testimonialItems}
            uniqueFieldName="authorName"
            className="grid-3"
            divStyles={{ display: "flex", flexWrap: "wrap" }}
            SliderItem={({ item }) => <TestimonialsItem {...item} />}
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
