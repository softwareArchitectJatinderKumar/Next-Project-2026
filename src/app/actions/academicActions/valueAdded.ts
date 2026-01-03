'use server'
import { authOptions } from "@/utils/authOptions"
import { getServerSession } from "next-auth"
import https from "https";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import axios from "axios";
import urls from "@/app/url";

export async function getSessionData() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = { routeKey :"academic.CourseSessions",  method : "Post",
    body : {

    },
    isFormData : false,
    isQueryString : false };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };

  const agent = new https.Agent({ rejectUnauthorized: false });

  try {
    const response = await axios.post(
       `${urls.baseurl}/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent, 
      }
    );

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    let errorMessage = "An unknown error occurred";
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}
  
export async function getDetailsWithSession({sessionyear}:{sessionyear:string}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = { routeKey :"academic.BindCourseSessions",  method : "Post",
    body : {
       session:sessionyear
    },
    isFormData : false,
    isQueryString : false };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
       `${urls.baseurl}/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent, 
      }
    );

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    let errorMessage = "An unknown error occurred";
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

interface DownloadResponse {
  message: string;
  status: "success" | "error";
  ApiData?: string;
}

export async function DownloadCertificate(Data: string): Promise<DownloadResponse> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.token) {
      return { message: "Authentication required", status: "error" };
    }

    const agent = new https.Agent({ rejectUnauthorized: false });

    const response = await axios.post(
      `${urls.baseurl}/Rdlreports/DownloadReport`,
      { data: Data },
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent,
        responseType: "arraybuffer",
        timeout: 30000,
      }
    );

    if (!response.data || response.data.byteLength === 0) {
      return { message: "Empty PDF response from server", status: "error" };
    }

    // Optional sanity check
    const header = new Uint8Array(response.data.slice(0, 4));
    if (header[0] !== 0x25 || header[1] !== 0x50 || header[2] !== 0x44 || header[3] !== 0x46) {
      console.error("Invalid PDF header:", header);
      return { message: "Invalid PDF format received", status: "error" };
    }

    return {
      message: "PDF generated successfully",
      status: "success",
      ApiData: Buffer.from(response.data).toString("base64"),
    };
  } catch (error: any) {
    console.error("PDF generation error:", error);
    let msg = "Failed to generate PDF";
    if (axios.isAxiosError(error)) {
      msg = error.response?.data?.message || error.message || msg;
    } else if (error instanceof Error) {
      msg = error.message;
    }
    return { message: msg, status: "error" };
  }
}    
   