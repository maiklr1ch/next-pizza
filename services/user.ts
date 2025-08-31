import { User } from "@prisma/client";
import { axiosInstance } from "./instance";
import { ApiRoutes } from "./constants";

export const getMe = async (): Promise<User> => {
  return (await axiosInstance.get<User>(ApiRoutes.USER_GET)).data;
}