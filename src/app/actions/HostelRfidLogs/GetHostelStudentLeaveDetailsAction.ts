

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

export async function GetHostelStudentLeaveDetailsAction(formfields: { fromdate: Date; todate: Date; }) {
  debugger;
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
      //`https://localhost:7145/api/HostelRFIDLogs/GetHostelStudentLeaveDetails`,
         `${urls.baseurl}/HostelRFIDLogs/GetHostelStudentLeaveDetails`,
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


//RFID Logs

export async function GetRFIDLogsAction(formfields: { fromdate: Date; todate: Date; }) {
  debugger;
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
     // `https://localhost:7145/api/HostelRFIDLogs/GetRFIDLogs`,
         `${urls.baseurl}/HostelRFIDLogs/GetRFIDLogs`,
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


export async function GetLibraryInOutLogsAction(formfields: { fromdate: Date; todate: Date;  }) {
  debugger;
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
      //`https://localhost:7145/api/HostelRFIDLogs/GetLibraryInOutLogs`,
         `${urls.baseurl}/HostelRFIDLogs/GetLibraryInOutLogs`,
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

export async function GetViewHostelInOutLogsAction(formfields: { fromdate: Date; todate: Date;  }) {
  debugger;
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
      //`https://localhost:7145/api/HostelRFIDLogs/GetViewHostelInOutLogs`,
         `${urls.baseurl}/HostelRFIDLogs/GetViewHostelInOutLogs`,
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