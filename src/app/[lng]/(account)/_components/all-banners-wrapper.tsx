import BlackBanner from "./black-banner";
import MainBanner from "./main-banner";
import SimpleWhiteBanner from "./simple-white-banner";
import TwoSidedBanner from "./two-sided-banner";
import WhiteBanner from "./white-banner";

const AllBannersWrapper = (props: { children: React.ReactNode }) => {
  return (
    <div>
      {props.children}
      <WhiteBanner />
      <BlackBanner />
      <MainBanner />
      <SimpleWhiteBanner />
      <TwoSidedBanner />
    </div>
  );
};

export default AllBannersWrapper;
