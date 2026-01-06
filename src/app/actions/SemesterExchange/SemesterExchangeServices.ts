"use server";

import axios from "axios";
import { getServerSession } from "next-auth/next"; // Corrected import for App Router
import { authOptions } from "@/utils/authOptions";
import https from "https";

// 1. Corrected the variable name/casing consistency
const API_URL = "https://projectsapi.lpu.in/api"; 
const API_BASE_URL = "https://projectsapi.lpu.in/api";
const agent = new https.Agent({ rejectUnauthorized: false });
 const authToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJMb2dpbk5hbWUiOiJDSUYiLCJuYmYiOjE3NTM3NzU3ODIsImV4cCI6MTc4NTMxMTc4MiwiaWF0IjoxNzUzNzc1NzgyLCJpc3MiOiJodHRwczovL2xvY2FsaG9zdDo3MTI1LyIsImF1ZCI6Imh0dHBzOi8vbG9jYWxob3N0OjcxMjUvIn0.9Oc0vzoLFrYmMpzfN5z9cDy-ysE3PgyxY8o4XC8ZRuI';
async function getAuthHeaders() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) throw new Error("Unauthorized");
  return { Authorization: `Bearer ${authToken}` };
}

export async function getApplicationDetails(regNo: string) {
  try {
    const headers = await getAuthHeaders();
    // 2. Used ${API_URL} to inject the variable correctly
    const response = await axios.get(`${API_URL}/SemesterExchangeStudent/GetStudentApplicationDetails?RegistrationNo=${regNo}`, { 
      headers, 
      httpsAgent: agent 
    });
    return response.data;
  } catch (error: any) { 
    return { status: "error", message: error.message }; 
  }
}

export async function getStudentDetailsWithMarks(regNo: string) {
  try {
    const headers = await getAuthHeaders();    
    // 3. Cleaned up concatenation to use template literals consistently
    const response = await axios.get(`${API_URL}/SemesterExchangeStudent/GetStudentResultWithGrades?regdno=${regNo}`, { 
      headers, 
      httpsAgent: agent 
    });
    return response.data;
  } catch (error: any) { 
    return { status: "error", message: error.message }; 
  }
}

export async function getUniversityList(programCode: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await axios.get(`${API_URL}/SemesterExchangeStudent/GetUniversityLists?programCode=${programCode}`, { 
      headers, 
      httpsAgent: agent 
    });
    return response.data;
  } catch (error: any) { 
    return { status: "error", message: "Failed to fetch university list" }; 
  }
}

export async function submitFinalApplication(formData: FormData) {
  try {
    const headers = await getAuthHeaders();
    const response = await axios.post(`${API_URL}/SemesterExchangeStudent/PostRegistration`, formData, {
      headers: { 
        ...headers, 
        "Content-Type": "multipart/form-data" 
      },
      httpsAgent: agent
    });
    return { status: "success", data: response.data };
  } catch (error: any) { 
    return { status: "error", message: error.message }; 
  }
}


 



 
/**
 * Matches Angular: this.servicesSM.getStudentById()
 * Used in: getStudentDetail() and checkEligibility()
 */
export async function getStudentDetailAction() {
  const headers = await getAuthHeaders();
  try {
    const response = await fetch(`${API_BASE_URL}/SemesterExchangeStudent/GetStudentById`, {
      method: 'GET',
      headers,
    });
    return await response.json();
  } catch (error) {
    throw new Error("Failed to fetch student profile");
  }
}

/**
 * Matches Angular: this.servicesSM.getApplicationDetailsBYId(regId)
 * Used in: checkApplicationStatusBeforeEligibility()
 */
export async function getApplicationDetailsAction(registrationNo: any) {
  console.log("reg",registrationNo)
  const headers = await getAuthHeaders();
  try {
    const response = await fetch(`${API_BASE_URL}/SemesterExchangeStudent/GetStudentApplicationDetails?RegistrationNo=${registrationNo}`, {
      method: 'GET',
      headers,
    });
    return await response.json();
  } catch (error) {
    throw new Error("Failed to fetch application status");
  }
}

/**
 * Matches Angular: this.servicesSM.GetStudentAllPreviousMarks(regId)
 * Used in: getPlusTwoMarks(), runEligibilityChecks(), getStudentCodeDetails()
 * This single endpoint returns item1 (marks), item4 (academic detail/section), etc.
 */
export async function getStudentAcademicDetailsAction(registrationNo: string) {
  const headers = await getAuthHeaders();
  try {
    //SemesterExchangeStudent/GetStudentPreviousMarksDetails?RegistrationNo=
    const response = await fetch(`${API_BASE_URL}/SemesterExchangeStudent/GetStudentPreviousMarksDetails?RegistrationNo=${registrationNo}`, {
      method: 'GET',
      headers,
    });
    return await response.json();
  } catch (error) {
    throw new Error("Failed to fetch academic records");
  }
}

/**
 * Matches Angular: getUniversityDetails()
 */
export async function getUniversityListAction(programCode: string) {
  const headers = await getAuthHeaders();
  try {
    const response = await fetch(`${API_BASE_URL}/SemesterExchangeStudent/GetUniversities?programCode=${programCode}`, {
      method: 'GET',
      headers,
    });
    return await response.json();
  } catch (error) {
    throw new Error("Failed to fetch university list");
  }
}

/**
 * Final Submission
 */
export async function submitApplicationAction(data: any) {
  const headers = await getAuthHeaders();
  try {
    const response = await fetch(`${API_BASE_URL}/SemesterExchangeStudent/SubmitApplication`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    return await response.json();
  } catch (error) {
    return { status: "error", message: "Server connection failed" };
  }
}
// "use server";

// import axios from "axios";
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/utils/authOptions";
// import https from "https";
// import urls from "@/app/url";

// const agent = new https.Agent({ rejectUnauthorized: false });

// async function getAuthHeaders() {
//   const session = await getServerSession(authOptions);
//   if (!session?.user?.token) throw new Error("Unauthorized");
//   return { Authorization: `Bearer ${session.user.token}` };
// }

// export async function getApplicationDetails(regNo: string) {
//   try {
//     const headers = await getAuthHeaders();
//     return (await axios.get(`Urls/SemesterExchange/getApplicationDetailsBYId?regId=${regNo}`, { headers, httpsAgent: agent })).data;
//   } catch (error: any) { return { status: "error", message: error.message }; }
// }

// export async function getStudentDetailsWithMarks(regNo: string) {
//   try {
//     const headers = await getAuthHeaders();
//     return (await axios.get(`Urls/SemesterExchange/getStudentDetailsWithMarks?regdNo=${regNo}`, { headers, httpsAgent: agent })).data;
//   } catch (error: any) { return { status: "error", message: error.message }; }
// }

// export async function getUniversityList(programCode: string) {
//   try {
//     const headers = await getAuthHeaders();
//     return (await axios.get(`Urls/SemesterExchange/GetUniversityLists?programCode=${programCode}`, { headers, httpsAgent: agent })).data;
//   } catch (error: any) { return { status: "error" }; }
// }

// export async function submitFinalApplication(formData: FormData) {
//   try {
//     const headers = await getAuthHeaders();
//     const response = await axios.post(`Urls/SemesterExchange/PostRegistration`, formData, {
//       headers: { ...headers, "Content-Type": "multipart/form-data" },
//       httpsAgent: agent
//     });
//     return { status: "success", data: response.data };
//   } catch (error: any) { return { status: "error", message: error.message }; }
// }

// "use server";

// import axios from "axios";
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/utils/authOptions";
// import https from "https";
// import urls from "@/app/url";

// const agent = new https.Agent({ rejectUnauthorized: false });

// async function getAuthHeaders() {
//   const session = await getServerSession(authOptions);
//   if (!session?.user?.token) throw new Error("Unauthorized");
//   return { Authorization: `Bearer ${session.user.token}` };
// }

// export async function getApplicationDetails(regNo: string) {
//   try {
//     const headers = await getAuthHeaders();
//     const response = await axios.get(`Urls/SemesterExchange/getApplicationDetailsBYId?regId=${regNo}`, { headers, httpsAgent: agent });
//     return { status: "success", data: response.data };
//   } catch (error: any) {
//     return { status: "error", message: error.message };
//   }
// }

// export async function getStudentDetailsWithMarks(regNo: string) {
//   try {
//     const headers = await getAuthHeaders();
//     const response = await axios.get(`Urls/SemesterExchange/getStudentDetailsWithMarks?regdNo=${regNo}`, { headers, httpsAgent: agent });
//     return { status: "success", data: response.data };
//   } catch (error: any) {
//     return { status: "error", message: error.message };
//   }
// }

// export async function submitFinalApplication(formData: FormData) {
//   try {
//     const headers = await getAuthHeaders();
//     const response = await axios.post(`Urls/SemesterExchange/PostRegistration`, formData, {
//       headers: { ...headers, "Content-Type": "multipart/form-data" },
//       httpsAgent: agent
//     });
//     return { status: "success", data: response.data };
//   } catch (error: any) {
//     return { status: "error", message: error.message };
//   }
// }
