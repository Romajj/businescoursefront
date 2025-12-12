import React from "react";
import BaseButton, {
  BaseButtonProps,
} from "@/app/_components/buttons/base-button";

interface FilledButtonProps extends BaseButtonProps {}

const FilledButton = (props: FilledButtonProps) => {
  const { className, ...rest } = props;
  return <BaseButton {...rest} className={`filled-btn ${className}`} />;
};

export default FilledButton;
