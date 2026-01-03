

"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function OJTCompanyDetails(p0: null) {
  const session = await getServerSession(authOptions);


  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });

  const formfields = {
    RegNo: "0",

  };

  //  let requestBody = {
  //       data: reqId, 

  //   };

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  let splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formfields);

  // Encrypt the data
  const { Data } = encryptData(credentialsJson, splitValue[1]);

  let requestBody = {
    data: Data,

  };

  try {
    const response = await axios.post(
      `${urls.baseurl}/OJT/OJTDetail`,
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
console.log("m.V",ApiData)
    return {
      message: "message data fetched successfully",
      status: "success",
      ApiData, // Return the decrypted data
    };
  } catch (error) {

    return {
      message: "User registration failed.",
      status: "error",
    };
  }
}









// export async function OJTCompanyDetailsView(Data: any) {
//   const session = await getServerSession(authOptions);


//   const agent = new https.Agent({
//     rejectUnauthorized: false, // Disable SSL certificate validation
//   });



//   let requestBody = {
//     data: Data,

//   };

//   try {
//     const response = await axios.post(
//       `${urls.baseurl}/OJT/OJTDetail`,
//       requestBody,
//       {
//         headers: {
//           Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
//           "Content-Type": "application/json", // Content type is JSON
//         },
//         httpsAgent: agent, // Disable SSL certificate verification
//       }
//     );

//     const ApiData = response.data;
// console.log("K.v",ApiData)
//     return {
//       message: " data fetched successfully",
//       status: "success",
//       ApiData, // Return the decrypted data
//     };
//   } catch (error: unknown) {

//     let errorMessage = "An unknown error occurred";

//     if (error instanceof Error) {
//       errorMessage = error.message;
//     } else if (axios.isAxiosError(error)) {
//       errorMessage = error.response?.data?.message || error.message || "API request failed";
//     }
//     return {
//       message: errorMessage,
//       status: "error",
//     };
//   }
// }






// export async function OJTCompanyDetailsView(Data: any) {
//   const session = await getServerSession(authOptions);


//   const agent = new https.Agent({
//     rejectUnauthorized: false, // Disable SSL certificate validation
//   });

//    let requestBody = {
//     data: Data,

//   };

//   try {
//     const response = await axios.post(
//       `${urls.baseurl}/OJT/OJTDetail`,
//       // 'https://localhost:7118/api/OJTDashboard/AcademicDetailOJT',
//       requestBody,
//       {
//         headers: {
//           Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
//           "Content-Type": "application/json", // Content type is JSON
//         },
//         httpsAgent: agent, // Disable SSL certificate verification
//       }
//     );

//     const ApiData = response.data;
// console.log("m.V",ApiData)
//     return {
//       message: "message data fetched successfully",
//       status: "success",
//       ApiData, // Return the decrypted data
//     };
//   } catch (error) {

//     return {
//       message: "User registration failed.",
//       status: "error",
//     };
//   }
// }

