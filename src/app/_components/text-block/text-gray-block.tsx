import React from "react";
import TextBlock, {
  TextBlockProps,
} from "@/app/_components/text-block/text-block";

interface TextGrayBlockProps extends Omit<TextBlockProps, "className"> {}

const TextGrayBlock = (props: TextGrayBlockProps) => {
  const { text } = props;

  return <TextBlock text={text} className="text-gray" />;
};

export default TextGrayBlock;
