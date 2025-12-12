import { GetUserByIdResponse } from "@/api/userApi/userModels";
import EmptyButton from "@/app/_components/buttons/empty-button";
import { useRouter } from "next/navigation";

interface ProfileInfoProps {
  user?: GetUserByIdResponse;
}

const ProfileInfo = (props: ProfileInfoProps) => {
  const { user } = props;
  const router = useRouter();

  return (
    <div className="profile__info">
      <div className="name">{user?.fullName}</div>
      <p>{user?.description}</p>
      <div className="links">
        <a href={`tel:${user?.phone}`} className="tel">
          {user?.phone}
        </a>
        <a href={`mailto:${user?.email}`} className="email">
          {user?.email}
        </a>
      </div>

      <div className="btns">
        <EmptyButton
          title="account.edit_profile"
          onClick={() => router.push("/profile/edit")}
        />
        <EmptyButton title="account.change_password" />
      </div>
    </div>
  );
};

export default ProfileInfo;
