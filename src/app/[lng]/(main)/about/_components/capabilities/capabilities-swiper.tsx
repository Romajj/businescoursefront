import CustomSwiper from "@/app/_components/common/custom-swiper";
import CapabilitiesSwiperItem, {
  CapabilityItem,
} from "./capabilities-swiper-item";

const capabilityItems: CapabilityItem[] = [
  {
    id: "1",
    image: "/img/about.png",
    title: "about.capabilities.feature_title",
    description: "about.capabilities.feature_description",
  },
  {
    id: "2",
    image: "/img/about.png",
    title: "about.capabilities.feature_title",
    description: "about.capabilities.feature_description",
  },
];

const CapabilitiesSwiper = () => {
  return (
    <div className="capabilities__slider">
      <CustomSwiper
        slidesPerView={1}
        items={capabilityItems}
        uniqueFieldName="id"
        className="slider__items"
        SliderItem={({ item }) => <CapabilitiesSwiperItem item={item} />}
      />
    </div>
  );
};

export default CapabilitiesSwiper;