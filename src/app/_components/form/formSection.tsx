import React, { ReactElement } from "react";
import {
  useFormContext,
  FieldValues,
  FieldPath,
  Controller,
  ControllerRenderProps,
  ControllerFieldState,
  UseFormStateReturn,
} from "react-hook-form";
import { useTranslation } from "react-i18next";
import { ErrorKeys, LocalizationKeys } from "@/i18n/i18n.models";
import { Message } from "yup";

export interface ValidationError {
  key: string;
  values?: { [key: string]: any };
}

export interface FormSectionProps<TFieldValues extends FieldValues> {
  id?: string;
  label?: LocalizationKeys;
  isRequired?: boolean;
  name: FieldPath<TFieldValues>;
  blockClassName?: string;
  render: ({
    field,
    fieldState,
    formState,
  }: {
    field: ControllerRenderProps<TFieldValues, FieldPath<TFieldValues>>;
    fieldState: ControllerFieldState;
    formState: UseFormStateReturn<TFieldValues>;
  }) => ReactElement;
  placeholder?: string | LocalizationKeys;
}

export const errorKey = (key: ErrorKeys): Message => ({
  key: `errors.${key}`,
});

export function FormSection<TFieldValues extends FieldValues>(
  props: FormSectionProps<TFieldValues>
) {
  const { isRequired, label, name, render, blockClassName, id } = props;
  const context = useFormContext<TFieldValues>();
  const { t } = useTranslation();

  if (!context) {
    console.error("FormSection must be used within a FormProvider");
    return null;
  }

  const {
    control,
    formState: { errors },
  } = context;

  const getMessage = () => {
    const e = errors?.[name];

    if (e == null) return null;

    if (typeof e?.message === "string") {
      if (e?.type == "typeError") return;
      return t(`errors.${e?.type}`);
    }

    const validationError = e?.message as ValidationError;
    if (validationError != null) {
      const { key, values } = validationError;

      const res = t(key, {
        ...values,
      });
      return res;
    }
    return null;
  };

  const error = getMessage();

  return (
    <div className={blockClassName}>
      {label && (
        <label htmlFor={id}>
          {t(label)}
          {isRequired && <span className="required">*</span>}
        </label>
      )}
      <Controller name={name} control={control} render={render} />
      {error && <span className="error">{error.toString()}</span>}
    </div>
  );
}
