import React, { HTMLInputTypeAttribute } from "react";
import {
  FormSection,
  FormSectionProps,
} from "@/app/_components/form/formSection";
import { FieldValues } from "react-hook-form";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { LocalizationKeys } from "@/i18n/i18n.models";

interface FormInputProps<TFieldValues extends FieldValues>
  extends Omit<FormSectionProps<TFieldValues>, "render"> {
  type?: HTMLInputTypeAttribute;
}

const FormInput = <TFieldValues extends FieldValues>(
  props: FormInputProps<TFieldValues>
) => {
  const { id, type = "text", placeholder, ...rest } = props;
  const { t } = useTranslationWrapper();
  return (
    <FormSection<TFieldValues>
      {...rest}
      render={({ field }) => (
        <>
          <input
            {...field}
            type={type}
            id={id}
            placeholder={t(placeholder as LocalizationKeys)}
          />
        </>
      )}
    />
  );
};

export default FormInput;
