"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";


// GET API-I
export async function GetProgramsList() {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false,
    });
    const formfields = {
        routeKey: "cop.GetProgramsList",
        method: "Get",
        body: {},
        IsFormData: false,
        IsQueryString: false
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

export async function GetStudentDetails() {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false,
    });
    const formfields = {
        routeKey: "cop.GetStudentDetails",
        method: "Get",
        body: {},
        IsFormData: false,
        IsQueryString: false
    }

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue[1]);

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

export async function CheckEligibilty() {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false,
    });
    const formfields = {
        routeKey: "cop.CheckEligibilty",
        method: "Get",
        body: {},
        IsFormData: false,
        IsQueryString: false
    }

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue[1]);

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

export async function getCopDetail() {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false,
    });
    const formfields = {
        routeKey: "cop.GetCopDetail",
        method: "Get",
        body: {},
        IsFormData: false,
        IsQueryString: false
    }

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue[1]);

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


// -------------ALREADY APPLIED-------------------
export async function GetStudentsCOPStatus() {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false,
    });
    const formfields = {
        routeKey: "cop.GetStudentsCOPStatus",
        method: "Get",
        body: {},
        IsFormData: false,
        IsQueryString: false
    }

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue[1]);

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

export async function GetCOPCourseDatas(id: number) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false,
    });
    const formfields = {
        routeKey: "cop.GetCOPCourseDatas",
        method: "Get",
        body: {
            id: id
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


export async function GetFinalFeeOrderNos() {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false,
    });
    const formfields = {
        routeKey: "cop.GetFinalFeeOrderNos",
        method: "Get",
        body: {},
        IsFormData: false,
        IsQueryString: false
    }

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue[1]);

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



// POST API
export async function SaveCopDetails(Data: any) {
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
            'http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal',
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


export async function SaveInternationalFee(Data: any) {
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
            'http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal',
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




// FILE UPLOAD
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



interface PaymentDetails {
    OrderNo: string;
    Name: string;
    Amount: string;
    Type: string;
    Email: string;
    Mobile: string;
    ResponseUrl: string;
}

export async function GetPaymentUrl(paymentData: any) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false,
    });

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    const { orderNo, InitialFee, feetype, name, email, mobile, LocalStoragekey, registerationNumber } = paymentData


    const formfields: PaymentDetails = {
        OrderNo: orderNo,
        Name: `${registerationNumber}_${name}`,
        Amount: InitialFee,
        Type: feetype,
        Email: email,
        Mobile: mobile,
        ResponseUrl: `${process.env.NEXTAUTH_URL}/dashboard/academic/copSummary?paymentType=${LocalStoragekey}&`

    };

    const json = JSON.stringify(formfields);
    const formData = new FormData();
    formData.append("id", json);


    try {
        const response = await axios.post(
            `http://msapi.lpu.in/authenticateapi/api/Payment/GetPaymentUrl`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`,
                },
                httpsAgent: agent,
            }
        );
        const ApiData = response.data;

        return {
            message: "data fetched successfully",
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



// Payment Summary
export async function SavePayment(Data: any) {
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
            'http://msapi.lpu.in/BaseApi/api/Common/CallApiUniversal',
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









