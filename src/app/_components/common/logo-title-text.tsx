import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import Logo from "./logo";
import { LocalizationKeys } from "@/i18n/i18n.models";
import CustomTitle from "./custom-title";

interface LogoWithTitleProps {
  title?: LocalizationKeys;
  text?: LocalizationKeys;
  children?: React.ReactNode;
}
//TODO LAST зробити це як конструктор ромчик
const LogoWithTitle = (props: LogoWithTitleProps) => {
  const { title, text, children } = props;
  const { t } = useTranslationWrapper();
  return (
    <div className="form-content pb-5">
      {title && <CustomTitle title={title} />}
      {text && <p>{t(text)}</p>}
      {children}
    </div>
  );
};

export default LogoWithTitle;
