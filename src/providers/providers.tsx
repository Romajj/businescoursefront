"use client";
import React, { ReactNode, useEffect } from "react";
import { Provider } from "react-redux";
import { persistor, store } from "@/store/store";
import { SnackbarProvider } from "notistack";
import { PersistGate } from "redux-persist/integration/react";
import { useTranslation } from "react-i18next";
import { usePathname, useSearchParams } from "next/navigation";
import ModalWrapper from "@/modals/modal-wrapper";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

const Providers = (props: { children: ReactNode }) => {
  const { children } = props;
  const { i18n } = useTranslation();
  const pathName = usePathname();
  const searchParams = useSearchParams();
  useEffect(() => {
    const [first, second, ...rest] = pathName.split("/");
    const updatedPathname = `/${i18n.language}/${rest.join("/")}?${searchParams.toString()}`;
    window.history.replaceState(null, "", updatedPathname);
  }, [i18n.language, pathName]);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        <ModalWrapper>
          <SnackbarProvider />
          {children}
        </ModalWrapper>
      </PersistGate>
    </Provider>
    </LocalizationProvider>
  );
};

export default Providers;
