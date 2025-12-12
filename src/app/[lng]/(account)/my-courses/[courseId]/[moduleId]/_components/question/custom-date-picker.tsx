import {
  FormSection,
  FormSectionProps,
} from "@/app/_components/form/formSection";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { useRef, useState } from "react";
import { FieldValues } from "react-hook-form";

interface FormDatePickerProps<TFieldValues extends FieldValues>
  extends Omit<FormSectionProps<TFieldValues>, "render"> {}

const CustomDatePicker = <TFieldValues extends FieldValues>(
  props: FormDatePickerProps<TFieldValues>
) => {
  const { ...rest } = props;
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <FormSection<TFieldValues>
      {...rest}
      render={({ field }) => (
        <div className="date" ref={ref} onClick={() => setOpen(true)}>
          <div className="text">{inputRef.current?.value}</div>
          <div className="icon">
            <img src="/img/icons/account/calendar-black.svg" />
          </div>
          <DatePicker
            {...field}
            value={field.value ? dayjs(field.value) : null}
            onChange={(newValue) => {
                field.onChange(newValue ? dayjs(newValue) : null)
            }}
            inputRef={inputRef}
            open={open}
            onClose={() => setOpen(false)}
            className="none"
            slotProps={{
              popper: {
                anchorEl: ref.current,
                onMouseDown: (e: any) => e?.stopPropagation(),
              },
            }}
          />
        </div>
      )}
    />
  );
};

export default CustomDatePicker;
