"use client";
import React from "react";
import MainWrapper from "@/app/[lng]/(auth)/_components/main-wrapper";
import { useRouter } from "next/navigation";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import EmptyButton from "@/app/_components/buttons/empty-button";
import FilledButton from "@/app/_components/buttons/filled-button";
import LogoWithTitle from "@/app/_components/common/logo-title-text";
import "../../../../../public/css/registration-and-login-page.css";

const Page = () => {
  const router = useRouter();
  const { t } = useTranslationWrapper();

  return (
    <MainWrapper>
      <LogoWithTitle title="auth.success_registration_title">
        <p>{t("auth.description")}</p>
      </LogoWithTitle>
      <FilledButton
        onClick={() => router.push("/questionary")}
        title={"auth.go_to_profile"}
      />
      <EmptyButton title={"auth.go_to_main"} onClick={() => router.push("/")} />
    </MainWrapper>
  );
};

export default Page;
