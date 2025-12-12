import { getFileSrc } from "@/helpers/file.helper";

interface AvatarProps {
  avatar?: string;
  bonuses: number;
}

const Avatar = (props: AvatarProps) => {
  const { avatar, bonuses } = props;

  return (
    <div className="profile__avatar">
      <div className="avatar-wrap">
        <div className="img-container">
          <img src={avatar ? getFileSrc(avatar) : "/img/portrait.jpg"} />
        </div>
        <div className="bonuses">
          <div className="icon">
            <img src="/img/icons/account/diamond-main.svg" />
          </div>
          <div className="text">{bonuses}</div>
        </div>
      </div>
    </div>
  );
};

export default Avatar;