"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { encryptData,} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function GetPaymentModeAction() {


  const formfields = {
    Vid:0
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
     //  `https://localhost:7145/api/SummerTermHostelBooking/GetPaymentMode`,
        `${urls.baseurl}/SummerTermHostelBooking/GetPaymentMode`,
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



export async function GetCheckBookingOpenAction() {


  const formfields = {
    Vid:0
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
      // `https://localhost:7145/api/SummerTermHostelBooking/GetCheckSummerHostelWindow`,
        `${urls.baseurl}/SummerTermHostelBooking/GetCheckSummerHostelWindow`,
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



export async function GetCheckRestrictedStudentAction() {


  const formfields = {
    Vid:0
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
      // `https://localhost:7145/api/SummerTermHostelBooking/GetCheckRestrictedStudent`,
       `${urls.baseurl}/SummerTermHostelBooking/GetCheckRestrictedStudent`,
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



export async function GetReturnFromGateWayAction() {


  const formfields = {
    Vid:0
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
      // `https://localhost:7145/api/SummerTermHostelBooking/ReturnFromGateWay`,
        `${urls.baseurl}/SummerTermHostelBooking/ReturnFromGateWay`,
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




export async function GetcheckAlreadyRegisterAction() {


  const formfields = {
    Vid:0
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
       //`https://localhost:7145/api/SummerTermHostelBooking/checkAlreadyRegister`,
        `${urls.baseurl}/SummerTermHostelBooking/checkAlreadyRegiste`,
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
