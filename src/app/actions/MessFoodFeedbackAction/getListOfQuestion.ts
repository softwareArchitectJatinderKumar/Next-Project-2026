"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function getListOfQuestion() {


  const formfields = {
    VId:0
  }
  const session = await getServerSession(authOptions);
   
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });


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
     // `https://localhost:7145/api/MessFoodFeedback/GetMessFoodFeedbackQuestion`,
       `${urls.baseurl}/MessFoodFeedback/GetMessFoodFeedbackQuestion`,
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
      message: "Data fetched successfully",
      status: "success",
      ApiData, // Return the encrypted API response
    };
  } catch (error) {
    return {
      message: "Data fetching failed.",
      status: "error",
    };
  }
}



export async function getListOfOption() {
  
  
    const formfields = {
      VId:0
    }
    const session = await getServerSession(authOptions);
  
    const agent = new https.Agent({
      rejectUnauthorized: false, // Disable SSL certificate validation
    });
  
  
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
        //`https://localhost:7145/api/MessFoodFeedback/GetMessFoodFeedbackOption`,
          `${urls.baseurl}/MessFoodFeedback/GetMessFoodFeedbackOption`,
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
        message: "Data fetched successfully",
        status: "success",
        ApiData, // Return the encrypted API response
      };
    } catch (error) {
      return {
        message: "Data fetching failed.",
        status: "error",
      };
    }
  } 



  export async function getMessNameAction() {
  
    const formfields = {
      VId:0
    }
    const session = await getServerSession(authOptions);
  
    const agent = new https.Agent({
      rejectUnauthorized: false, // Disable SSL certificate validation
    });
  
  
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
       // `https://localhost:7145/api/MessFoodFeedback/GetMessNameHostel`,
          `${urls.baseurl}/MessFoodFeedback/GetMessNameHostel`,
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
        message: "Data fetched successfully",
        status: "success",
        ApiData, // Return the encrypted API response
      };
    } catch (error) {
      return {
        message: "Data fetching failed.",
        status: "error",
      };
    }
  }



  
  export async function GetCheckAlreadyFilledAction(formfields: { foodType: string; }) {
    
 
    const session = await getServerSession(authOptions);
  
    const agent = new https.Agent({
      rejectUnauthorized: false, // Disable SSL certificate validation
    });
  
  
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
        //`https://localhost:7145/api/MessFoodFeedback/GetCheckAlreadyFilled`,
          `${urls.baseurl}/MessFoodFeedback/GetCheckAlreadyFilled`,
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
        message: "Data fetched successfully",
        status: "success",
        ApiData, // Return the encrypted API response
      };
    } catch (error) {
      return {
        message: "Data fetching failed.",
        status: "error",
      };
    }
  }