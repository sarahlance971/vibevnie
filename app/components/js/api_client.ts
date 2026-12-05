import axios, { AxiosError } from "axios";

export const postRequest = async (
  url: string,
  data: unknown,
  userId: string,
) => {
  try {
    const { data: info } = await axios.post(url, {
      ...(data as object),
      userId,
    });
    return { message: "success", success: true, data: info };
  } catch (err) {
    const error = err as AxiosError;
    const data = error.response
      ? (error.response!.data as { message: string })
      : ({ message: "Some error occured" } as { message: string });
    return { message: data.message, success: false, data: null };
  }
};
