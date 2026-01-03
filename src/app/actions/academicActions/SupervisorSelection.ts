'use server'
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function getStartDateEndDateForBookSlot() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = { VId: 0 };

  if (!session?.user?.token) {
      throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  try {
      const response = await axios.post(//http://localhost:5048/api    ${urls.baseurl}
          `${urls.baseurl}/SupervisorPreference/GetFreeSlotDate`,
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
          ApiData:response.data,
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
export async function getTimeSlotsForSupervisorSelection(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetFreeSlotTime`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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
export async function saveSlotSlotForSupervisorSelection(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/ScheduleMeeting`,  // Ensure the correct endpoint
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
          message: "Booked Slot successfully",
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
export async function getLastDateForSupervisorSelection(Data:string) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
 
  const requestBody = { data: Data };
  try {
      const response = await axios.post(
          `${urls.baseurl}/SupervisorPreference/GetLastDate`,
          requestBody,
          {
              headers: {
                  Authorization: `Bearer ${session?.user?.token}`,
                  "Content-Type": "application/json",
              },
              httpsAgent: agent,
          }
      );
      return {
          message: "Data fetched successfully",
          status: "success",
          ApiData:response.data,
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

export async function getDisciplines() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = { VId: 0 };

  if (!session?.user?.token) {
      throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  try {
      const response = await axios.post(
          `${urls.baseurl}/SupervisorPreference/GetSVDisciplines`,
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
          ApiData:response.data,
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
export async function getBookedSlots() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = { VId: 0 };
  if (!session?.user?.token) {
      throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  try {
      const response = await axios.post(
          `${urls.baseurl}/SupervisorPreference/GetSavedPreference`,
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
      if (error instanceof Error) errorMessage = error.message;
      else if (axios.isAxiosError(error)) {
          errorMessage = error.response?.data?.message || error.message || "API request failed";
      }
      return { message: errorMessage, status: "error" 
}
  }
}
export async function getSupervisors(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetDiscWiseSupervisorDetails`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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

export async function getSupervisorInfo(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetSupervisorDetail`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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
export async function getSupervisorQualifications(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetQualificationDetail`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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
export async function getSupervisorBioStatement(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetBio`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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
export async function getSupervisorResearchPapers(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetResearchPapers`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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
export async function getSupervisorConference(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetConference`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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
export async function getSupervisorBooks(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetBooks`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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
export async function getSupervisorChapters(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetChapters`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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
export async function getSupervisorPatents(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetPatents`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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
export async function getSupervisorCopyRights(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetCopyRights`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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
export async function getSupervisorFundedProjects(Data:string){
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
          `${urls.baseurl}/SupervisorPreference/GetFundedProjects`,  // Ensure the correct endpoint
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
          message: "get Data successfully",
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

export async function uploadMeeting(Data:FormData){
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
          message: "saved file successfully",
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