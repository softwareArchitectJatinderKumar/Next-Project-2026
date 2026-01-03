"use server"
import axios from 'axios';
import { getServerSession } from "next-auth";
import { authOptions } from '@/utils/authOptions';
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import https from 'https';
import urls from "@/app/url";


export async function getStudentDetails(regno: number) {
    const session = await getServerSession(authOptions);

    if (!session?.user?.token) {
        throw new Error("User token is missing");
    }
    const bearerToken = session?.user?.token;

    const agent = new https.Agent({
        rejectUnauthorized: false,
    });

    const formfields = {
        "routeKey": "academic.GetStudentsDetails",
        "method": "POST",
        "body": {
            "VID": regno
        },
        "IsFormData": false,
        "IsQueryString": false
    };

    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);

    // Encrypt the data
    const { Data } = encryptData(credentialsJson, splitValue[1]);

    let requestBody = {
        data: Data, // The encrypted data
    };

    try {
        const response = await axios.post(
            `${urls.baseurl}/Common/CallApiUniversal`,
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                    "Content-Type": "application/json", // Content type is JSON
                },
                httpsAgent: agent,
            }
        );
        const ApiData = response.data;
        const responseData = decryptDataforResponse(ApiData, splitValue![1]);
        let finalData = JSON.parse(responseData);
        return {
            message: "Data fetched successfully",
            status: "success",
            data: finalData[0], // Return the decrypted data
        };
    }
    catch (error) {
        return {
            message: "Data not fetched",
            status: "error",
        };
    }

}

export async function getOptions(regno: number) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.token) {
        throw new Error("User token is missing");
    }
    const bearerToken = session?.user?.token;

    const agent = new https.Agent({
        rejectUnauthorized: false,
    });

    const formfields = {
        "routeKey": "academic.GetCourseWorkOption",
        "method": "POST",
        "body": {
            "VID": regno
        },
        "IsFormData": false,
        "IsQueryString": false
    };

    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);

    // Encrypt the data
    const { Data } = encryptData(credentialsJson, splitValue[1]);

    let requestBody = {
        data: Data, // The encrypted data
    };

    try {
        const response = await axios.post(
            `${urls.baseurl}/Common/CallApiUniversal`,
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                    "Content-Type": "application/json", // Content type is JSON
                },
                httpsAgent: agent,
            }
        );
        const ApiData = response.data;
        const responseData = decryptDataforResponse(ApiData, splitValue![1]);
        let finalData = JSON.parse(responseData);
        return {
            message: "Data fetched successfully",
            status: "success",
            data: finalData, // Return the decrypted data
        };
    }
    catch (error) {
        return {
            message: "Data not fetched",
            status: "error",
        };
    }


}


export async function sendRequest(regno: number, selectedCourseWork: string) {
    const session = await getServerSession(authOptions);

    if (!session?.user?.token) {
        throw new Error("User token is missing");
    }
    const bearerToken = session?.user?.token;

    const agent = new https.Agent({
        rejectUnauthorized: false,
    });

    const formfields = {
        "routeKey": "academic.SendRequest",
        "method": "POST",
        "body": {
            "VID": regno,
            "SelectedCourseWork": selectedCourseWork
        },
        "IsFormData": false,
        "IsQueryString": false
    };

    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);

    // Encrypt the data
    const { Data } = encryptData(credentialsJson, splitValue[1]);

    let requestBody = {
        data: Data, // The encrypted data
    };

    try {
        const response = await axios.post(
            `${urls.baseurl}/Common/CallApiUniversal`,
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                    "Content-Type": "application/json", // Content type is JSON
                },
                httpsAgent: agent,
            }
        );
        const ApiData = response.data;
        const responseData = decryptDataforResponse(ApiData, splitValue![1]);
        let finalData = JSON.parse(responseData);
        return {
            message: "Data fetched successfully",
            status: "success",
            data: finalData[0], // Return the decrypted data
        };
    }
    catch (error) {
        return {
            message: "Data not fetched",
            status: "error",
        };
    }
}

export async function CourseWorkCheck(regno: number, type: string) {
    const session = await getServerSession(authOptions);

    if (!session?.user?.token) {
        throw new Error("User token is missing");
    }
    const bearerToken = session?.user?.token;

    const agent = new https.Agent({
        rejectUnauthorized: false,
    });

    const formfields = {
        "routeKey": "academic.CourseWorkCheck",
        "method": "POST",
        "body": {
            "VID": regno,
            "Type": type
        },
        "IsFormData": false,
        "IsQueryString": false
    };

    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);

    // Encrypt the data
    const { Data } = encryptData(credentialsJson, splitValue[1]);

    let requestBody = {
        data: Data, // The encrypted data
    };

    try {
        const response = await axios.post(
            `${urls.baseurl}/Common/CallApiUniversal`,
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                    "Content-Type": "application/json", // Content type is JSON
                },
                httpsAgent: agent,
            }
        );
        const ApiData = response.data;
        const responseData = decryptDataforResponse(ApiData, splitValue![1]);
        let finalData = JSON.parse(responseData);
        return {
            message: "Data fetched successfully",
            status: "success",
            data: finalData, // Return the decrypted data
        };
    }
    catch (error) {
        return {
            message: "Data not fetched",
            status: "error",
        };
    }
}


export async function submitDoc(file: File | any) {

    // const formData = new FormData();
    // formData.append("file", file);
    // formData.append("name", file.name);
    // formData.append("VID", "12529629");

    // try {
    //     const res = await axios.post(
    //        `${urls.baseurl}/Common/CallApiUniversal`,
    //         formData,
    //         {
    //             headers: {
    //                 "Content-Type": "multipart/form-data",
    //             },
    //         }
    //     );

    //     return { success: true, data: res.data };
    // } catch (err: any) {

    //     if (err.response) {
    //         return { success: false, error: err.response.data || err.response.statusText };
    //     } else if (err.request) {
    //         return { success: false, error: "No response from server" };
    //     } else {
    //         return { success: false, error: err.message };
    //     }
    // }
}
