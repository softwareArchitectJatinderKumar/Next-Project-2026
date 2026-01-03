"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";
import { redirect } from "next/navigation";

export async function getmenuAction(Data:any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
 

  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
    const response = await axios.post(
      `${urls.baseurl}/Profile/DisplayMenu`,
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
      message: "Menu data fetched successfully",
      status: "success",
      ApiData, // Return the decrypted data
    };
  } catch (error: unknown) {
        console.log(error);
        let errorMessage = "An unknown error occurred";

        if (error instanceof Error) {
            errorMessage = error.message;
            
        } else if (axios.isAxiosError(error)) {
            errorMessage = error.response?.data?.message || error.message || "API request failed";
        
        }
        return {
            message: errorMessage,
            status: "error",
        };
    }
}



// "use server";

// import { apiPost } from "@/app/api/services/auth/apiClient";


// export async function getmenuAction() {
//   // Pass `useCache = true`
//   const formfields = {
//     Type: "S",

//     UmsWorking: "A",
//     NewMenu: "Y",
//   };
//   const res = await apiPost("/Profile/DisplayMenu", formfields, null, true);
//   return res;
// }