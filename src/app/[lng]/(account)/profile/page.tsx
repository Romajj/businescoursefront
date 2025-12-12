"use client";
import AllBannersWrapper from "../_components/all-banners-wrapper";
import Avatar from "./_components/avatar";
import ProfileCountry from "./_components/profile-country";
import ProfileInfo from "./_components/profile-info";
import { useGetCurrentUser } from "@/hooks/useGetCurrentUser";

const ProfilePage = () => {
    const user = useGetCurrentUser();

  return (
    <AllBannersWrapper>
      <div className="profile">
        <Avatar avatar={user?.avatar} bonuses={30}/>
        <ProfileInfo user={user}/>
        <ProfileCountry country={user?.country || ""}/>
      </div>
    </AllBannersWrapper>
  );
};

export default ProfilePage;
