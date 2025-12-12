import MainContainer from "@/app/_components/containers/main-container";
import TeamMemberCard, { TeamMemberCardProps } from "./team-member-card";
import { useTranslation } from "react-i18next";

const OurTeamBlock = () => {
  const { t } = useTranslation();

const teamMembers: TeamMemberCardProps[] = [
  {
    name: "Amanda Fisher",
    role: "lorem ipsum",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
    imageSrc: "/img/course-main-img-1.jpg",
    socialLinks: { facebook: "#", instagram: "#" }
  },
  {
    name: "Amanda Fisher",
    role: "lorem ipsum", 
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
    imageSrc: "/img/course-main-img-1.jpg",
    socialLinks: { facebook: "#", instagram: "#" }
  },
  {
    name: "Amanda Fisher",
    role: "lorem ipsum",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod", 
    imageSrc: "/img/course-main-img-1.jpg",
    socialLinks: { facebook: "#", instagram: "#" }
  }
];

  return (
    <MainContainer sectionClassName="our-team gray-bg">
      <div className="subtitle">{t("about.team.title")}</div>
      <h2>{t("about.team.heading")}</h2>
      <p className="text-gray">
        {t("about.team.description")}
      </p>
      <div className="our-team__items grid-3">
        {teamMembers.map((member, index) => (
          <TeamMemberCard key={index} {...member} />
        ))}
      </div>
    </MainContainer>
  );
};

export default OurTeamBlock;
