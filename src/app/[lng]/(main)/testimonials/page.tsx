"use client";
import ContactsBlock from "../about/_components/contact-block";
import MainContainer from "@/app/_components/containers/main-container";
import Subtitle from "@/app/_components/subtitle";
import TextGrayBlock from "@/app/_components/text-block/text-gray-block";
import InfiniteSlider from "../about/_components/partners/infinite-slider";
import CustomSwiper from "@/app/_components/common/custom-swiper";
import { TestimonialsItemProps } from "@/app/[lng]/_components/testimonials-item";
import CustomRating from "@/app/_components/common/rating";
import WhiteButton from "@/app/_components/buttons/white-button";
import { useTranslation } from "react-i18next";
import "../../../../../public/css/about.css";
import "../../../../../public/css/styles-to-sections.css";
import "../../../../../public/css/testimonials.css";
import { useGetTestimonialsQuery } from "@/api/userCoursesApi/userCoursesApi";
import { getFileSrc } from "@/helpers/file.helper";

const TestimonialsPage = () => {
  const { t } = useTranslation();
  const { data: testimonials, isLoading, error } = useGetTestimonialsQuery();

  const fallbackTestimonials: TestimonialsItemProps[] = [
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      authorName: "John Doe",
      rating: 4.5,
      portrait: "/img/student-girl.png",
    },
    {
      text: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      authorName: "Jane Smith",
      rating: 4.8,
      portrait: "/img/student-girl.png",
    },
  ];

  const testimonialItems: TestimonialsItemProps[] =
    testimonials?.map((item) => ({
      text: item.text,
      authorName: item.authorName,
      rating: item.rating,
      portrait: item.portrait || "/img/student-girl.png",
    })) || fallbackTestimonials;

  return (
    <>
      <MainContainer
        sectionClassName="testimonials-page-section"
        additionalSectionContentClassName="section__content"
      >
        <Subtitle text="testimonials.subtitle" />
        <h2>{t("testimonials.title", "Customer Testimonials")}</h2>
        <TextGrayBlock text="testimonials.description" />{" "}
        <div className="content">
          <CustomSwiper
            slidesPerView={1}
            items={testimonialItems}
            uniqueFieldName="authorName"
            className="testimonials-page-section__slider"
            SliderItem={({ item }) => (
              <div className="slider__item grid-2">
                <div className="media img-container">
                  <img
                    src={getFileSrc(item.portrait) || "/img/student-girl.png"}
                  />
                </div>
                <div className="text">
                  <span className="name">{item.authorName}</span>
                  <CustomRating rating={item.rating} />
                  <div className="testimonial">
                    <p>"{item.text}"</p>
                  </div>
                </div>
              </div>
            )}
          />
        </div>
      </MainContainer>

      <section className="banner container">
        <div className="section-bg-wrap">
          <video src="/video/v2.mp4" autoPlay muted loop />
        </div>
        <div className="container">
          <div className="section-content">
            <h2>{t("testimonials.banner.title")}</h2>
            <p>{t("testimonials.banner.description")}</p>
            <WhiteButton title="takeTest" />
          </div>
        </div>
      </section>

      <MainContainer
        sectionClassName="our-partners pb-0"
        additionalSectionContentClassName="section__content"
      >
        <Subtitle text="about.partners.title" />
        <h2>{t("about.partners.heading")}</h2>
        <TextGrayBlock text="about.partners.description" />
        <InfiniteSlider />
      </MainContainer>

      <ContactsBlock />
    </>
  );
};

export default TestimonialsPage;
