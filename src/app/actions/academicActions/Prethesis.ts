'use server'
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function getPrethesisCommonData() {//http://localhost:5048/api    ${urls.baseurl}
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetStudentDetails",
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
          `http://localhost:5048/api/common/callapiuniversal`,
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

export async function getPrethesisActivities() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetCompletionStatus",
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
          `http://localhost:5048/api/common/callapiuniversal`,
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

export async function getApprovalStages() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetPreSubmissionCompletionStatusForApproval",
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
          `http://localhost:5048/api/common/callapiuniversal`,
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
export async function getFileName(Data:string){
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
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
          message: "Fetched FileName successfully",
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
export async function uploadUndertaking(Data:FormData){
    const session = await getServerSession(authOptions);
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
      try {
        const response = await axios.post(
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
export async function getPublications() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetPublicationDetailsForPreThesis",
    method:"Post",
    body:{Mode:"Insert"},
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
          `http://localhost:5048/api/common/callapiuniversal`,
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
export async function getSavedPublications() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetSavedPublicationsForPrethesis",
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
          `http://localhost:5048/api/common/callapiuniversal`,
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
export async function getResearchObjectives() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetObjectivesForPublication",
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
          `http://localhost:5048/api/common/callapiuniversal`,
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
export async function savePublication(Data:string){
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
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
export async function saveSubmissionForConferenceOfPrethesis(Data:FormData){
    const session = await getServerSession(authOptions);
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
      try {
        const response = await axios.post(
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
          message: "saved data successfully",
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
export async function getConferenceSubmissionsForPrethesis() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetConferenceDetails",
    method:"Post",
    body:{Mode:"Insert"},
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
          `http://localhost:5048/api/common/callapiuniversal`,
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
export async function getBookChaptersForPrethesis() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetIPRDetailsForPreThesisSubmission",
    method:"Post",
    body:{Type:"Book",Mode:"insert"},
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
          `http://localhost:5048/api/common/callapiuniversal`,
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
export async function saveBookChaptersForPrethesis(Data:string){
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
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
export async function getIPRForPrethesis() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetIPRDetailsForPreThesisSubmission",
    method:"Post",
    body:{Type:"IPR",Mode:"Insert"},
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
          `http://localhost:5048/api/common/callapiuniversal`,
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
export async function saveIPRForPrethesis(Data:string){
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
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
export async function getAcademicAchievmentsSubmissionsForPrethesis() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetAcademicAchievementDetails",
    method:"Post",
    body:{Mode:"Insert"},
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
          `http://localhost:5048/api/common/callapiuniversal`,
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
export async function saveSubmissionForAcademicAchievementOfPrethesis(Data:FormData){
    const session = await getServerSession(authOptions);
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
      try {
        const response = await axios.post(
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
          message: "saved data successfully",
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
export async function getThesisFileNameForPrethesis(Data:string){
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
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
          message: "Fetched FileName successfully",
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
export async function getPlagiarismFileNameForPrethesis(Data:string){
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
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
          message: "Fetched FileName successfully",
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
export async function getCertificateFileNameForPrethesis(Data:string){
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
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
          message: "Fetched FileName successfully",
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
export async function uploadThesisForPrethesis(Data:FormData){
    const session = await getServerSession(authOptions);
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
      try {
        const response = await axios.post(
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
export async function uploadPlagiarismReportForPrethesis(Data:FormData){
    const session = await getServerSession(authOptions);
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
      try {
        const response = await axios.post(
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
export async function uploadPlagiarismCertificateForPrethesis(Data:FormData){
    const session = await getServerSession(authOptions);
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
      try {
        const response = await axios.post(
          `http://localhost:5048/api/common/callapiuniversal`,  // Ensure the correct endpoint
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
export async function finalSubmissionForPrethesis() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.SaveFinalPreSubStatus",
    method:"Post",
    body:{Mode:"Insert"},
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
          `http://localhost:5048/api/common/callapiuniversal`,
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