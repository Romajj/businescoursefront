import { Autocomplete, AutocompleteProps } from "@mui/material";

export interface CustomAutocompleteProps
  extends Omit<AutocompleteProps<any, false, false, false>, "renderInput"> {
  options: { key: string; value: string }[];
  onChange?: (event: any, key: string | null) => void;
  value?: any;
  id?: string;
}

const CustomAutocomplete = (props: CustomAutocompleteProps) => {
  const { id, onChange, value, options } = props;

  const selectedOption = options.find((opt) => opt.key === value) || null;
  return (
    <Autocomplete
      renderInput={(params) => (
        <div ref={params.InputProps.ref} className="select-container">
          <input type="text" id={id} {...params.inputProps} />
        </div>
      )}
      slotProps={{
        paper: {
          style: {
            fontSize: "1.6rem",
            lineHeight: "1.6",
          },
          className: "select-popup",
        },
        listbox: {
          className: "select-option-list",
        },
      }}
      renderOption={(props, option) => (
        <li {...props} key={option.key} className="select-option">
          {option.value}
        </li>
      )}
      options={options}
      getOptionLabel={(option) => option.value}
      onChange={(event, option) => {
        if(!onChange) return;
        onChange(event, option ? option.key : null);
      }}
      value={selectedOption}
    />
  );
};

export default CustomAutocomplete;
