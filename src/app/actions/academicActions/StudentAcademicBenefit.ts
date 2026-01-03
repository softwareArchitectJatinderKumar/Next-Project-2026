'use server'
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function getEligibilityForStudentAcademicBenefit() {//http://localhost:5048/api    ${urls.baseurl}
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetStudentDetailsForUpdation",
    method:"Post",
    body:{Mode:"StudentStatus"},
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

export async function getEligibilityForInternshipPlacement() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetStudentDetailsForUpdation",
    method:"Post",
    body:{Mode:"Batch"},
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

export async function getExamsForStudentAcademicBenefit() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetStudentDetailsForUpdation",
    method:"Post",
    body:{Mode:"Exam"},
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

export async function getSavedBenefitsForStudentAcademicBenefit() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetCollegePlacementDetails",
    method:"Post",
    body:{Type:"exam"},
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

export async function getSavedBenefitsOfPlacementsForStudentAcademicBenefit() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetCollegePlacementDetails",
    method:"Post",
    body:{Type:"placement"},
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

export async function getPlacements() {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({ rejectUnauthorized: false });
  const formFields = {
    routeKey:"academic.GetStudentDetailsForUpdation",
    method:"Post",
    body:{Mode:"Placement"},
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