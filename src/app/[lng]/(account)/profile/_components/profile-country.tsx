import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { getNames } from "i18n-iso-countries";
import ReactCountryFlag from "react-country-flag";

interface ProfileCountryProps {
  country: string;
}
const ProfileCountry = (props: ProfileCountryProps) => {
  const { country } = props;
  const { i18n } = useTranslationWrapper();
  const language = i18n.language;
  const names = getNames(language);

  return (
    <div className="profile__country">
      <ReactCountryFlag
        countryCode={country}
        svg
        cdnUrl="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.4.3/flags/1x1/"
        style={{ width: "25px", height: "25px", borderRadius: "100%" }}
      />
      <span>{names[country]}</span>
    </div>
  );
};

export default ProfileCountry;
