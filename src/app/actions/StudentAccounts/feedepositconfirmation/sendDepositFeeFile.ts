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
import { getPropertyValueFoDepositFee } from "./getPropertyValueForDepositFee";
// import { getPropertyValueForBankLoan } from "./getPropertyValueForBankLoan";


export async function sendDepositFeeFile(registraionNumber: number, file: any) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
    // console.log(file);
    const folderPath = await getPropertyValueFoDepositFee(registraionNumber);

    if (!session?.user?.token) throw new Error("Session token is missing");
    let splitValue = String(session.user.token).split("NEXT2121ANG");
    if (!splitValue[1]) throw new Error("Invalid token format");
    const decryptedData = decryptDataforResponse(folderPath?.ApiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    // console.log(parsedData);


    const formfields = new FormData();
    formfields.append("file", file);
    formfields.append("folderPath", parsedData[0]?.PropertyValue);
    // console.log(formfields);
    // if (!session?.user?.token) {
    //     throw new Error("Token is undefined");
    // }

    // let splitValue = session.user.token.split("NEXT2121ANG");


    // // Encrypt the data
    // const { Data } = encryptData(credentialsJson, splitValue[1]);



    try {
        // console.log('hit the api', response)
        const response = await axios.post(
            `${urls.baseurl}/Accounts/CommonSaveFileAPI`,
            formfields,
            {
                headers: {
                    Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                    "Content-Type": "multipart/form-data", // Content type is multipart/form-data
                },
                httpsAgent: agent, // Disable SSL certificate verification
            }
        );

        // console.log("Api", response);
        const ApiData = response.data;
        // console.log("ApiData", ApiData);
        return {
            message: "File send successfully",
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
        // console.log("haha", errorMessage)
        return {
            message: errorMessage,
            status: "error",
        };
    }
}
