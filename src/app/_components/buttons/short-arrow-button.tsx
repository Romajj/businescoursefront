import React from "react";
import FilledButton from "@/app/_components/buttons/filled-button";
import { BaseButtonProps } from "@/app/_components/buttons/base-button";

interface ShortArrowButtonProps
  extends Omit<BaseButtonProps, "children" | "className"> {}

const ShortArrowButton = (props: ShortArrowButtonProps) => {
  return (
    <FilledButton {...props} className="with-short-arrow">
      <div className="short-arrow-wrap">
        <img src="/img/icons/short-arrow-right.svg" />
      </div>
    </FilledButton>
  );
};

export default ShortArrowButton;
