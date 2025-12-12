import CustomSwiper from "@/app/_components/common/custom-swiper";
import CapabilitiesSwiperItem, {
  CapabilityItem,
} from "../../about/_components/capabilities/capabilities-swiper-item";

const certificateItems: CapabilityItem[] = [
  {
    id: "1",
    image: "/img/certificate.png",
    title: "about.capabilities.feature_title",
    description: "about.capabilities.feature_description",
  },
  {
    id: "2", 
    image: "/img/certificate.png",
    title: "about.capabilities.feature_title",
    description: "about.capabilities.feature_description",
  },
];

const CertificatesSwiper = () => {
  return (
    <div className="capabilities__slider">
      <CustomSwiper
        slidesPerView={1}
        items={certificateItems}
        uniqueFieldName="id"
        className="slider__items"
        SliderItem={({ item }) => <CapabilitiesSwiperItem item={item} />}
      />
    </div>
  );
};

export default CertificatesSwiper;
