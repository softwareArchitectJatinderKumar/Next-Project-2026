"use server";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";

import axios from "axios";
import https from "https";
import { console, url } from "inspector";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import urls from "@/app/url";

export async function SeatingPlanFeedbackAction(Data:any) {
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
  // const formfields = {
  //   routeKey: "examination.ExamFeedback",
  //   method: "POST",
  //   body: {
  //     RegdNo: "0",
  //   },
  //   IsFormData: false,
  //   IsQueryString: false,
  // };
 
  const session = await getServerSession(authOptions);
  
  let requestBody = {
    data: Data,
  };
  debugger;
 // console.log("Request Body:", formfields);
  try {
    const response = await axios.post(
      // "https://localhost:7145/api/Common/CallApiUniversal",
      `${urls.baseurl}/Conduct/GetExamPendingFeedback`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`, // Add the Bearer token from process.env
          "Content-Type": "application/json", // Specify the content type
          "Cache-Control": "no-store", // Disable caching
        },
        httpsAgent: agent,
      }
    );

    // Log the response data
    console.log("API Response data fetched:");
    console.log(response);
    const ApiData = response.data;
    return {
      message: "User registration successful!",
      status: "success",
      ApiData,
    };
  } catch (error) {
    console.log("Error in SeatingPlanFeedbackAction:", error);
    return {
      message: "User registration failed.",
      status: "error",
    };
  }
}

export async function InsertExamFeedbackActions(Data: string) {
  console.log("InsertExamFeedbackActions Data:","start");
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  let requestBody = {
    data: Data,
  };

  console.log("InsertExamFeedbackActions Request Body:", requestBody);
  debugger;
  try {
    const response = await axios.post(
      // "https://localhost:7145/api/Common/CallApiUniversal",
      `${urls.baseurl}/Conduct/SubmitExamFeedbackResponse`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`, // Add the Bearer token from process.env
          "Content-Type": "application/json", // Specify the content type
          "Cache-Control": "no-store", // Disable caching
        },
        httpsAgent: agent,
      }
    );

    // Log the response data
    console.log("API Response data fetched:");
    console.log(response);
    const ApiData = response.data;

    console.log("InsertExamFeedbackActions ApiData:", ApiData);
    return {
      message: "User registration successful!",
      status: "success",
      ApiData,
    };
  } catch (error) {
    //console.log(error)
    return {
      message: "User registration failed.",
      status: "error",
    };
  }
}

export async function GetExamFeedbackQuestion() {
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
  // const formfields = {
  //   routeKey: "examination.GetExamFeedbackQuestion",
  //   method: "POST",
  //   body: {},
  //   IsFormData: false,
  //   IsQueryString: false,
  // };
  const formfields = {
    Vid: 0, // 11919543 //12013766
  };
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  let splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formfields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  let requestBody = {
    data: Data,
  };

  //   debugger;
  try {
    const response = await axios.post(
      // "https://localhost:7145/api/Common/CallApiUniversal",
      `${urls.baseurl}/Conduct/GetExamFeedbackQuestions`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`, // Add the Bearer token from process.env
          "Content-Type": "application/json", // Specify the content type
          "Cache-Control": "no-store", // Disable caching
        },
        httpsAgent: agent,
      }
    );

    // Log the response data
    console.log("API Response data fetched:");
    console.log(response);
    const ApiData = response.data;
    return {
      message: "User registration successful!",
      status: "success",
      ApiData,
    };
  } catch (error) {
    console.log("Error fetching exam feedback questions:", error);
    return {
      message: "User registration failed.",
      status: error,
    };
  }
}
