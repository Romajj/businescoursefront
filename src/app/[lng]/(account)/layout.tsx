"use client";
import WhiteHeaderDesktop from "@/app/_components/headers/white-header/white-header-desktop";
import WhiteHeaderMobile from "@/app/_components/headers/white-header/white-header-mobile";
import "../../../../public/css/account.css";
import AccountWrapper from "./_components/account-wrapper";
import Footer from "@/app/_components/footer/footer";

const Layout = (props: { children: React.ReactNode }) => {
  return (
    <>
      <header>
        <WhiteHeaderDesktop />
        <WhiteHeaderMobile />
      </header>
      <AccountWrapper>{props.children}</AccountWrapper>
      <Footer />
    </>
  );
};

export default Layout;
