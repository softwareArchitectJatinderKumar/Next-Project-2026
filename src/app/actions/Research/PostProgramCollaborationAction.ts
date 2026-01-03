

"use server";
import axios from "axios";
import https from "https";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import urls from "@/app/url";

export async function PostProgramCollaborationAction(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  // Create an HTTPS agent to disable SSL certificate validation if needed.
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  // If the formData has a getHeaders method (like from the 'form-data' package), use it.
  const formHeaders = (formData as any).getHeaders ? (formData as any).getHeaders() : {}; 
  

  // Merge our custom headers with the formData headers.
  const headers = {
    Authorization: `Bearer ${session.user.token}`,
    ...formHeaders
    // Do NOT manually set Content-Type if formData headers are available.
  };

  console.log("Sending payload with headers:", headers);

  try {
    const response = await axios.post(
     // "https://localhost:7269/api/ProgramColla/GetInsertProgramColla",
          `${urls.baseurl}/ProgramColla/GetInsertProgramColla`,
      
      formData,
      {
        headers,
        httpsAgent: agent,
      }
    );
    console.log("Response from API:", response.data);
    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    console.error("Error in PostProgramCollaborationAction:", error);
    return {
      message: "Data fetching failed.",
      status: "error",
    };
  }
}


