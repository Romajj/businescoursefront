export interface TeamMemberCardProps {
  name: string;
  role: string;
  description: string;
  imageSrc: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
  };
}

const TeamMemberCard = (props: TeamMemberCardProps) => {
  const { name, role, description, imageSrc, socialLinks } = props;
  return (
    <div className="our-team__item">
      <div className="img-container">
        <img src={imageSrc} alt={name} />
      </div>
      <h3>{name}</h3>
      <span className="role">{role}</span>
      <p className="text">{description}</p>
      {socialLinks && (
        <div className="social">
          {socialLinks.facebook && (
            <a href={socialLinks.facebook} className="fb" target="_blank" rel="noopener noreferrer"></a>
          )}
          {socialLinks.instagram && (
            <a href={socialLinks.instagram} className="instagram" target="_blank" rel="noopener noreferrer"></a>
          )}
        </div>
      )}
    </div>
  );
};

export default TeamMemberCard;