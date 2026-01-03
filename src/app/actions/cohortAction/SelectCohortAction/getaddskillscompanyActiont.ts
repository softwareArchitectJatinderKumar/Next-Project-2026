"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";


export async function getaddskillsourceAction(Data: any) {

  const session = await getServerSession(authOptions);


  const agent = new https.Agent({
    rejectUnauthorized: false,
  });


  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }


  const requestBody = {
    data: Data,
  };

  const url = "https://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal";

  try {
    const response = await axios.post(url, requestBody, {
      headers: {
        Authorization: `Bearer ${session.user.token}`,
        "Content-Type": "application/json",
      },
      httpsAgent: agent,
    });
    const ApiData = response.data;

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    console.error("API error:", error);

    return {
      message:
        error.response?.data?.message || error.message || "Unknown error",
      status: "error",
    };
  }
}

export async function getaddcompaniesAction(Data: any) {

  const session = await getServerSession(authOptions);

 
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });


  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }


  const requestBody = {
    data: Data,
  };



  const url = "https://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal";

  try {
  
    const response = await axios.post(url, requestBody, {
      headers: {
        Authorization: `Bearer ${session.user.token}`,
        "Content-Type": "application/json",
      },
      httpsAgent: agent,
    });

    const ApiData = response.data;

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    console.error("API error:", error);

    return {
      message:
        error.response?.data?.message || error.message || "Unknown error",
      status: "error",
    };
  }
}