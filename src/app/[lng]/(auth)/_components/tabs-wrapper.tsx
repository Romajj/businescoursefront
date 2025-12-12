import React, { CSSProperties } from "react";
import Tabs from "@/app/[lng]/(auth)/_components/tabs";

const TabsWrapper = (props: {
  children: React.ReactNode;
  itemStyle?: CSSProperties;
}) => {
  const { itemStyle, children } = props;
  return (
    <div className="form-wrap__tabs">
      <Tabs />
      <div className="tab-items">
        <div className="tab-item" style={itemStyle}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default TabsWrapper;
