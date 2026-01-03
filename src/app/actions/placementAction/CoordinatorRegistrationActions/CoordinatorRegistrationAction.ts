"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {  decryptDataforResponse,  encryptData,} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function getStudentCGPAAction() {
   
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
  
  const formfields = {
    VId: 0,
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

  // let requestBody = {};

  try {
    const response = await axios.post(
     //`${urls.PlacementGetStudentCGPA}`,
     `${urls.baseurl}/Placement/GetStudentCGPA`,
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
   console.log('Response from api data is',ApiData);

    return {
      message: "Student CGPA fetched Successfully",
      status: "success",
      ApiData, // Return the decrypted data
    };
  } catch (error) {

    return {
      message: "Student CGPA Getting raise error",
      status: "error",
    };
  }



  // try {
  //   const response = await axios.post(
  //    // `${urls.baseurl}/Placement/GetStudentCGPA`,
  //    `${urls.PlacementGetStudentCGPA}`,
  //      requestBody,
  //     {
  //       headers: {
  //         Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
  //         "Content-Type": "application/json", // Content type is JSON
  //       },
  //       httpsAgent: agent, // Disable SSL certificate verification
  //     }
  //   );

  //   const ApiData = response.data;
  //  console.log('Response from api data is',ApiData);

  //   return {
  //     message: "Student CGPA fetched Successfully",
  //     status: "success",
  //     ApiData, // Return the decrypted data
  //   };
  // } catch (error) {

  //   return {
  //     message: "Student CGPA Getting raise error",
  //     status: "error",
  //   };
  // }

  
}


export async function postCoordinatorRegistrationAction(formData: FormData,) {
 
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
      rejectUnauthorized: false, // Disable SSL certificate validation
    });
  

      const formfields =   {    
        "briefWrite":formData.get("briefWrite"),
        "likeDislike":formData.get("likeDislike"),
        "participationActivities":formData.get("participationActivities"),
        "participationSports":formData.get("participationSports"),
        "participationEvents":formData.get("participationEvents"),
        "appointedEarlier":formData.get("appointedEarlier"),         
        "Place":"LPU Jalandhar"    
    }
      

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
        `${urls.baseurl}/Placement/PostCoordinatorRegistration`,
      //  `${urls.PlacementCoordinatorReg}`,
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
   //   console.log('response from api data is',ApiData);
     
      return {
        message: "SPC Application Submitted Successfully",
        status: "success",
        ApiData, // Return the decrypted data
      };
    } catch (error) {
  
      return {
        message: "SPC Registration Failed",
        status: "error",
      };
    }
  }