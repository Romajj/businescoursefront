import React from "react";
import {
  FormSection,
  FormSectionProps,
} from "@/app/_components/form/formSection";
import { FieldValues } from "react-hook-form";
import CustomSelector, { CustomSelectorProps } from "../common/custom-selector";

interface FormSelectorProps<TFieldValues extends FieldValues>
  extends Omit<FormSectionProps<TFieldValues>, "render">,
    Pick<CustomSelectorProps, "items"> {}

const FormSelector = <TFieldValues extends FieldValues>(
  props: FormSelectorProps<TFieldValues>
) => {
  const { items, placeholder, ...rest } = props;
  return (
    <FormSection<TFieldValues>
      {...rest}
      render={({ field }) => (
        <>
          <CustomSelector items={items} placeholder={placeholder} {...field} />
        </>
      )}
    />
  );
};

export default FormSelector;
