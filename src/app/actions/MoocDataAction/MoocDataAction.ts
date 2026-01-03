

// Update ->08/12/2025

"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";


// GET API-I
export async function getUpcomingAndMoocCoursesAction(Data_1: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  let requestBody = {
    data: Data_1,
  };


  try {
    const response = await axios.post(
      `http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent,
      }
    );

    const ApiData = response.data;

    return {
      message: " data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
    };
  }
}

// GET API-II
export async function GetMoocMappedCourse(Data: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  let requestBody = {
    data: Data,
  };

  try {
    const response = await axios.post(
      `http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent,
      }
    );

    const ApiData = response.data;

    return {
      message: " data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
    };
  }
}

// GET API-III
export async function GetMoocSettings(Data: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  let requestBody = {
    data: Data,
  };
  try {
    const response = await axios.post(
      `http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent,
      }
    );

    const ApiData = response.data;

    return {
      message: " data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
    };
  }
}

// GET API-IV
export async function GetMoocCertificateModel(Data: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  let requestBody = {
    data: Data,
  };
  try {
    const response = await axios.post(
      `http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent,
      }
    );

    const ApiData = response.data;

    return {
      message: " data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
    };
  }
}


export async function GetStudentMoocData(Data: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  let requestBody = {
    data: Data,
  };


  try {
    const response = await axios.post(
      `http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent,
      }
    );

    const ApiData = response.data;

    return {
      message: " data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
    };
  }
}


//  not used
export async function GetMoocCertificateApproval(DataId: string) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });
  const formfields = {
    routeKey: "mooc.GetMoocCertificateApproval",
    method: "Get",
    body: {
      Id: DataId
    },
    IsFormData: false,
    IsQueryString: true
  }

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  let splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formfields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  let requestBody = {
    data: Data, // The encrypted data
  };



  try {
    const response = await axios.post(
      `http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
          "Content-Type": "application/json", // Content type is JSON
        },
        httpsAgent: agent, // Disable SSL certificate verification
      }
    );

    const ApiData = response.data;

    return {
      message: " data fetched successfully",
      status: "success",
      ApiData, // Return the decrypted data
    };
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
    };
  }
}



// POST API
export async function SaveStudentMoocData(Data: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  let requestBody = {
    data: Data,
  };

  try {
    const response = await axios.post(
      `http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent,
      }
    );

    const ApiData = response.data;

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {

    return {
      message: error.message,
      status: "error",
    };
  }
}


export async function SaveCertificateDetails(Data: any) {

  const session = await getServerSession(authOptions)
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  const requestBody = {
    data: Data,
  };

  const url =
    "http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal";

  try {

    const response = await axios.post(url, requestBody, {
      headers: {
        Authorization: `Bearer ${session.user.token}`,
        "Content-Type": "application/json",
      },
      httpsAgent: agent,
    });


    const ApiData = response.data;

    return {
      message: "Data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {


    return {
      message:
        error.response?.data?.message || error.message || "Unknown error",
      status: "error",
    };
  }
}



export async function fileUpload(
  Data: any,
  files: File[] | File
): Promise<any> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) {
    throw new Error("Unauthorized - No token found");
  }

  const formData = new FormData();
  formData.append("Data", Data);


  if (Array.isArray(files)) {
    files.forEach((file, index) => {
      formData.append(`file${index}`, file);
    });
  } else {
    formData.append("file", files);
  }

  const agent = new https.Agent({
    rejectUnauthorized: false,
  });

  try {
    const response = await axios.post(
      `http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
        },
        httpsAgent: agent,
      }
    );

    return {
      status: "success",
      message: response.data.message || "File uploaded successfully",
      apiResponse: response.data,
    };
  } catch (error: unknown) {
    let errorMessage = "An unknown error occurred";
    let apiErrorResponse = null;

    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "API request failed";
      apiErrorResponse = error.response?.data;

      if (error.response?.status) {
        errorMessage = `[${error.response.status}] ${errorMessage}`;
      }
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return {
      status: "error",
      message: errorMessage,
      apiResponse: apiErrorResponse,
    };
  }
}



// New-Api Added
export async function GetCurrentCourses(Data_2: any) {
  const session = await getServerSession(authOptions);
  const agent = new https.Agent({
    rejectUnauthorized: false,
  });


  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }


  let requestBody = {
    data: Data_2,
  };

  try {
    const response = await axios.post(
      `http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`,
          "Content-Type": "application/json",
        },
        httpsAgent: agent,
      }
    );

    const ApiData = response.data;

    return {
      message: " data fetched successfully",
      status: "success",
      ApiData,
    };
  } catch (error: any) {
    return {
      message: error.message,
      status: "error",
    };
  }
}








