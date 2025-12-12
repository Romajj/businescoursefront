"use client";

import * as yup from "yup";
import "../../../../../public/css/styles-to-sections.css";
import "../../../../../public/css/contacts.css";
import SubmitButton from "@/app/_components/buttons/submit-button";
import MainContainer from "@/app/_components/containers/main-container";
import { CustomForm } from "@/app/_components/form/customForm";
import FormInput from "@/app/_components/form/form-input";
import FormTextarea from "@/app/_components/form/form-textarea";
import AddressItem, { AddressItemProps } from "@/app/_components/headers/address-item";
import Subtitle from "@/app/_components/subtitle";
import TextGrayBlock from "@/app/_components/text-block/text-gray-block";
import { useTranslation } from "react-i18next";
import ContactsInfoBlock from "./_components/contacts-info/contacts-info-block";
import ContactsFormBlock from "./_components/contacts-form/contacts-form-block";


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

const Page = () => {
  const { t } = useTranslation();


  return (
    <>
      <ContactsInfoBlock />
      <ContactsFormBlock />
    </>
  );
};

export default Page;