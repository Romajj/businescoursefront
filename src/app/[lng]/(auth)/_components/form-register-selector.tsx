import React from "react";
import {
  FormSection,
  FormSectionProps,
} from "@/app/_components/form/formSection";
import { FieldValues } from "react-hook-form";
import CustomSelector, {
  CustomSelectorProps,
} from "@/app/[lng]/(auth)/_components/custom-selector";

interface FormRegisterSelectorProps<TFieldValues extends FieldValues>
  extends Omit<FormSectionProps<TFieldValues>, "render">,
    Pick<CustomSelectorProps, "items"> {}

const FormRegisterSelector = <TFieldValues extends FieldValues>(
  props: FormRegisterSelectorProps<TFieldValues>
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

export default FormRegisterSelector;
