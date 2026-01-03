"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { encryptData,} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function getGetAlreadyBookedAction(formfields: { ApDate: string; }) {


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
      // `https://localhost:7145/api/StudentMakeupAdjustment/GetAlreadyFilledData`,
        `${urls.baseurl}/StudentMakeupAdjustment/GetAlreadyFilledData`,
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




export async function CheckSlotAvailabilityAction(formfields: { ApDate: string; timeSlot: string; Reason: string; }) {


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
      // `https://localhost:7145/api/StudentMakeupAdjustment/GetCheckAlreadySlotFilled`,
       `${urls.baseurl}/StudentMakeupAdjustment/GetCheckAlreadySlotFilled`,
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
