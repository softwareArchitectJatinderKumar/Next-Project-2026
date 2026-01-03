
"use server";
import axios from "axios";
import https from "https";
import urls from "@/app/url";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";

export const StudentParticipations = async (
  Data:any
) => {
  const session = await getServerSession(authOptions);
   let requestBody = {
     data: Data, // The encrypted data
   };
   const agent = new https.Agent({
      rejectUnauthorized: false, // Disable SSL certificate validation
    });
  try {
    const response = await axios.post(    
     `${urls.baseurl}/Common/CallApiUniversal`,     
     requestBody,
     {
       headers: {
         Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
         "Content-Type": "application/json", // Content type is JSON
       },
       httpsAgent: agent, // Disable SSL certificate verification
     }
   );
//   console.log("Response from API", response.data);

   const ApiData = response.data;
 
   return {
     message: "Student Particicipation fetched successfully",
     status: "success",
     ApiData,  
   };
 } catch (error) {

   return {
     message: "Student Particicipation Data fetching raise error",
     status: "error",
   };
 }
};