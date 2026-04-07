import axios, {
  type ResponseType,
  type AxiosInstance,
  type AxiosResponse,
  type AxiosError,
} from "axios";

export const ApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

const REQUEST_TIMEOUT = 180000;

let requestClient: AxiosInstance;

requestClient = axios.create({
  baseURL: ApiUrl,
  timeout: REQUEST_TIMEOUT,
  withCredentials: true,
});

export const callApi = async ({
  token,
  url,
  method = "GET",
  data = undefined,
  headers = {},
}: CallApi): Promise<unknown | undefined> => {
  
  const config = {
    url,
    method,
    data,
    headers: {
      Authorization: `Bearer ${token ?? ""}`,
      'Content-Type': 'application/json',
      ...headers,
    },
    responseType: "json" as ResponseType,
  };

  return await requestClient
    .request(config)
    .then((response: AxiosResponse) => {
      return response.data;
    })
    .catch(async (thrown: AxiosError) => {
      if (thrown?.response?.status === 401 || thrown?.response?.status === 403) {
        //logout();
        return {
          status: 401
        }
      } else {
        throw thrown.response?.data || thrown.message;
      }
    });
};


export const logout = async (): Promise<void> => {
  try {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    document.cookie = "authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT;";
    
    if (typeof window !== "undefined") {
      window.location.href = "/auth";
    }
  } catch (error) {
    console.error("Error during logout:", error);
  }
};

export interface CallApi {
  token: string;
  url: string;
  data?: any;
  method?: "POST" | "GET" | "PUT" | "DELETE" | "PATCH";
  headers?: Record<string, string>;
}