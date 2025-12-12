"use client";
import AddressItem, { AddressItemProps } from "../address-item";
import Logo from "../logo";
import MainMenu from "../main-menu";
import FeedbackButton from "./feedback-button";
import MenuAccount from "./menu-account";
import NotificationButton from "./notification-button";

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

const WhiteHeaderMobile = () => {
  return (
    <div className="header scroll header-mobile">
      <div className="overlay none"></div>
      <div className="container">
        <Logo />
        <div className="header-btns">
          <NotificationButton />
          <FeedbackButton />
          <div className="menu-btns scroll">
            <img src="/img/icons/open-black.svg" className="menu-btn-open" />
            <img
              src="/img/icons/close-black.svg"
              className="menu-btn-close none"
            />
          </div>
        </div>
        <div className="header-mobile-wrap none">
          <Logo />
          <MainMenu>
            <MenuAccount />
          </MainMenu>
          <address>
            {addressItems.map((item, index) => (
              <AddressItem key={index} {...item} />
            ))}
          </address>
          {socialItems.map((item, index) => (
            <a key={index} href={item.href} className={item.className} target="_blank" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhiteHeaderMobile;
