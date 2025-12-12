"use client";
import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { LocalizationKeys } from "@/i18n/i18n.models";
import { useTranslation } from "react-i18next";

interface TabItemModel {
  title: LocalizationKeys;
  link: string;
}

const tabItems: TabItemModel[] = [
  {
    title: "auth.register",
    link: "/registration",
  },
  {
    title: "auth.login_second",
    link: "/login",
  },
];

const Tabs = () => {
  const path = usePathname();
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <div className="tab-titles">
      {tabItems.map((item, index) => (
        <div
          key={index}
          className={`tab-title btn ${
            path.endsWith(item.link) ? "active" : ""
          }`}
          onClick={() => router.push(item.link)}
        >
          {t(item.title)}
        </div>
      ))}
    </div>
  );
};

export default Tabs;
