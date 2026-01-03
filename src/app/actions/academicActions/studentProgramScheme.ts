'use server'
import { authOptions } from "@/utils/authOptions"
import { getServerSession } from "next-auth"
import https from "https";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import axios from "axios";
import urls from "@/app/url";


export async function getSchemeData() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = { routeKey :"academic.BindProgramScheme",  method : "Post",
    body : {
      
    },
    isFormData : false,
    isQueryString : false };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
        `${urls.baseurl}/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent, 
      }
    );

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    let errorMessage = "An unknown error occurred";
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}
export async function getBasketData({BasketstubCode}:{BasketstubCode:string}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = { routeKey :"academic.BindBasketCourses",  method : "Post",
    body : {
       Basket:BasketstubCode
    },
    isFormData : false,
    isQueryString : false };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
        `${urls.baseurl}/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent, 
      }
    );

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    let errorMessage = "An unknown error occurred";
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function getCreditGraphData() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = { routeKey :"academic.TermWiseCreditGraph",  method : "Post",
    body : {
      
    },
    isFormData : false,
    isQueryString : false };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
        `${urls.baseurl}/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent, 
      }
    );

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    let errorMessage = "An unknown error occurred";
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function getNatureGraphData() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = { routeKey :"academic.NatureWiseGraph",  method : "Post",
    body : {
      
    },
    isFormData : false,
    isQueryString : false };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
        `${urls.baseurl}/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent, 
      }
    );

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    let errorMessage = "An unknown error occurred";
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}
