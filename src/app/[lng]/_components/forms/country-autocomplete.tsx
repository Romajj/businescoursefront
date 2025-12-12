import FormAutocomplete from "@/app/_components/form/form-autocomplete";
import { useCountryNames } from "@/hooks/useCountryNames";

const CountryAutocomplete = () => {
  const { countryNames } = useCountryNames();

  return (
    <FormAutocomplete
      name={"country"}
      label={"auth.country"}
      options={countryNames}
    />
  );
};

export default CountryAutocomplete;
