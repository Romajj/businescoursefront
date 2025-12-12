import React from "react";
import BaseButton, {
  BaseButtonProps,
} from "@/app/_components/buttons/base-button";

interface EmptyButtonProps extends BaseButtonProps {}

const EmptyButton = (props: EmptyButtonProps) => {
  return <BaseButton {...props} className="empty-btn" />;
};

export default EmptyButton;
