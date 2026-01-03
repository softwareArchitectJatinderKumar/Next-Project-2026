'use server'
import { authOptions } from "@/utils/authOptions"
import { getServerSession } from "next-auth"
import https from "https";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import axios from "axios";
import urls from "@/app/url";

export async function getRevenuSavedIdea() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = { routeKey :"academic.SavedIdeas",  method : "Post",
    body : {

    },
    isFormData : false,
    isQueryString : false };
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
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function getTypeofIdea(){
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if(!splitValue[1]) throw new Error("Invalid token format");

  const formFields={routeKey : "academic.TypesOfIdea",
    method : "Post",
    body : {

    },
    isFormData : false,
    isQueryString : false};
    const credentialsJson = JSON.stringify(formFields);
    const {Data} = encryptData(credentialsJson, splitValue[1]);
    const requestBody = {data:Data};
    const agent = new https.Agent({rejectUnauthorized:false});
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
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
  }


export async function getMentorDetails({id} : any) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");
     const formFields={
 	   routeKey : "academic.CheckMentor",
     method : "POST",
     body : {
 		  Mentor: id
     },
     IsFormData: false,
     IsQueryString : false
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
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}


export async function upload_PDF_File({
  file,
  rowId,
  NameOfFile,
}: {
  file: File;
  rowId: string;
  NameOfFile: string;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) throw new Error("Token is undefined");

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.UploadRevGenAttachment",
    method: "POST",
    body: { Id: rowId, FileName: NameOfFile },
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

export async function getSubmittedRevenuIdea(){
  const session = await getServerSession(authOptions);
  if(!session?.user.token){
    throw new Error("Token is undefined");
  }
  const splitValue = session.user.token.split("NEXT2121ANG");
  if(!splitValue[1]) throw new Error("Invalid token format");

  const formFields={ 
	  routeKey : "academic.SubmittedRevenueIdeas",
    method : "POST",
    body : {
    },
    IsFormData: false,
    IsQueryString : false
  }
  const credentialsJson = JSON.stringify(formFields);
  const {Data} = encryptData(credentialsJson, splitValue[1]);
  const requestBody = {data:Data};
  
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
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function deleteSavedSubmit({deleteid}:{deleteid:number}){
  const session = await getServerSession(authOptions);
  if(!session?.user.token){
    throw new Error("Token is undefined");
  }
  const splitValue = session.user.token.split("NEXT2121ANG");
  if(!splitValue[1]) throw new Error("Invalid token format");
 
  const formFields={ 
	  routeKey : "academic.DeleteRevGenIdea",
    method : "POST",
    body : {
      Id:deleteid
    },
    IsFormData: false,
    IsQueryString : false
  }
  const credentialsJson = JSON.stringify(formFields);
  const {Data} = encryptData(credentialsJson, splitValue[1]);
  const requestBody = {data:Data};
  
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
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function GetTeamMember({ Regno }: { Regno: string }) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = {
    routeKey: "academic.CheckRegNo",
    method: "POST",
    body: { Regno }, // use Regno directly
    IsFormData: false,
    IsQueryString: false,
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
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function finalSubmission({ xmlData}:{ xmlData: string}){
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  const splitValue = session.user.token.split("NEXT2121ANG");
  if(!splitValue[1]) throw new Error("Invalid token format");
  const formFields={routeKey : "academic.FinalRevGenIdea",
    method : "Post",
    body : {
        Xml: xmlData,
    },
    isFormData : false,
    isQueryString : false};
    const credentialsJson = JSON.stringify(formFields);
    const {Data} = encryptData(credentialsJson, splitValue[1]);
    const requestBody = {data:Data};
    const agent = new https.Agent({rejectUnauthorized:false});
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
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
  }

export async function SaveRevnueIdea(payload: any) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = { routeKey :"academic.SaveRevGenIdea",  method : "Post",
    body : payload,
    isFormData : false,
    isQueryString : false };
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
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function getTeamberWithId({id}:{id:number}){
  const session = await getServerSession(authOptions);
  if(!session?.user.token){
    throw new Error("Token is undefined");
  }
  const splitValue = session.user.token.split("NEXT2121ANG");
  if(!splitValue[1]) throw new Error("Invalid token format");

  const formFields={ 
	  routeKey : "academic.GetTeamMembers",
    method : "POST",
    body : {
      Id:id
    },
    IsFormData: false,
    IsQueryString : false
  }
  const credentialsJson = JSON.stringify(formFields);
  const {Data} = encryptData(credentialsJson, splitValue[1]);
  const requestBody = {data:Data};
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
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}

export async function UpdateRevnueIdea(payload: any) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const splitValue = session.user.token.split("NEXT2121ANG");
  if (!splitValue[1]) throw new Error("Invalid token format");

  const formFields = { routeKey :"academic.UpdateRevGenIdea",  method : "Post",
    body : payload,
    isFormData : false,
    isQueryString : false };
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
        error.response?.data?.message ||
        error.message ||
        "API request failed";
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { message: errorMessage, status: "error" };
  }
}