import { callApi } from "@/types/api-call"
import { UserResponseType, UserType } from "@/types/user";

export const getDiscover = async (token: string) => {
  try {
    const response = await callApi({
      token,
      url: `/match/discover`,
      method: "GET",
    }) as UserResponseType[];

    return response;
  } catch (error: any) {
    return {
      status: error.statusCode,
      message: error.message
    }
  }
}