import MainContainer from "@/app/_components/containers/main-container";
import AddressItem, {
  AddressItemProps,
} from "@/app/_components/headers/address-item";
import Subtitle from "@/app/_components/subtitle";
import TextGrayBlock from "@/app/_components/text-block/text-gray-block";
import { useTranslation } from "react-i18next";

const addressItems: AddressItemProps[] = [
  {
    className: "location",
    imgSrc: "",
    text: "м. Львів",
    link: "#",
  },
  {
    className: "tel",
    imgSrc: "",
    text: "+38097 125 74 56",
    link: "tel:+380971257456",
  },
  {
    className: "email",
    imgSrc: "",
    text: "example@gmail.com",
    link: "mailto:example@gmail.com",
  },
];

const ContactsInfoBlock = () => {
  const { t } = useTranslation();

  return (
    <MainContainer
      sectionClassName="main-block contacts-info"
      additionalSectionContentClassName="grid-2"
    >
      <div className="media">
        <div className="img-container">
          <img src="/img/about.png" alt="Contact us" />
        </div>
      </div>
      <div className="text">
        <Subtitle text="contacts.title" />
        <h1>{t("contacts.main_title")}</h1>
        <TextGrayBlock text="contacts.description" />
        <address>
          {addressItems.map((item, index) => (
            <AddressItem key={index} {...item} />
          ))}
        </address>
      </div>
    </MainContainer>
  );
};

export default ContactsInfoBlock;
