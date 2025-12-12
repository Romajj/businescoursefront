import React, { ComponentType, ReactNode, useEffect, useState } from "react";
import { Swiper, SwiperProps, SwiperSlide } from "swiper/react";
import { Controller } from "swiper/modules";
import { Swiper as SwiperInstance } from "swiper/types";
import "swiper/css";

interface CustomSwiperProps<T> extends SwiperProps {
  slidesPerView: number;
  items: T[];
  SliderItem: ComponentType<{ item: T }>;
  uniqueFieldName: keyof T;
  lastElement?: ReactNode;
  className?: string;
  divStyles?: React.CSSProperties;
}

const CustomSwiper = <T,>(props: CustomSwiperProps<T>) => {
  const {
    slidesPerView,
    items,
    SliderItem,
    uniqueFieldName,
    className = "",
    divStyles,
    lastElement,
    modules = [],
    ...rest
  } = props;

  const [controlledSwiper, setControlledSwiper] =
    useState<SwiperInstance | null>(null);
  const [render, setRender] = useState(false);

  useEffect(() => {
    if (controlledSwiper?.autoplay?.running) return;

    const timeout = setTimeout(() => {
      controlledSwiper?.autoplay?.start();
    }, 4000);

    return () => clearTimeout(timeout);
  }, [controlledSwiper?.autoplay?.paused]);

  const handleSlideChange = (swiper: SwiperInstance) => {
    setRender(!render);
  };

  const handleNextSlide = () => {
    controlledSwiper?.slideNext?.();
  };

  const handlePrevSlide = () => {
    controlledSwiper?.slidePrev?.();
  };

  const handleOnTouch = () => {
    controlledSwiper?.autoplay?.stop();
  };

  const length = items.length + (lastElement ? 1 : 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", marginTop: 45 }}>
      <div className={className} style={divStyles}>
        <Swiper
          {...rest}
          modules={[Controller, ...modules]}
          slidesPerView={slidesPerView}
          spaceBetween={50}
          controller={{ control: controlledSwiper }}
          onSwiper={setControlledSwiper}
          onSlideChange={handleSlideChange}
          onTouchStart={handleOnTouch}
          style={{ paddingBottom: 25, paddingTop: 25 }}
        >
          {items.map((item) => (
            <SwiperSlide key={item[uniqueFieldName] as string}>
              <SliderItem item={item} />
            </SwiperSlide>
          ))}
          {lastElement && <SwiperSlide>{lastElement}</SwiperSlide>}
        </Swiper>
      <div className="slider-navigation">
        <div
          className={`prev${
            controlledSwiper?.activeIndex != 0 ? " active" : ""
          }`}
          onClick={handlePrevSlide}
        >
          <img src="/img/icons/short-arrow-right.svg" />
        </div>
        <div
          className={`next${
            controlledSwiper?.activeIndex != length - slidesPerView
              ? " active"
              : ""
          }`}
          onClick={handleNextSlide}
        >
          <img src="/img/icons/short-arrow-right.svg" />
        </div>
      </div>
      </div>
    </div>
  );
};

export default CustomSwiper;
