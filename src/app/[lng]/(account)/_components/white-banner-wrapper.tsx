import WhiteBanner from "./white-banner";

const WhiteBannerWrapper = (props: { children: React.ReactNode }) => {
  return (
    <div>
      {props.children}
      <WhiteBanner />
    </div>
  );
};

export default WhiteBannerWrapper;
