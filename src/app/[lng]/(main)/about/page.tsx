"use client"
import "../../../../../public/css/about.css";
import "../../../../../public/css/styles-to-sections.css";
import CapabilitiesBlock from "./_components/capabilities/capabilities-block";
import ContactsBlock from "./_components/contact-block";
import MainBlockAbout from "./_components/main/main-block";
import OurPartnersBlock from "./_components/partners/our-partners-block";
import OurTeamBlock from "./_components/team/our-team-block";

const Page = () => {
  return (
    <>
      <MainBlockAbout />
      <CapabilitiesBlock />
      <OurTeamBlock />
      <OurPartnersBlock />
      <ContactsBlock />
    </>
  );
};

export default Page;
