import { FieldPath, FieldValues } from "react-hook-form";
import CustomAutocomplete, {
  CustomAutocompleteProps,
} from "../common/custom-autocomplete";
import { FormSection } from "./formSection";
import { LocalizationKeys } from "@/i18n/i18n.models";

interface FormAutocompleteProps<TFieldValues extends FieldValues>
  extends CustomAutocompleteProps {
  name: FieldPath<TFieldValues>;
  label: LocalizationKeys;
  disabled?: boolean;
  blockClassName?: string;
}

const FormAutocomplete = <TFieldValues extends FieldValues>(
  props: FormAutocompleteProps<TFieldValues>
) => {
  const {
    name,
    label,
    options,
    className,
    blockClassName,
    id = "",
    ...rest
  } = props;

  return (
    <FormSection<TFieldValues>
      label={label}
      name={name}
      blockClassName={blockClassName}
      render={({ field }) => {
        const { onChange, ...restField } = field;
        return (
          <CustomAutocomplete
            id={id}
            options={options}
            className={className}
            {...rest}
            {...restField}
            onChange={(_: any, key: string | null) =>
              onChange(key ?? null)
            }
          />
        );
      }}
    />
  );
};

export default FormAutocomplete;
