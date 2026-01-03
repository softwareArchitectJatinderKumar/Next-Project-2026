"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";

export async function getholidaysAction(Data: string) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let requestBody = {
        data:Data, // The encrypted data
    };
    try {
        const response = await axios.post(
              `${urls.baseurl}/LabExtension/getHolidays`,  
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


export async function getTimeSlotAction(Data: string) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let requestBody = {
        data: Data, // The encrypted data
    };
    try {
        const response = await axios.post(
              `${urls.baseurl}/LabExtension/getTime`,  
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

export async function getTimeAction(Data: string) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let requestBody = {
        data:Data, // The encrypted data
    };
    try {
        const response = await axios.post(
              `${urls.baseurl}/LabExtension/getTime`,  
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

export async function getValidateRegNoAction(Data: string) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let requestBody = {
        data:Data, // The encrypted data
    };
    try {
        const response = await axios.post(
              `${urls.baseurl}/LabExtension/ValidateRegNo`,  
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
export async function getEquipmentLabsAction() {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, 
    });

    const formfields = {
       Data:"0"
    };
    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    // Encrypt the data
    const { Data } = encryptData(credentialsJson, splitValue[1]);
    let requestBody = {
        data: Data, // The encrypted data
    };
    try {
        const response = await axios.post(
            `${urls.baseurl}/LabExtension/GetEquipmentLabs`,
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
    } catch (error) {
        return {
            message: "User  failed.",
            status: "error",
        };
    }
}
export async function getLabEquipmentsAction(Data: string) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let requestBody = {
        data:Data, // The encrypted data
    };
    try {
        const response = await axios.post(
              `${urls.baseurl}/LabExtension/LabEquipments`,  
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

export async function getLabAllotmentStatusAction() {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, 
    });

    const formfields = {
       Data:"0"
    };
    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    // Encrypt the data
    const { Data } = encryptData(credentialsJson, splitValue[1]);
    let requestBody = {
        data: Data, // The encrypted data
    };
    try {
        const response = await axios.post(
            `${urls.baseurl}/LabExtension/GetlaballotmentStatus`,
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
    } catch (error) {
        return {
            message: "User  failed.",
            status: "error",
        };
    }
}


export async function getLabApplicationAction(Data: string) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let requestBody = {
        data:Data, // The encrypted data
    };
    try {
        const response = await axios.post(
              `${urls.baseurl}/LabExtension/LabApplication`,  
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

export async function getViewDetailsAction(Data: string) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let requestBody = {
        data:Data, // The encrypted data
    };
    try {
        const response = await axios.post(
              `${urls.baseurl}/LabExtension/ViewDetails`,  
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

