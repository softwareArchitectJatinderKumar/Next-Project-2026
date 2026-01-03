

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

export async function GetPaymentModeAction() {
  debugger;
  const session = await getServerSession(authOptions);

  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const formfields = {
    VId: 0,
  };

  let splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formfields);

  // Encrypt the data
  const { Data } = encryptData(credentialsJson, splitValue[1]);

  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
    const response = await axios.post(
      //`https://localhost:7145/api/StudentRFID/GetRFIDPaymentMode`,
      `${urls.baseurl}/StudentRFID/GetRFIDPaymentMode`,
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

export async function GetRFIDFeeAction(Data: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });



  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
    const response = await axios.post(
      //"https://localhost:7145/api/StudentRFID/GetRFIDFee",
      `${urls.baseurl}/StudentRFID/GetRFIDFee`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
          "Content-Type": "application/json",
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



export async function InsertStudentRFIDRequestAction(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  // Create an HTTPS agent to disable SSL certificate validation if needed.
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  // If the formData has a getHeaders method (like from the 'form-data' package), use it.
  const formHeaders = (formData as any).getHeaders ? (formData as any).getHeaders() : {};


  // Merge our custom headers with the formData headers.
  const headers = {
    Authorization: `Bearer ${session.user.token}`,
    ...formHeaders
    // Do NOT manually set Content-Type if formData headers are available.
  };

  console.log("Sending payload with headers:", headers);

  try {
    const response = await axios.post(
      //"https://localhost:7075/api/StudentRFID/SaveStudentRFIDRequest",
      `${urls.baseurl}/StudentRFID/SaveStudentRFIDRequest`,

      formData,
      {
        headers,
        httpsAgent: agent,
      }
    );
    console.log("Response from API:", response.data);
    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    console.error("Error in SaveHostelSpecialLeave:", error);
    return {
      message: "Data fetching failed.",
      status: "error",
    };
  }
}

