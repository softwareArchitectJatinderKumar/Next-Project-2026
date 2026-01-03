"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions"; 
import https from "https";
import urls from "@/app/url";

export async function getDigitalLibraryAction(Data:any) {
  const session = await getServerSession(authOptions);


  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });

  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
  //  console.log('Data sssss');
    const response = await axios.post(
      `${urls.baseurl}/Academic/GetDigiLibraryStudent`,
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
    console.log('API Data isDigilibrary is',ApiData);

    return {
      message: "Digital Library data fetched successfully",
      status: "success",
      ApiData, // Return the decrypted data
    };
  } catch (error) {

    return {
      message: "Digital Library data failed.",
      status: "error",
    };
  }
}


// "use server";

// import { apiPost } from "@/app/api/services/auth/apiClient";


// export async function getDigitalLibraryAction() {
//   // Pass `useCache = true`
//     const formfields = {
//     VId: 0,
//   };
//   const res = await apiPost("/Academic/GetDigiLibraryStudent", formfields, null, true);
//   return res;
// }