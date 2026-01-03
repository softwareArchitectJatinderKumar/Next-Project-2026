'use server'
import axios from '@/utils/axios';
import https from "https";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import urls from "@/app/url";
interface DsaPolicyProps {
    id: null | number,
    panelName: null | string,
    fileID: null | number
    fileName: null | string
}
export const GetfrmDSAStudentPolicy = async (apiPath: string, Type: string, data?: DsaPolicyProps) => {
  //  console.log('api path is',apiPath);
    const session = await getServerSession(authOptions);
    try {
       let requestBody = {
                        data: apiPath, // The encrypted data
                    };
        const FileId = data?.fileID || null;
        const FileFor = 'S';
        const fileName = data?.fileName || null;
        const id = data?.id || null;
        const panelName = data?.panelName || null;  
      //   let payload={};
          const agent = new https.Agent({
                     rejectUnauthorized: false, // Disable SSL certificate validation
                   });
            
  const response = await axios.post(`${urls.baseurl}/Common/CallApiUniversal`, requestBody,  {
          headers: {
            Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
            "Content-Type": "application/json", // Content type is JSON
          },
          httpsAgent: agent, // Disable SSL certificate verification
        });
       // console.log('response is',response);
        const ApiData = response.data;  
     return {
        message: "Policy Fetched successfully",
        status: "success",
        ApiData, // Return the decrypted data
      };
    } catch (error) {
   
      return {
        message: "Policy Fetched raise error",
        status: "error",
      };
    }
   
      
   }

 
  export const GetfrmDSAStudentPolicyFileDetails =  async (Data :any) => {
    const session = await getServerSession(authOptions);
       const agent = new https.Agent({
                     rejectUnauthorized: false, // Disable SSL certificate validation
                   });
        let requestBody = {
    data: Data, // The encrypted data
  };
 
 try {
     
    const response = await axios.post( `${urls.baseurl}/Common/CallApiUniversal`, requestBody,  {
          headers: {
            Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
            "Content-Type": "application/json", // Content type is JSON
          },
          httpsAgent: agent, // Disable SSL certificate verification
        });
       
        const ApiData = response.data;  
     return {
        message: "Policy details are fetched successfully",
        status: "success",
        ApiData, // Return the decrypted data
      };
    } catch (error) {
   
      return {
        message: "Policy Details fetching raise error",
        status: "error",
      };
    }
   
  }
 
