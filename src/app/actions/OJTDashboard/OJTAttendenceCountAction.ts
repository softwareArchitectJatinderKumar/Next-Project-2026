// 'use server'
// import axios from '@/utils/axios';

// export const getOJTAttendanceCount = async () => {
//   try {
//     const response = await axios.post(`http://172.18.12.25/profile/api/OJTDashboard/OJTAttendanceCount`, {
   
//          OJTId: "2642"
        

//     });


//     // Return the message or an empty string if undefined
//     return response.data; 
//   } catch (error) {
//     console.error("Error fetching attendance data:", error); // Log the error
//     throw error;
//   }
// }




"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";


export async function getOJTAttendanceCount() {
  const session = await getServerSession(authOptions);

  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });

  const formfields = {
    RegNo: "12006207",
    DateFrom: null,
    DateTo: null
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
//  console.log("attendence view ", requestBody)
  try {
    const response = await axios.post(
      `${urls.baseurl}/OJT/OJTAttendanceCount`,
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
      message: "leave data fetched successfully",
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



