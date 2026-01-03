

"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";

export async function uploadDocument(Data:any,salaryslip:any,bankstatement:any,monthlyreport:any,attendance:any,supportdoc:any): Promise<any> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) {
    throw new Error("Unauthorized - No token found");
  }

  const formData = new FormData();
  formData.append('Data', Data);
  formData.append('salaryslip', salaryslip);
  formData.append('bankstatement',bankstatement);
  formData.append('monthlyreport',monthlyreport);
  formData.append('attendance',attendance);
  formData.append('supportdoc',supportdoc);

  // console.log("formin",formData);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  try {
    const response = await axios.post(
      `${urls.baseurl}/OJT/UploadOJTDocument`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
        },
        httpsAgent: agent,
      }
    );

    // Return both the success status and the API's response message
    return {
      status: "success",
      message: response.data.message || "File uploaded successfully",
      apiResponse: response.data // Include full API response
    };
  } catch (error: unknown) {
    let errorMessage = "An unknown error occurred";
    let apiErrorResponse = null;

    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || 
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
      apiResponse: apiErrorResponse // Include API error response if available
    };
  }
}