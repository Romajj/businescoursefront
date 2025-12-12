import React from "react";

interface MainContainerProps {
  children: React.ReactNode;
  sectionClassName: string;
  additionalSectionContentClassName?: string;
}

const MainContainer = (props: MainContainerProps) => {
  const { sectionClassName, additionalSectionContentClassName, children } =
    props;
  return (
    <section className={sectionClassName}>
      <div className="container">
        <div className={`section-content ${additionalSectionContentClassName}`}>
          {children}
        </div>
      </div>
    </section>
  );
};

export default MainContainer;
