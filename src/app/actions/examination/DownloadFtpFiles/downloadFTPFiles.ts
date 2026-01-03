"use server";

import axios from "axios";
import https from "https";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import urls from "@/app/url";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";

export async function downloadFTPFiles(Data: string) {
  console.log("downloadFTPFiles Data:", Data);
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  let requestBody = {
    data: Data,
  };
  console.log("Request Body:", requestBody);
  console.log("Using Token:", session?.user?.token);
  try {
    const response = await axios.post(
      `${urls.baseurl}/Examination/DownloadFTPFiles`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`, // Add the Bearer token from process.env
          "Content-Type": "application/json", // Specify the content type
          "Cache-Control": "no-store", // Disable caching
        },
        httpsAgent: agent,
        responseType: "arraybuffer", // Expecting binary data
      }
    );
    const base64Data = Buffer.from(response.data, "binary").toString("base64");

    console.log("API Response:", response);
    const ApiData = base64Data;
    console.log("Download FTP Files RESPONSE", ApiData);
    return {
      message: "Files downloaded successfully!",
      status: "success",
      ApiData,
    };
  } catch (error) {
    return {
      message: "File download failed.",
      status: "error",
    };
  }
}
