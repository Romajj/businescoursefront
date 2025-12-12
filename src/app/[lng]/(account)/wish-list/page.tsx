"use client";
import EmptyListBanner from "../_components/empty-list-banner";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";
import CoursesItem, { CoursesItemProps } from "../../_components/popular-courses/popular-courses-item/popular-courses-item";
import { MediaEnum } from "../../_components/popular-courses/popular-courses-item/preview-media";

const courseItems: CoursesItemProps[] = [
  {
    id: "1",
    title: "Excepteur sint occaecat",
    description:
      "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus.",
    media: {
      src: "/video/v2.mp4",
      type: MediaEnum.VIDEO,
      label: "PEOPLE MANAGEMENT",
    },
    price: "50.00",
    someInfoItems: [
      {
        imgSrc: "/img/icons/doc-main-gradient.svg",
        text: "Lesson 10",
      },
      {
        imgSrc: "/img/icons/time-main-gradient.svg",
        text: "19h 30m",
      },
      {
        imgSrc: "/img/icons/user-main-gradient.svg",
        text: "Students 20+",
      },
    ],
    isFavorite: true,
  },
  {
    id: "2",
    title: "Excepteur sint occaecat",
    description:
      "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus.",
    media: {
      src: "/video/v2.mp4",
      type: MediaEnum.VIDEO,
      label: "PEOPLE MANAGEMENT",
    },
    price: "50.00",
    someInfoItems: [
      {
        imgSrc: "/img/icons/doc-main-gradient.svg",
        text: "Lesson 10",
      },
      {
        imgSrc: "/img/icons/time-main-gradient.svg",
        text: "19h 30m",
      },
      {
        imgSrc: "/img/icons/user-main-gradient.svg",
        text: "Students 20+",
      },
    ],
    isFavorite: true,
  },
  {
    id: "3",
    title: "Excepteur sint occaecat euismod dignissim",
    description:
      "Donec porttitor euismod dignissim. Nullam a lacinia ipsum, nec dignissim purus.",
    media: {
      src: "/img/course-preview.png",
      type: MediaEnum.IMAGE,
      label: "PEOPLE MANAGEMENT",
    },
    price: "50.00",
    someInfoItems: [
      {
        imgSrc: "/img/icons/doc-main-gradient.svg",
        text: "Lesson 10",
      },
      {
        imgSrc: "/img/icons/time-main-gradient.svg",
        text: "19h 30m",
      },
      {
        imgSrc: "/img/icons/user-main-gradient.svg",
        text: "Students 20+",
      },
    ],
    isFavorite: true,
  },
];

const WishListPage = () => {
  const { t } = useTranslationWrapper();
  return (
    <div>
      <h2>{t("account.wishlist.title")}</h2>
      <EmptyListBanner
        title={"account.wishlist.empty_title"}
        description={"account.wishlist.empty_description"}
      />
      <div className="wishlist-items grid-2">
        {courseItems.map((item, index) => (
          <CoursesItem key={index} {...item} />
        ))}
      </div>
    </div>
  );
};

export default WishListPage;
