"use client";
import React from "react";
import { useWindowScroll } from "react-use";
import MainMenu from "@/app/_components/headers/main-menu";
import Logo from "@/app/_components/headers/logo";
import EmptyButton from "@/app/_components/buttons/empty-button";
import FilledButton from "@/app/_components/buttons/filled-button";
import LanguageSelector from "@/app/_components/language/language-selector";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { removeToken, selectIsAuthenticated } from "@/store/auth.slice";
import { useGetCurrentUser } from "@/hooks/useGetCurrentUser";
import ImageBackend from "../../common/image-backend";

const HeaderDesktop = () => {
  const router = useRouter();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const dispatch = useAppDispatch();
  const logout = () => dispatch(removeToken());
  const { y } = useWindowScroll();
  const user = useGetCurrentUser();
  
  const scrolled = y > 0;

  return (
    <div className={`header header-desktop${scrolled ? " scroll" : ""}`}>
      <div className="container">
        <Logo onClick={() => router.push("/")}/>
        <MainMenu />
        <div className="header-btns">
          {!isAuthenticated && (
            <>
              <EmptyButton
                title={"auth.login"}
                onClick={() => router.push("/login")}
              />
              <FilledButton
                title={"auth.register"}
                onClick={() => router.push("/registration")}
              />
            </>
          )}

          {isAuthenticated && (
            <FilledButton title={"header.logout"} onClick={logout} />
          )}
          <LanguageSelector arrowColor={scrolled ? "#111111" : undefined}/>
          {isAuthenticated && user && (
            <div className="account-avatar img-container">
              <ImageBackend fileName={user?.avatar} fallbackSrc="/img/portrait.jpg" onClick={() => router.push("/profile")} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeaderDesktop;
