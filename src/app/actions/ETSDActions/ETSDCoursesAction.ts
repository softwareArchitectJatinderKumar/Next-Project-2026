"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { decryptDataforResponse, encryptData, } from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";


export async function getETSDApprovedCoursesAction() {


  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });

  const formfields = {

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

      // `${urls.GetStudentInfo}`,
      `${urls.baseurl}/ETSD/GetETSDApprovedCourses`,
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
      message: "ETSD Approved courses are fetched successfully",
      status: "success",
      ApiData, // Return the decrypted data
    };
  } catch (error) {

    return {
      message: "Course fetching raise error",
      status: "error",
    };
  }


}

export async function getApprovedCourses( Data?: any) { 
//export const getApprovedCourses = async (value?: string) => {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
  //console.log('value is', value);
  
 // console.log('Payload is',JSON.stringify(payload));
  let requestBody = {
    data: Data, // The encrypted data
  };

  try { 
    // const response = await axios.post(`http://172.18.12.25:90/api/ETSD/GetETSDApprovedCourses `, { value });
    const response = await axios.post( `${urls.baseurl}/Common/CallApiUniversal`, requestBody,  {
          headers: {
            Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
            "Content-Type": "application/json", // Content type is JSON
          },
          httpsAgent: agent, // Disable SSL certificate verification
        });
       // console.log('response is',response);
        const ApiData = response.data;  
     return {
        message: "Approved Courses are fetched successfully",
        status: "success",
        ApiData, // Return the decrypted data
      };
    } catch (error) {
   
      return {
        message: "Approved Courses fetching raise error",
        status: "error",
      };
    }
   
      
   }
//export const PostApprovedCourses = async (ETSDNewRegID: string, CourseID: string) => {
export const PostApprovedCourses = async (Data:any) => {
   const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
    let requestBody = {
                        data: Data, // The encrypted data
                    };
  try {
    
    //const response = await axios.post(`http://172.18.12.25:90/api/ETSD/PostETSDApprovedCourses`, { ETSDNewRegID, CourseID });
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
        message: "Data Posted successfully",
        status: "success",
        ApiData, // Return the decrypted data
      };
    } catch (error) {
   
      return {
        message: "Posting Data raise error",
        status: "error",
      };
    }
   
      
   }
export const getOptedCourses = async (Data:any) => {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
  //console.log('value is', value);
 
  
  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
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
        message: "Opted Courses are fetched successfully",
        status: "success",
        ApiData, // Return the decrypted data
      };
    } catch (error) {
   
      return {
        message: "Opted Courses fetching raise error",
        status: "error",
      };
    }
   
      
   }
