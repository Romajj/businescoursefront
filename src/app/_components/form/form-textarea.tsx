import React from "react";
import { FieldValues } from "react-hook-form";
import {
  FormSection,
  FormSectionProps,
} from "@/app/_components/form/formSection";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { LocalizationKeys } from "@/i18n/i18n.models";

interface FormTextareaProps<TFieldValues extends FieldValues>
  extends Omit<FormSectionProps<TFieldValues>, "render"> {}

const FormTextarea = <TFieldValues extends FieldValues>(
  props: FormTextareaProps<TFieldValues>
) => {
  const { id, placeholder, ...rest } = props;
  const { t } = useTranslationWrapper();
  return (
    <FormSection<TFieldValues>
      {...rest}
      render={({ field }) => (
        <textarea {...field} id={id} placeholder={t(placeholder as LocalizationKeys)} />
      )}
    />
  );
};

export default FormTextarea;
