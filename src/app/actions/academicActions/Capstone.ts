'use server'
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";
import { demoData } from "@/app/components/views/AcademicViews/capstone/SeeSupervisor/demoData";

export async function getCapstoneSpecializations() {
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
    //   const response = await axios.post(
    //       `http://localhost:5048/api/DAAAcademics/AcademicsCalendar`,
    //       requestBody,
    //       {
    //           headers: {
    //               Authorization: `Bearer ${session.user.token}`,
    //               "Content-Type": "application/json",
    //           },
    //           httpsAgent: agent,
    //       }
    //   );
      return {
          message: "Data fetched successfully",
          status: "success",
          ApiData: [
            { Specialization: "Artificial Intelligence" },
            { Specialization: "Machine Learning" },
            { Specialization: "Data Science" },
            { Specialization: "Cybersecurity" },
            { Specialization: "Software Engineering" },
            { Specialization: "Computer Networks" },
            { Specialization: "Database Systems" },
            { Specialization: "Human-Computer Interaction" },
            { Specialization: "Cloud Computing" },
            { Specialization: "Quantum Computing" },
            { Specialization: "Computer Graphics" },
            { Specialization: "Computer Vision" },
            { Specialization: "Natural Language Processing" },
            { Specialization: "Robotics" },
            { Specialization: "Distributed Systems" },
            { Specialization: "Theoretical Computer Science" },
            { Specialization: "Embedded Systems" },
            { Specialization: "Game Development" },
            { Specialization: "Blockchain" },
            { Specialization: "Big Data" },
            { Specialization: "Data Engineering" },
            { Specialization: "Internet of Things (IoT)" },
            { Specialization: "Computational Biology" },
            { Specialization: "Augmented Reality" },
            { Specialization: "Virtual Reality" },
            { Specialization: "Bioinformatics" }
            ]
          //response.data,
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
        // const response = await axios.post(
        //   `http://localhost:5048/api/StudentFeedback/BindCourseOutcomes`,  // Ensure the correct endpoint
        //   requestBody,
        //   {
        //     headers: {
        //       Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
        //       "Content-Type": "application/json",
        //     },
        //     httpsAgent: agent, // Disable SSL certificate verification
        //   }
        // );
        return {
          message: "Fetched Supervisors successfully",
          status: "success",
          ApiData: demoData[Data]
          //response.data,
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
export async function getResearchPublicationCourses() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetPublicationCourses",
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
export async function getSavedSubmissionsForResearchPublication() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.BindPublication",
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
export async function saveSubmissionForResearchPublication(Data:FormData){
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
export async function updateSubmissionForResearchPublication(Data:FormData){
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
export async function FinalSubmissionForResearchPublication(Data:String){
    const session = await getServerSession(authOptions);
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
      const requestBody = { data: Data };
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
export async function getPatentCourses() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetPatentCourses",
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
export async function getSavedSubmissionsForPatent() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.BindPatent",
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
export async function saveSubmissionForPatent(Data:FormData){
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
export async function updateSubmissionForPatent(Data:FormData){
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
export async function FinalSubmissionForPatent(Data:String){
    const session = await getServerSession(authOptions);
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
      });
      const requestBody = { data: Data };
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
export async function getBookChapterCourses() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetBookChapterCourses",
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
export async function getSavedSubmissionsForBookChapter() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.BindBookChapter",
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
export async function saveSubmissionForBookChapter(Data:FormData){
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