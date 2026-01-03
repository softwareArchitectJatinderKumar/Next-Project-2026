

// "use server";
// import axios from "axios";
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/utils/authOptions";
// import https from "https";
// import urls from "@/app/url";

// export async function OJTApplyOffer(Data: string) {
//     const session = await getServerSession(authOptions);


//     const agent = new https.Agent({
//         rejectUnauthorized: false, // Disable SSL certificate validation
//     });



//     let requestBody = {
//         data: Data, 
    
//     };

//     try {
//         const response = await axios.post(
//             `${urls.baseurl}/OJT/OJTApply`,
//             requestBody,
//             {
//                 headers: {
//                     Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
//                     "Content-Type": "application/json", // Content type is JSON
//                 },
//                 httpsAgent: agent, // Disable SSL certificate verification
//             }
//         );

//         const ApiData = response.data;

//         return {
//             message: " data fetched successfully",
//             status: "success",
//             ApiData, // Return the decrypted data
//         };
//     } catch (error: unknown) {

//         let errorMessage = "An unknown error occurred";

//         if (error instanceof Error) {
//             errorMessage = error.message;
//         } else if (axios.isAxiosError(error)) {
//             errorMessage = error.response?.data?.message || error.message || "API request failed";
//         }
//         return {
//             message: errorMessage,
//             status: "error",
//         };
//     }
// }



"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";

export async function OJTApplyOffer(Data:string, nocFile: File,offerLetter:File): Promise<any> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) {
    throw new Error("Unauthorized - No token found");
  }

  const formData = new FormData();
  formData.append('Data', Data);
  formData.append('noc', nocFile);
  formData.append('offerletter', offerLetter);

  // console.log("formin",formData);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  try {
    const response = await axios.post(
      `${urls.baseurl}/OJT/OJTApply`,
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
      apiResponse: response.data 
      // Include full API response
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