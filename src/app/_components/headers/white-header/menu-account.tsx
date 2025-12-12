"use client";
import React from "react";
import { LocalizationKeys } from "@/i18n/i18n.models";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import { usePathname } from "next/navigation";
import { removeToken } from "@/store/auth.slice";
import { useAppDispatch } from "@/store/store";
import Link from "next/link";
import MiniCalendar from "./mini-calendar";

interface MenuAccountItem {
  title: LocalizationKeys;
  link: string;
}

interface MenuAccountProps {
  className?: string;
}

const menuAccountItems: MenuAccountItem[] = [
  {
    title: "account.my_profile",
    link: "/profile",
  },
  {
    title: "account.my_courses",
    link: "/my-courses",
  },
  {
    title: "account.favorites",
    link: "/wish-list",
  },
  {
    title: "account.my_certificates",
    link: "/my-certificates",
  },
  {
    title: "account.personal_offers",
    link: "/offers",
  },
  {
    title: "account.calendar",
    link: "/calendar",
  }
];

const MenuAccount = (props: MenuAccountProps) => {
  const { className } = props;
  const { t } = useTranslationWrapper();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const logout = () => dispatch(removeToken());

  return (
    <nav className={className}>
      <ul>
        {menuAccountItems.map((item, index) => (
          <li
            key={index}
            className={pathname.includes(item.link) ? "active" : ""}
          >
            <Link href={item.link} className="scroll-link">
              {t(item.title)}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/" className="scroll-link" onClick={logout}>
            {t("account.logout")}
          </Link>
        </li>
      </ul>
      <MiniCalendar className="account-mini-calendar" />
    </nav>
  );
};

export default MenuAccount;
