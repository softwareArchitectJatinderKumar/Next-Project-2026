"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {  decryptDataforResponse,  encryptData,} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function getFacilitatorUID( query:string) { 

 //console.log('Entered text is',query);
 const session = await getServerSession(authOptions);
   const agent = new https.Agent({
     rejectUnauthorized: false, // Disable SSL certificate validation
   });
   
   const formfields = {
    FacilitatorId: query,
   };
     const payload= {
          "routeKey": "academic.FacilitatorUId",
          "method": "Post",
          "body": formfields,
          "IsFormData": false,
          "IsQueryString":false
        }
  
   if (!session?.user?.token) {
     throw new Error("Token is undefined");
   }
   let splitValue = session.user.token.split("NEXT2121ANG");
   const credentialsJson = JSON.stringify(payload);
 
   // Encrypt the data
   const { Data } = encryptData(credentialsJson, splitValue[1]);
 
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
         "Content-Type": "application/json", // Content type is JSON
       },
       httpsAgent: agent, // Disable SSL certificate verification
     }
   );

   const ApiData = response.data;
   
   return {
     message: "Facilitators are fetched successfully",
     status: "success",
     ApiData, // Return the decrypted data
   };
 } catch (error) {

   return {
     message: "Facilitators fetching raise error",
     status: "error",
   };
 }

   
}
 

export async function getStudentInfoAction(Data :any ) { 

    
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
            "Content-Type": "application/json", // Content type is JSON
          },
          httpsAgent: agent, // Disable SSL certificate verification
        }
      );
   
     const ApiData = response.data;
    
   
      return {
        message: "Student Info fetched successfully",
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



   export async function getStudentCategories(Data:any ) { 

    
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
            "Content-Type": "application/json", // Content type is JSON
          },
          httpsAgent: agent, // Disable SSL certificate verification
        }
      );
   
     const ApiData = response.data;
       
      return {
        message: "Categories fetched successfully",
        status: "success",
        ApiData, // Return the decrypted data
      };
    } catch (error) {
   
      return {
        message: "Categories fetching raise error",
        status: "error",
      };
    }
   
      
   }

    export async function getRegisteredOrgList(Data:any ) { 

    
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
            "Content-Type": "application/json", // Content type is JSON
          },
          httpsAgent: agent, // Disable SSL certificate verification
        }
      );
   
     const ApiData = response.data;
       
      return {
        message: "Organizations fetched successfully",
        status: "success",
        ApiData, // Return the decrypted data
      };
    } catch (error) {
   
      return {
        message: "Categories fetching raise error",
        status: "error",
      };
    }
   
      
   }

    export async function GetDSAOrgMemberList( formData :FormData ) { 

    
    const session = await getServerSession(authOptions);
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
    
   
     try {
       const response = await axios.post(        
      
       //  `${urls.baseurl}/StudentOrganization/GetDSAOrgMemberList`,
       `${urls.baseurl}/Common/CallApiUniversal`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${session?.user?.token}`  // Authorization header with bearer token
           
          },
          httpsAgent: agent, // Disable SSL certificate verification
        }
      );
   
     const ApiData = response.data;
      return {
        message: "Member List fetched successfully",
        status: "success",
        ApiData, // Return the decrypted data
      };
    } catch (error) {
   
      return {
        message: "Member List fetching raise error",
        status: "error",
      };
    }
   
      
   }


    export async function postDSAStudent( finaldata : any ) { 

    
    const session = await getServerSession(authOptions);
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
       let requestBody = {
            data: finaldata, // The encrypted data
          };  
 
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
   
     const ApiData = response.data;
         
      return {
        message: "DSA Student Registration Done successfully",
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

    