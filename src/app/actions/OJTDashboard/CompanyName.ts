

"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function OJTCompanyName() {
  const session = await getServerSession(authOptions);


  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });

  const formfields = {
   Vid:0
   
  };

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  let splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formfields);

  // Encrypt the data
  const { Data } = encryptData(credentialsJson, splitValue[1]);

  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
    const response = await axios.post(
      `${urls.baseurl}/OJT/CompanyList`,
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



// "use server";
// import axios from "axios";
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/utils/authOptions";
// import {
//   encryptData,
// } from "@/app/api/services/auth/Encrptdecrpt";
// import https from "https";
// import urls from "@/app/url";

// export async function OJTCompanyName(Data: any) {
//   const session = await getServerSession(authOptions);

// console.log("view dertails action ",Data)
//   const agent = new https.Agent({
//     rejectUnauthorized: false, // Disable SSL certificate validation
//   });

//    let requestBody = {
//     data: Data,

//   };

//   try {
//     const response = await axios.post(
//       `${urls.baseurl}/OJT/CompanyList`,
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

//     return {
//       message: "history data fetched successfully",
//       status: "success",
//       ApiData, // Return the decrypted data
//     };
//   } catch (error) {
 
//     return {
     
//       message: "User registration failed."+ error,
//       status: "error",
//     };
//   }
// }

