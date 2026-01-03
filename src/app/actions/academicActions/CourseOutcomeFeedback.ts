'use server'
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function getCoursesForCourseOutcomeFeedback() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.BindCourseList",
    method:"Post",
    body:{},
    isFormData:false,
    isQueryString:false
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
          `${urls.baseurl}/common/callapiuniversal`,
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
          message: "Courses fetched successfully",
          status: "success",
          ApiData: response.data,
      };
  } catch (error) {
      let errorMessage = "An unknown error occurred";
      if (error instanceof Error) errorMessage = error.message;
      else if (axios.isAxiosError(error)) {
          errorMessage = error.response?.data?.message || error.message || "API request failed";
      }
      return { message: errorMessage, status: "error" 
}
  }
}
export async function getCourseOutcomes(Data:string){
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
          `${urls.baseurl}/common/callapiuniversal`,  // Ensure the correct endpoint
          requestBody,
          {
            headers: {
              Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
              "Content-Type": "application/json",
            },
            httpsAgent: agent, // Disable SSL certificate verification
          }
        );
        return {
          message: "Fetched Courses successfully",
          status: "success",
          ApiData: response.data,
        };
      } catch (error: unknown) {
        let errorMessage = "An unknown error occurred";
        if (error instanceof Error) {
            errorMessage = error.message;
        } else if (axios.isAxiosError(error)) {
            errorMessage = error.response?.data?.message || error.message || "API request failed";
        }
        return {
            message: errorMessage,
            status: "error",
        };
    }
}
export async function getSavedFeedback(Data:string){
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
          `${urls.baseurl}/common/callapiuniversal`,  // Ensure the correct endpoint
          requestBody,
          {
            headers: {
              Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
              "Content-Type": "application/json",
            },
            httpsAgent: agent, // Disable SSL certificate verification
          }
        );
       
        return {
            
          message: "Fetched Saved Feedback successfully",
          status: "success",
          ApiData: response.data,
        
        };
        
      } catch (error: unknown) {
        let errorMessage = "An unknown error occurred";
        if (error instanceof Error) {
            errorMessage = error.message;
        } else if (axios.isAxiosError(error)) {
            errorMessage = error.response?.data?.message || error.message || "API request failed";
        }
        return {
            message: errorMessage,
            status: "error",
        };
    }
}
export async function saveFeedback(Data:string){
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
          `${urls.baseurl}/common/callapiuniversal`,  // Ensure the correct endpoint
          requestBody,
          {
            headers: {
              Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
              "Content-Type": "application/json",
            },
            httpsAgent: agent, // Disable SSL certificate verification
          }
        );
       
        return {
            
          message: "Saved Feedback successfully",
          status: "success",
          ApiData: response.data,
        
        };
        
      } catch (error: unknown) {
        let errorMessage = "An unknown error occurred";
        if (error instanceof Error) {
            errorMessage = error.message;
        } else if (axios.isAxiosError(error)) {
            errorMessage = error.response?.data?.message || error.message || "API request failed";
        }
        return {
            message: errorMessage,
            status: "error",
        };
    }
}
export async function getSurveyStatus() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.CheckSurveyStatus",
    method:"Post",
    body:{},
    isFormData:false,
    isQueryString:false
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
          `${urls.baseurl}/common/callapiuniversal`,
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
          message: "Survey Status fetched successfully",
          status: "success",
          ApiData: response.data,
      };
  } catch (error) {
      let errorMessage = "An unknown error occurred";
      if (error instanceof Error) errorMessage = error.message;
      else if (axios.isAxiosError(error)) {
          errorMessage = error.response?.data?.message || error.message || "API request failed";
      }
      return { message: errorMessage, status: "error" 
}
  }
}