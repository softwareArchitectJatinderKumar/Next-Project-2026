"use server";
import axios from "@/utils/axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";

export async function Capstoncourse() {
  const session = await getServerSession(authOptions);

  const formfields = {
    VId: 0,
  };

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  let splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formfields);

  // Encrypt the data
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });



  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
    const response = await axios.post(
      `${urls.baseurl}/Academic/GetCapstoneProjSubmissionCategories`,  // Ensure the correct endpoint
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
      message: "course data fetch successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error: unknown) {

    return {
      message: "course fetching raise error",
      status: "error",
    };
  }
}


export async function Checkedrule() {
  const session = await getServerSession(authOptions);

  const formfields = {

  };

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  let splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formfields);

  // Encrypt the data
  const { Data } = encryptData(credentialsJson, splitValue[1]);

  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });



  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
    const response = await axios.post(
      `${urls.baseurl}/Academic/GetCapstoneProjConcentDetails`,  // Ensure the correct endpoint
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
      message: "course data fetch successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error: unknown) {

    return {
      message: "checked fetching raise error",
      status: "error",
    };
  }
}

export async function Countries() {
  const session = await getServerSession(authOptions);

  const formfields = {
    Category: "Country",
    Value: ""
  };

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  let splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formfields);

  // Encrypt the data
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
    const response = await axios.post(
      `${urls.baseurl}/Academic/GetCapstoneCountryCityDetails`,  // Ensure the correct endpoint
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
      message: "course data fetch successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error: unknown) {

    return {
      message: "countries fetching raise error",
      status: "error",
    };
  }
}



export async function States(Data: string) {
  const session = await getServerSession(authOptions);

  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
    const response = await axios.post(
      `${urls.baseurl}/Academic/GetCapstoneCountryCityDetails`,  // Ensure the correct endpoint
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
      message: "course data fetch successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error: unknown) {

    return {
      message: "states fetching raise error",
      status: "error",
    };
  }
}




export async function Cities(Data: string) {
  const session = await getServerSession(authOptions);


  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
    const response = await axios.post(
      `${urls.baseurl}/Academic/GetCapstoneCountryCityDetails`,  // Ensure the correct endpoint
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
      message: "course data fetch successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error: unknown) {

    return {
      message: "cities fetching raise error",
      status: "error",
    };
  }
}




export async function SubmitData(Data: string, formfiles: any) {
  const session = await getServerSession(authOptions);
  
  //ForTesting
  let formData = new FormData();
  for (const [key, file] of Object.entries(formfiles)) {
    if (file && file instanceof File) {
      // Prefix the key to the filename
      const encodedFile = new File([file], `${key}__${file.name}`, { type: file.type });
      formData.append("files", encodedFile);  // base service only allows "files"
    }
  }
  // for (const [key, value] of Object.entries(formfiles)) {
  //   formData.append(key, value as string | Blob);
  // }
  // let jsonParData = JSON.parse(Data);
  // for (const [key, value] of Object.entries(jsonParData)) {
  //   formData.append(key, value as string | Blob);
  // }
  formData.append("data", Data);
  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });
  // let requestBody = {
  //   data: Data, // The encrypted data
  //   files: formfiles, // Include the form files
  // };

  console.log("Request Body:", formData);

  try {
    const response = await axios.post(
      // `${urls.baseurl}/Academic/InsertCapstoneProjDetails`,  // Ensure the correct endpoint
      `${urls.baseurl}/Common/CallApiUniversal`,  // Ensure the correct endpoint
      formData,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
          "Content-Type": "multipart/form-data",
        },
        httpsAgent: agent, // Disable SSL certificate verification
      }
    );

    return {
      message: "Project submission successful",
      status: "success",
      ApiData: response.data,
    };
  } catch (error: any) {
    debugger;
    console.log("Project submission error:",error);
    return {
      message:error,
      status: "error",
    };
  }
}








