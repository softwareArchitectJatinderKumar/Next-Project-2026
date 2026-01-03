"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";

export async function GetCheckAvailabilityAction( Data: string) {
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
       //`https://localhost:7145/api/SummerTermHostelBooking/GetCheckavailabilityOfSeater`,
          `${urls.baseurl}/SummerTermHostelBooking/GetCheckavailabilityOfSeater`,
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


export async function GetFeesAction( Data: string) {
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
      // `https://localhost:7145/api/SummerTermHostelBooking/GetFeesDetails`,
        `${urls.baseurl}/SummerTermHostelBooking/GetFeesDetails`,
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
