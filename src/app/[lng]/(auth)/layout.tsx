"use client";
import React, { useLayoutEffect } from "react";
import "../../../../public/css/registration-and-login-page.css";
import { useAppSelector } from "@/store/store";
import { selectIsAuthenticated } from "@/store/auth.slice";
import { useRouter } from "next/navigation";
import MainWrapper from "@/app/[lng]/(auth)/_components/main-wrapper";
import LogoWithTitle from "@/app/_components/common/logo-title-text";

const Layout = (props: { children: React.ReactNode }) => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const router = useRouter();
  useLayoutEffect(() => {
    if (!isAuthenticated) return;

    router.replace("/");
  }, []);

  return (
    <MainWrapper>
      <LogoWithTitle title="auth.success_registration_title" />
      {props.children}
    </MainWrapper>
  );
};

export default Layout;
