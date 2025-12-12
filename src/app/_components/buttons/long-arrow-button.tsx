import React from "react";
import { BaseButtonProps } from "@/app/_components/buttons/base-button";
import FilledButton from "@/app/_components/buttons/filled-button";

interface LongArrowButtonProps
  extends Omit<BaseButtonProps, "children" | "className"> {}

const LongArrowButton = (props: LongArrowButtonProps) => {
  return (
    <FilledButton {...props} className="with-long-arrow">
      <img src="/img/icons/long-arrow-right.svg" />
    </FilledButton>
  );
};

export default LongArrowButton;
