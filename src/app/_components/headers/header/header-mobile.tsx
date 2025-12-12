import React from "react";
import { useWindowScroll } from "react-use";
import MainMenu from "@/app/_components/headers/main-menu";
import Logo from "@/app/_components/headers/logo";
import AddressItem, {
  AddressItemProps,
} from "@/app/_components/headers/address-item";
import { useRouter } from "next/navigation";

const addressItems: AddressItemProps[] = [
  {
    className: "location-link",
    imgSrc: "/img/icons/location-white.svg",
    text: "02000, Україна, м.Київ, вулиця Велика Васильківська, 10",
    link: "#",
  },
  {
    className: "tel-link",
    imgSrc: "/img/icons/call-white.svg",
    text: "+380671111111",
    link: "tel:+380671111111",
  },
  {
    className: "email-link",
    imgSrc: "/img/icons/email-white.svg",
    text: "info@gmail.com",
    link: "mailto:info@gmail.com",
  },
];

const socialItems = [
  {
    className: "instagram",
    href: "#",
  },
  {
    className: "fb",
    href: "#",
  },
];

const HeaderMobile = () => {
  const router = useRouter();
  const { y } = useWindowScroll();
  const scrolled = y > 0;
  return (
    <div className={`header header-mobile${scrolled ? " scroll" : ""}`}>
      <div className="overlay none"></div>
      <div className="container">
        <Logo onClick={() => router.push("/")}/>

        <div className="menu-btns">
          <img src="/img/icons/open.svg" className="menu-btn-open" />
          <img src="/img/icons/close.svg" className="menu-btn-close none" />
        </div>

        <div className="header-mobile-wrap none">
          <Logo />
          <MainMenu />

          <address>
            {addressItems.map((item, index) => (
              <AddressItem key={index} {...item} />
            ))}
          </address>

          <div className="social">
            {socialItems.map((item) => (
              <a key={item.className} href={item.href} className={item.className} target="_blank" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderMobile;
