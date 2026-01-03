"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";

export async function SaveCohortCertificateDetails(Data: any) {

  const session = await getServerSession(authOptions);

  
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });


  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }


  const requestBody = {
    data: Data,
  };
;
  const url = "https://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal";

  try {

    const response = await axios.post(url, requestBody, {
      headers: {
        Authorization: `Bearer ${session.user.token}`,
        "Content-Type": "application/json",
      },
      httpsAgent: agent,
    });

    const ApiData = response.data;

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    console.error("API error:", error);

    return {
      message:
        error.response?.data?.message || error.message || "Unknown error",
      status: "error",
    };
  }
}



export async function getsavecohortAction(Data: any) {

  const session = await getServerSession(authOptions);

  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

 
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const requestBody = {
    data: Data,
  };


  const url = "https://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal";

  try {
 

    const response = await axios.post(url, requestBody, {
      headers: {
        Authorization: `Bearer ${session.user.token}`,
        "Content-Type": "application/json",
      },
      httpsAgent: agent,
    });


    const ApiData = response.data;

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    console.error("API error:", error);

    return {
      message:
        error.response?.data?.message || error.message || "Unknown error",
      status: "error",
    };
  }
}




// File upload API
export async function fileUpload(
  Data: any,
  files: File[] | File
): Promise<any> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) {
    throw new Error("Unauthorized - No token found");
  }

  const formData = new FormData();
  formData.append("Data", Data);

  // Handle single or multiple files
  if (Array.isArray(files)) {
    files.forEach((file, index) => {
      formData.append(`file${index}`, file);
    });
  } else {
    formData.append("file", files);
  }
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  try {
    const response = await axios.post(
      "https://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal",
      formData,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
        },
        httpsAgent: agent,
      }
    );

    return {
      status: "success",
      message: response.data.message || "File uploaded successfully",
      apiResponse: response.data, // Include full API response
    };
  } catch (error: unknown) {
    let errorMessage = "An unknown error occurred";
    let apiErrorResponse = null;

    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "API request failed";
      apiErrorResponse = error.response?.data;

      if (error.response?.status) {
        errorMessage = `[${error.response.status}] ${errorMessage}`;
      }
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return {
      status: "error",
      message: errorMessage,
      apiResponse: apiErrorResponse,
    };
  }
}