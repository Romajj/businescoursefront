"use client";
import React from "react";
import MainWrapper from "@/app/[lng]/(auth)/_components/main-wrapper";
import { useRouter } from "next/navigation";
import LogoWithTitle from "@/app/_components/common/logo-title-text";
import EmptyButton from "@/app/_components/buttons/empty-button";
import FilledButton from "@/app/_components/buttons/filled-button";
import "../../../../../public/css/registration-and-login-page.css";

const Page = () => {
  const router = useRouter();

  return (
    <MainWrapper>
      <LogoWithTitle title="resetPassword.password_changed_successfully" />
      <FilledButton
        onClick={() => router.push("/profile")}
        title={"auth.go_to_profile"}
      />
      <EmptyButton title={"auth.go_to_main"} onClick={() => router.push("/")} />
    </MainWrapper>
  );
};

export default Page;
