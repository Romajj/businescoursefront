"use client";

import Footer from "@/app/_components/footer/footer";
import HeaderDesktop from "@/app/_components/headers/header/header-desktop";
import HeaderMobile from "@/app/_components/headers/header/header-mobile";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout = (props: MainLayoutProps) => {
  const { children } = props;
  return (
    <>
      <header>
        <HeaderDesktop />
        <HeaderMobile />
      </header>
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default MainLayout;
