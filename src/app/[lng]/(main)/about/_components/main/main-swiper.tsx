import CustomSwiper from "@/app/_components/common/custom-swiper";
import MainSwiperItem, { MainSwiperSlideItem } from "./main-swiper-item";

const mainSwiperItems: MainSwiperSlideItem[] = [
  {
    id: "1",
    image: "/img/student5.webp",
  },
  {
    id: "2",
    image: "/img/student5.webp",
  },
  {
    id: "3",
    image: "/img/student5.webp",
  },
];

const MainSwiper = () => {
  return (
    <div className="about-page__slider">
      <CustomSwiper
        slidesPerView={1}
        items={mainSwiperItems}
        uniqueFieldName="id"
        className="slider__items"
        SliderItem={({ item }) => <MainSwiperItem item={item} />}
        style={{
          marginTop: 0,
          display: "block",
          position: "relative",
        }}
      />
    </div>
  );
};

export default MainSwiper;
