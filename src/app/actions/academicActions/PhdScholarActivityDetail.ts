"use server";
import { authOptions } from "@/utils/authOptions";
import { getServerSession } from "next-auth";
import https from "https";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import axios from "axios";
import urls from "@/app/url";
import { ActivityDropDown } from "@/app/api/interfaces/academicaffair/phdScholarActivityDetail/interface";

export async function getStudentData({
  Student,
  SchoolName,
}: {
  Student: string;
  SchoolName: string;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.GetStudentDetailsForUpcomingActivity",
    method: "Post",
    body: {
      Type: Student,
      School: SchoolName,
    },
    isFormData: false,
    isQueryString: false,
  };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
      `${urls.baseurl}/Common/CallApiUniversal`,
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
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function getPublicationListData({ data }: { data: string }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.GetPublicationListForEtpRegistration",
    method: "Post",
    body: {
      Type: data,
    },
    isFormData: false,
    isQueryString: false,
  };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
      `${urls.baseurl}/Common/CallApiUniversal`,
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
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function getTermRegistrationStatusData({
  data,
}: {
  data: string;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.GetPhdTermRegistrationStatus",
    method: "Post",
    body: {
      Type: data,
    },
    isFormData: false,
    isQueryString: false,
  };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
      `${urls.baseurl}/Common/CallApiUniversal`,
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
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function UpcomingActivity_upload_PDF_File({
  file,
  Id,
  NameOfFile,
}: {
  file: File;
  Id: string;
  NameOfFile: string;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) throw new Error("Token is undefined");

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.UpdateSotaRegistration",
    method: "POST",
    body: { Id: Id, FileUrl: NameOfFile },
    IsFormData: true,
    IsQueryString: false,
  };

  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);

  const formData = new FormData();
  formData.append("Files", file);
  formData.append("FileName", NameOfFile);
  formData.append("data", Data);

  const agent = new https.Agent({ rejectUnauthorized: false });

  try {
    const response = await axios.post(
      `${urls.baseurl}/Common/CallApiUniversal`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
        },
        httpsAgent: agent,
      }
    );

    return {
      message: "File uploaded successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error) {
    let errorMessage = "An unknown error occurred";
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }
    return { message: errorMessage, status: "error" };
  }
}

export async function getResearchAnnualSeminarData() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.GetResearchAnnualSeminarDetails",
    method: "Post",
    body: {},
    isFormData: false,
    isQueryString: false,
  };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
      `${urls.baseurl}/Common/CallApiUniversal`,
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
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function getSaveResearchSota(payload: any) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.SaveResearchSotaRegister",
    method: "Post",
    body: payload,
    isFormData: false,
    isQueryString: false,
  };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
      `${urls.baseurl}/Common/CallApiUniversal`,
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
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}
export async function getInsertPhdTermRegistartion({
  Category,
  GenID,
}: {
  Category: string;
  GenID: string;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.SavePhdTermRegistration",
    method: "Post",
    body: {
      Category: Category,
      GenID: GenID,
    },
    isFormData: false,
    isQueryString: false,
  };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
      `${urls.baseurl}/Common/CallApiUniversal`,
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
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function getSOTA_ATRData({ SOTAATR }: { SOTAATR: string }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.GetResearchSotaDetails",
    method: "Post",
    body: {
      Type: SOTAATR,
    },
    isFormData: false,
    isQueryString: false,
  };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
      `${urls.baseurl}/Common/CallApiUniversal`,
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
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function getSOTAData({ SOTA }: { SOTA: string }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.GetResearchSotaDetails",
    method: "Post",
    body: {
      Type: SOTA,
    },
    isFormData: false,
    isQueryString: false,
  };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
      `${urls.baseurl}/Common/CallApiUniversal`,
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
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function getETPData({ ETP }: { ETP: string }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.GetResearchEtpCompiledDetails",
    method: "Post",
    body: {
      Type: ETP,
    },
    isFormData: false,
    isQueryString: false,
  };
  const credentialsJson = JSON.stringify(formFields);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const requestBody = { data: Data };
  const agent = new https.Agent({ rejectUnauthorized: false });
  try {
    const response = await axios.post(
      `${urls.baseurl}/Common/CallApiUniversal`,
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
    if (axios.isAxiosError(error)) {
      errorMessage =
        error.response?.data?.message || error.message || "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}
