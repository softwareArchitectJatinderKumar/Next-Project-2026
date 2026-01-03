"use server";
import {
    decryptDataforResponse,
    encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import urls from "@/app/url";
import { authOptions } from "@/utils/authOptions";
import axios from "axios";
import https from "https";
import { getServerSession } from "next-auth";

// const fetchReasonData = async () => {
//     const session = await getServerSession(authOptions);
//     const bearerToken = session?.user?.token;
//     const agent = new https.Agent({
//         rejectUnauthorized: false,
//     });
//     const formfields = {
//         VId: null,
//     };
//     let splitValue = bearerToken?.split("NEXT2121ANG");
//     const credentialsJson = JSON.stringify(formfields);
//     const { Data } = encryptData(credentialsJson, splitValue![1]);
//     let requestBody = {
//         data: Data,
//     };

//     try {
//         const response = await axios.post(
//             `${urls.baseurl}/ElectPlacementDeregistration/ElectDeregReasonPathway`,
//             requestBody,
//             {
//                 headers: {
//                     Authorization: `Bearer ${bearerToken}`,
//                     "Content-Type": "application/json",
//                 },
//                 httpsAgent: agent,
//             }
//         );

//         const ApiData = response.data;
//         const responseData = decryptDataforResponse(ApiData, splitValue![1]);

//         let data = JSON.parse(responseData);
//         return {
//             statusCode: response.status,
//             data: data,
//         };
//     } catch (error) {
//         return {
//             statusCode: (error as any).status,
//             data: null,
//         };
//     }
// };

// export { fetchReasonData };


export async function fetchReasonData() {
    const session = await getServerSession(authOptions);


    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });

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

    let requestBody = {
        data: Data, // The encrypted data
    };


    try {
        const response = await axios.post(
            `${urls.baseurl}/ElectPlacementDeregistration/ElectDeregReasonPathway`,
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
            message: "Pathway data fetched successfully",
            status: "success",
            ApiData, // Return the decrypted data
        };
    } catch (error: unknown) {

        let errorMessage = "An unknown error occurred";

        if (error instanceof Error) {
            errorMessage = error.message;
        } else if (axios.isAxiosError(error)) {
            errorMessage = error.response?.data?.message || error.message || "API request failed";
        }
        return {
            message: errorMessage,
            status: "error",
        }
    }
}
