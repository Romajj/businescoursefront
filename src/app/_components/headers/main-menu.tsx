import React from "react";
import { LocalizationKeys } from "@/i18n/i18n.models";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import Link from "next/link";

interface MenuItem {
  title: LocalizationKeys;
  link: string;
}

const menuItems: MenuItem[] = [
  {
    title: "header.courses",
    link: "/catalogue",
  },
  {
    title: "header.aboutus",
    link: "/about",
  },
  {
    title: "header.certificates",
    link: "/certificates",
  },
  {
    title: "header.feeds",
    link: "/testimonials",
  },
  {
    title: "header.contacts",
    link: "/contacts",
  },
];

const MainMenu = (props: { children?: React.ReactNode }) => {
  const translate = useTranslationWrapper();
  return (
    <div className="main-menu">
      <nav>
        <ul>
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link href={item.link} className="scroll-link">
                {translate.t(item.title)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {props.children}
    </div>
  );
};

export default MainMenu;
