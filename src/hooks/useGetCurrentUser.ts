import { useGetUserByIdQuery } from "@/api/userApi/userApi";
import { selectDecodedToken } from "@/store/auth.slice";
import { useAppSelector } from "@/store/store";

export const useGetCurrentUser = () => {
  const decodedToken = useAppSelector(selectDecodedToken);

  const { data: user } = useGetUserByIdQuery(decodedToken?.id!, {
    skip: !decodedToken,
  });
  return user;
};
