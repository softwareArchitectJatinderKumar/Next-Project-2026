"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// 1-st
// updated
export async function CallApiUniversal(Data: any) {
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


  const url = "http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal";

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

// 2nd
// updated
export async function CallApiUniversal_2(Data2: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });


  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }


  let requestBody = {
    data: Data2,
  };

  const url = "http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal";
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

// 3rd
// updated
export async function CallApiUniversal_3(Data3: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });


  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }


  let requestBody = {
    data: Data3,
  };

  const url = "http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal";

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

// 4th-POST
export async function CallApiUniversal_4(Data: any) {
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

  ;
  const url = "http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal";;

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
