"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function GetStudentDetails(Data: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }


  let requestBody = {
    data: Data,
  };
  const url = "https://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal";
  try {
    const response = await axios.post(url, requestBody, {
      headers: {
        Authorization: `Bearer ${session?.user?.token}`, 
        "Content-Type": "application/json", 
      },
      httpsAgent: agent, 
    });

    const ApiData = response.data;

    return {
      message: " data fetched successfully",
      status: "success",
      ApiData, 
    };
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
    };
  }
}


export async function getcohortnameAction(Data: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }


  let requestBody = {
    data: Data,
  };
  const url = "https://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal";
  try {
    const response = await axios.post(url, requestBody, {
      headers: {
        Authorization: `Bearer ${session?.user?.token}`,
        "Content-Type": "application/json",
      },
      httpsAgent: agent,
    });

    const ApiData = response.data;

    return {
      message: " data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
    };
  }
}
export async function getselectedcohortAction(Data: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  let requestBody = {
    data: Data,
  };
  const url = "http://172.17.18.153:3031/api/Common/CallApiUniversal";
  try {
    const response = await axios.post(url, requestBody, {
      headers: {
        Authorization: `Bearer ${session?.user?.token}`,
        "Content-Type": "application/json",
      },
      httpsAgent: agent,
    });

    const ApiData = response.data;

    return {
      message: " data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
    };
  }
}

export async function GetStudentRoadmapCourses(Data: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }



  let requestBody = {
    data: Data,
  };

  const url = "http://172.17.18.153:3031/api/Common/CallApiUniversal";
  try {
    const response = await axios.post(url, requestBody, {
      headers: {
        Authorization: `Bearer ${session?.user?.token}`, 
        "Content-Type": "application/json", 
      },
      httpsAgent: agent, 
    });

    const ApiData = response.data;

    return {
      message: " data fetched successfully",
      status: "success",
      ApiData, 
    };
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
    };
  }
}
