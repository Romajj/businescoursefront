import WhiteButton from "@/app/_components/buttons/white-button";
import BaseBanner from "./base-banner";

const TwoSidedBanner = () => {
  return (
    <BaseBanner className="two-sided-banner main">
      <WhiteButton title="banner.button" />
    </BaseBanner>
  );
};

export default TwoSidedBanner;
