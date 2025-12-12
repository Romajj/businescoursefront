import React from "react";
import LanguageSelector from "@/app/_components/language/language-selector";

const MainWrapper = (props: { children: React.ReactNode }) => {
  return (
    <div className="registration-page">
      <div className="bg-wrap registration-page__bg">
        <video src="/video/v1.mp4" autoPlay muted loop />
      </div>

      <div className="registration-page__header">
        <div className="container">
          <LanguageSelector />
        </div>
      </div>

      <div className="registration-page__content">
        <div className="container">
          <div className="registration-page__form">{props.children}</div>
        </div>
      </div>
    </div>
  );
};

export default MainWrapper;
