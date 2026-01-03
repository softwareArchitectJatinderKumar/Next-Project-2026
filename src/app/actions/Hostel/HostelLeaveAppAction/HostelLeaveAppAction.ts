

"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {
    decryptDataforResponse,
    encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function GetLeaveTermAction() {
    debugger;
    const session = await getServerSession(authOptions);

    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }

    const formfields = {
        VId: 0,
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
            //`https://localhost:7145/api/HostelDashboard/GetLeaveTerms`,
            `${urls.baseurl}/HostelDashboard/GetLeaveTerms`,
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
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the encrypted API response
        };
    } catch (error) {
        return {
            message: "Data fetching failed.",
            status: "error",
        };
    }
}

export async function GetLeaveBalanceAction() {
    debugger;
    const session = await getServerSession(authOptions);

    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }

    const formfields = {
        VId: 0,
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
            //`https://localhost:7145/api/HostelDashboard/GetLeaveBalance`,
            `${urls.baseurl}/HostelDashboard/GetLeaveBalance`,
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
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the encrypted API response
        };
    } catch (error) {
        return {
            message: "Data fetching failed.",
            status: "error",
        };
    }
}

export async function GetLeaveTypesAction() {
    debugger;
    const session = await getServerSession(authOptions);

    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }

    const formfields = {
        VId: 0,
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
            //`https://localhost:7145/api/HostelDashboard/GetLeaveTypes`,
            `${urls.baseurl}/HostelDashboard/GetLeaveTypes`,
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
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the encrypted API response
        };
    } catch (error) {
        return {
            message: "Data fetching failed.",
            status: "error",
        };
    }
}

export async function GetLeaveReasonsAction() {
    debugger;
    const session = await getServerSession(authOptions);

    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }

    const formfields = {
        VId: 0,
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
            //`https://localhost:7145/api/HostelDashboard/GetLeaveReasons`,
            `${urls.baseurl}/HostelDashboard/GetLeaveReasons`,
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
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the encrypted API response
        };
    } catch (error) {
        return {
            message: "Data fetching failed.",
            status: "error",
        };
    }
}


export async function InsertHostelLeaveAppAction(Data: string) {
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
        const response = await axios.post(
            //"https://localhost:7145/api/HostelDashboard/SaveHostelLeaveApplication",
            `${urls.baseurl}/HostelDashboard/SaveHostelLeaveApplication`,
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                    "Content-Type": "application/json",
                },
                httpsAgent: agent, // Disable SSL certificate verification
            }
        );
        const ApiData = response.data;

        return {
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the encrypted API response
        };
    } catch (error) {
        return {
            message: "Data fetching failed.",
            status: "error",
        };
    }
}





export async function getStudentHostelLeaveRecordAction() {
    debugger;
    const session = await getServerSession(authOptions);

    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }

    const formfields = {
        VId: 0,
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
            `${urls.baseurl}/HostelDashboard/GetStudentHostelLeaveRecord`,
            //`https://localhost:7145/api/HostelDashboard/GetStudentHostelLeaveRecord`,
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
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the encrypted API response
        };
    } catch (error) {
        return {
            message: "Data fetching failed.",
            status: "error",
        };
    }
}


export async function cancelLeaveRequestAction(Data: string) {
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
        const response = await axios.post(
            //"https://localhost:7145/api/HostelDashboard/CancelLeaveRequest",
            `${urls.baseurl}/HostelDashboard/CancelLeaveRequest`,
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                    "Content-Type": "application/json",
                },
                httpsAgent: agent, // Disable SSL certificate verification
            }
        );
        const ApiData = response.data;

        return {
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the encrypted API response
        };
    } catch (error) {
        return {
            message: "Data fetching failed.",
            status: "error",
        };
    }
}

export async function extendHostelLeaveAppAction(Data: string) {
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
        const response = await axios.post(
            //"https://localhost:7145/api/HostelDashboard/ExtendHostelLeaveApplication",
            `${urls.baseurl}/HostelDashboard/ExtendHostelLeaveApplication`,
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                    "Content-Type": "application/json",
                },
                httpsAgent: agent, // Disable SSL certificate verification
            }
        );
        const ApiData = response.data;

        return {
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the encrypted API response
        };
    } catch (error) {
        return {
            message: "Data fetching failed.",
            status: "error",
        };
    }
}

export async function convertHostelLeaveAppAction(Data: string) {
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
        const response = await axios.post(
            //"https://localhost:7145/api/HostelDashboard/ConvertHostelLeaveApplication",
            `${urls.baseurl}/HostelDashboard/ConvertHostelLeaveApplication`,
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                    "Content-Type": "application/json",
                },
                httpsAgent: agent, // Disable SSL certificate verification
            }
        );
        const ApiData = response.data;

        return {
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the encrypted API response
        };
    } catch (error) {
        return {
            message: "Data fetching failed.",
            status: "error",
        };
    }
}


export async function GetLeaveTypesForExtendAction(Data: string) {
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
        const response = await axios.post(
            //"https://localhost:7145/api/HostelDashboard/GetLeaveTypesForExtend",
            `${urls.baseurl}/HostelDashboard/GetLeaveTypesForExtend`,
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                    "Content-Type": "application/json",
                },
                httpsAgent: agent, // Disable SSL certificate verification
            }
        );
        const ApiData = response.data;

        return {
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the encrypted API response
        };
    } catch (error) {
        return {
            message: "Data fetching failed.",
            status: "error",
        };
    }
}


export async function GetLeaveTypesForConvertAction(Data: string) {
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
        const response = await axios.post(
            //"https://localhost:7145/api/HostelDashboard/GetLeaveTypesForConvert",
            `${urls.baseurl}/HostelDashboard/GetLeaveTypesForConvert`,
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                    "Content-Type": "application/json",
                },
                httpsAgent: agent, // Disable SSL certificate verification
            }
        );
        const ApiData = response.data;

        return {
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the encrypted API response
        };
    } catch (error) {
        return {
            message: "Data fetching failed.",
            status: "error",
        };
    }
}

