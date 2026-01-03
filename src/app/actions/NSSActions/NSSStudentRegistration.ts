"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {  decryptDataforResponse,  encryptData,} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";


export async function checkEnrollmenttypesAction(Data:any) { 

    
    const session = await getServerSession(authOptions);
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
       
      
      
      let requestBody = {
        data: Data, // The encrypted data
      };
     
     try {
       const response = await axios.post(  
              
       
       `${urls.baseurl}/Common/CallApiUniversal`,
        requestBody,
        {
          headers: {
            Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
            "Content-Type": "application/json"//, // Content type is JSON
            // 'X-Frontend-Url': frontendUrl || '',
          },
          httpsAgent: agent, // Disable SSL certificate verification
        }
      );
   
     const ApiData = response.data;  
      return {
        message: "Enrolled types are fetched successfully",
        status: "success",
        ApiData, // Return the decrypted data
      };
    } catch (error) {
   
      return {
        message: "StudentInfo fetching raise error",
        status: "error",
      };
    }
   
      
   }


   export async function PostNSSStudentRegAction(finaldata :any) { 
    
    const session = await getServerSession(authOptions);
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
     

      let requestBody = {
        data: finaldata, // The encrypted data
      };
     try {
       const response = await axios.post(  
      //  `${urls.baseurl}/NSSStudentRegistration/PostNSSStudentReg`,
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
   
     const ApiData = response.data;   
     

      return {
        message: "Data Submitted successfully",
        status: "success",
        ApiData, // Return the decrypted data
      };
    } catch (error) {
   
      return {
        message: "Registration raise error",
        status: "error",
      };
    }
   
      
   }
