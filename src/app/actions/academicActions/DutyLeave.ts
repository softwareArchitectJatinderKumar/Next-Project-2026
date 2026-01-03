'use server'
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function getSupervisorDetailsForDutyLeave() {//http://localhost:5048/api    ${urls.baseurl}
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetStudentDetailsForDutyLeave",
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
          message: "Supervisor Details fetched successfully",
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

export async function getAppliedDutyLeavesForDutyLeave() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetSavedDutyLeaveData",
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
          message: "Supervisor Details fetched successfully",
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

export async function getObjectivesToApplyForDutyLeave() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetResearchObjectives",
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
          message: "Supervisor Details fetched successfully",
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

export async function applyDutyLeave(Data:FormData){
    const session = await getServerSession(authOptions);
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
      try {
        const response = await axios.post(
          `${urls.baseurl}/common/callapiuniversal`,  // Ensure the correct endpoint
          Data,
          {
            headers: {
              Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
              "Content-Type": "multipart/form-data",
            },
            httpsAgent: agent, // Disable SSL certificate verification
          }
        );
        return {
          message: "Applied Duty Leave successfully",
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

export async function getSanctionedDutyLeavesForDutyLeavePVR() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetSavedDutyLeaveData",
    method:"Post",
    body:{Flag:"1"},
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
          message: "Supervisor Details fetched successfully",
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

export async function submitPVR(Data:FormData){
    const session = await getServerSession(authOptions);
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
      try {
        const response = await axios.post(
          `${urls.baseurl}/common/callapiuniversal`,  // Ensure the correct endpoint
          Data,
          {
            headers: {
              Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
              "Content-Type": "multipart/form-data",
            },
            httpsAgent: agent, // Disable SSL certificate verification
          }
        );
        return {
          message: "Submitted PVR successfully",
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

export async function downloadAppliedDutyLeave( Data: string) {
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
      `${urls.baseurl}/common/downloadfiles/downloadfiles`,  // Ensure the correct endpoint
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
      message: "File Downloaded successfully",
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