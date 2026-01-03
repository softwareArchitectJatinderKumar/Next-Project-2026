"use server";
import { authOptions } from "@/utils/authOptions";
import { getServerSession } from "next-auth";
import https from "https";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import axios from "axios";
import urls from "@/app/url";

export async function getSchoolData() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey: "academic.GetOngoingProjectTopic",
    method: "Post",
    body: {
      Mode: "school",
    },
    isFormData: false,
    isQueryString: false,
  };

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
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
      message: "fetched successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    let errorMessage = "An unknown error occurred";
    if (error instanceof Error) errorMessage = error.message;
    else if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    }
    console.log(errorMessage, " this is error message ");

    return { message: errorMessage, status: "error" };
  }
}

export async function getDomainData({SchoolId}:{SchoolId:string}){
   const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey: "academic.GetOngoingProjectTopic",
    method: "Post",
    body: {
      Mode: "domain",
      SchoolId:SchoolId
    },
    isFormData: false,
    isQueryString: false,
  };

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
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
      message: "fetched successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    let errorMessage = "An unknown error occurred";
    if (error instanceof Error) errorMessage = error.message;
    else if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    }
    console.log(errorMessage, " this is error message ");

    return { message: errorMessage, status: "error" };
  }
}

export async function getTopicData({DomainCode}:{DomainCode:string}){
   const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey: "academic.GetOngoingProjectTopic",
    method: "Post",
    body: {
      Mode: "detail",
      DomainCode:DomainCode
    },
    isFormData: false,
    isQueryString: false,
  };

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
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
      message: "fetched successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    let errorMessage = "An unknown error occurred";
    if (error instanceof Error) errorMessage = error.message;
    else if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    }
    console.log(errorMessage, " this is error message ");

    return { message: errorMessage, status: "error" };
  }
}