import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { LocalizationKeys } from "@/i18n/i18n.models";
import LogoWithTitle from "@/app/_components/common/logo-title-text";

interface CustomTitleProps {
  title?: LocalizationKeys;
}

const CustomTitle = (props: CustomTitleProps) => {
  const { title } = props;
  const { t } = useTranslationWrapper();
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          color: "white",
          textAlign: "center",
          width: "100%",
          fontSize: "3.5vh",
          marginBottom: "1vh",
        }}
      >
          {/*Якщо не ламає стилі, то потрібно поставити ретурн*/}
        {t(title || "")}
      </h1>
    </div>
  );
};

export default CustomTitle;
