

"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";

export async function downlaodassignmnetAction(Data: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) throw new Error("Token is undefined");

  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  const requestBody = { data: Data };

  try {
    const response = await axios.post(
      `${urls.baseurl}/Profile/DownloadStudentAssignment`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent,
        responseType: "arraybuffer", // get raw binary
      }
    );

    // ✅ Convert binary → Base64 (safe to send to client)
    const base64Data = Buffer.from(response.data, "binary").toString("base64");

    return {
      message: "Download successful",
      status: "success",
      ApiData: base64Data, // send as Base64 string
    };
  } catch (error: any) {
    let errorMessage = "An unknown error occurred";
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }
    return { message: errorMessage, status: "error" };
  }
}
