import FilledButton from "@/app/_components/buttons/filled-button";
import BaseBanner from "./base-banner";

const SimpleWhiteBanner = () => {
  return (
    <BaseBanner className="simple-banner white">
      <FilledButton title="banner.button" />
    </BaseBanner>
  );
};

export default SimpleWhiteBanner;
