import Contact from "@/app/[lng]/_components/contact";
import MainContainer from "@/app/_components/containers/main-container";

const ContactsBlock = () => {
  return (
    <MainContainer sectionClassName="contact">
      <div className="content">
        <div>
          <Contact />
        </div>
      </div>
    </MainContainer>
  );
};
export default ContactsBlock;
