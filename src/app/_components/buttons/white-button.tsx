import React from "react";
import BaseButton, {
  BaseButtonProps,
} from "@/app/_components/buttons/base-button";

interface WhiteButtonProps extends BaseButtonProps {}

const WhiteButton = (props: WhiteButtonProps) => {
  const { className, ...rest } = props;
  return <BaseButton {...rest} className={`${className} white-btn`} />;
};

export default WhiteButton;
