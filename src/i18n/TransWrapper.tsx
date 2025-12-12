import React from "react";
import { Trans, useTranslation } from "react-i18next";
import { LocalizationKeys } from "./i18n.models";

export interface TransWrapperProps {
  i18nKey: LocalizationKeys;
  components?: { [key: string]: any };
  value?: { [key: string]: any };
}

const TransWrapper = (props: TransWrapperProps) => {
  const { i18nKey, components, value } = props;
  const { t } = useTranslation();


  const style = {
    b: <b></b>,
  };

  return (
    <Trans
      t={t}
      i18nKey={i18nKey}
      components={{ ...style, ...components }}
      values={value}
    />
  );
};

export default TransWrapper;
