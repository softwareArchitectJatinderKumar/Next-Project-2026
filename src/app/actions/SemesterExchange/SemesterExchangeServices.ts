"use server";

import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";

const agent = new https.Agent({ rejectUnauthorized: false });

async function getAuthHeaders() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) throw new Error("Unauthorized");
  return { Authorization: `Bearer ${session.user.token}` };
}

/**
 * GET: Fetches application details to check if it already exists
 */
export async function getApplicationDetails(regNo: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await axios.get(`${urls.baseurl}/SemesterExchange/getApplicationDetailsBYId?regId=${regNo}`, { headers, httpsAgent: agent });
    return { status: "success", data: response.data };
  } catch (error: any) {
    return { status: "error", message: error.message };
  }
}

/**
 * GET: Fetches academic records for eligibility (CGPA, 10+2 marks)
 */
export async function getStudentAcademicMarks(regNo: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await axios.get(`${urls.baseurl}/SemesterExchange/GetStudentAllPreviousMarks?Regdno=${regNo}`, { headers, httpsAgent: agent });
    return { status: "success", data: response.data };
  } catch (error: any) {
    return { status: "error", message: error.message };
  }
}

/**
 * GET: Fetches detailed marks to count Grade F subjects
 */
export async function getStudentDetailsWithMarks(regNo: string) {
  try {
    const headers = await getAuthHeaders();
    const response = await axios.get(`${urls.baseurl}/SemesterExchange/getStudentDetailsWithMarks?regdNo=${regNo}`, { headers, httpsAgent: agent });
    return { status: "success", data: response.data };
  } catch (error: any) {
    return { status: "error", message: error.message };
  }
}

/**
 * POST: Final multipart/form-data submission
 */
export async function submitFinalApplication(formData: FormData) {
  try {
    const headers = await getAuthHeaders();
    const response = await axios.post(`${urls.baseurl}/SemesterExchange/PostRegistration`, formData, {
      headers: { ...headers, "Content-Type": "multipart/form-data" },
      httpsAgent: agent
    });
    return { status: "success", data: response.data };
  } catch (error: any) {
    return { status: "error", message: error.message };
  }
}

// "use server";

// import axios from "axios";
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/utils/authOptions";
// import https from "https";
// import urls from "@/app/url";

 
// const agent = new https.Agent({
//     rejectUnauthorized: false,
// });
 
// async function getValidatedSession() {
//     const session = await getServerSession(authOptions);
//     if (!session?.user?.token) {
//         throw new Error("Unauthorized: No valid session token found.");
//     }
//     return session;
// }

// /**
//  * 1. GET: Fetch Student Details for Eligibility
//  * Corresponds to your Angular 'GetStudentById' call
//  */
// export async function getStudentSemesterExchangeDetails(registrationNo: string) {
//     try {
//         const session = await getValidatedSession();

//         const response = await axios.get(
//             `${urls.baseurl}/SemesterExchange/GetStudentById?registrationNo=${registrationNo}`,
//             {
//                 headers: {
//                     Authorization: `Bearer ${session.user.token}`,
//                     "Content-Type": "application/json",
//                 },
//                 httpsAgent: agent,
//             }
//         );

//         return {
//             status: "success",
//             message: "Student details fetched successfully",
//             ApiData: response.data,
//         };
//     } catch (error: any) {
//         return {
//             status: "error",
//             message: error.response?.data?.message || error.message || "Failed to fetch student details",
//         };
//     }
// }

// /**
//  * 2. POST: Submit Final Application
//  * Corresponds to your Angular 'PostRegistration' call
//  */
// export async function submitSemesterExchangeApplication(payload: any) {
//     try {
//         const session = await getValidatedSession();

//         // Note: If payload contains files, ensure you handle it as FormData in the UI
//         // Next.js Server Actions handle plain objects or FormData automatically.
//         const response = await axios.post(
//             `${urls.baseurl}/SemesterExchange/PostRegistration`,
//             payload,
//             {
//                 headers: {
//                     Authorization: `Bearer ${session.user.token}`,
//                     // "Content-Type" will be set automatically by axios for FormData or JSON
//                 },
//                 httpsAgent: agent,
//             }
//         );

//         return {
//             status: "success",
//             message: "Application submitted successfully",
//             ApiData: response.data,
//         };
//     } catch (error: any) {
//         return {
//             status: "error",
//             message: error.response?.data?.message || error.message || "Submission failed",
//         };
//     }
// }