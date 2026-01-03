
"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function OJTMonthHistory(Data: any) {
  const session = await getServerSession(authOptions);

console.log("view dertails action ",Data)
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });

   let requestBody = {
    data: Data,

  };

  try {
    const response = await axios.post(
      `${urls.baseurl}/OJT/OJTDocApprovalHistory`,
      // 'https://localhost:7118/api/OJTDashboard/AcademicDetailOJT',
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
          "Content-Type": "application/json", // Content type is JSON
        },
        httpsAgent: agent, // Disable SSL certificate verification
      }
    );

    const ApiData = response.data;

    return {
      message: "history data fetched successfully",
      status: "success",
      ApiData, // Return the decrypted data
    };
  } catch (error) {
 
    return {
     
      message: "User registration failed."+ error,
      status: "error",
    };
  }
}

