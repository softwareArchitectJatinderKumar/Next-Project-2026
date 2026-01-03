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

export async function submitDepositFeeIntry(formObj: any) {
    // console.log("formObj", formObj);
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });

    const formfields = {
        VId: formObj?.VId,
        InputData: {
            DepositDate: String(formObj?.Date),
            BankName: String(formObj?.UPIBank.value),
            AccountNumber: String(formObj?.LPUAccountNumber),
            TermFee: String(formObj?.TutionFee),
            HostelFee: String(formObj?.HostelFee),
            TptFee: String(formObj?.TransportFee),
            OtherFee: String(formObj?.OtherFee),
            OtherRemarks: String(formObj?.OtherRemarks),
            PaymentMode: String(formObj?.PaymentMode),
            NETHolderName: String(formObj?.AccountHolderName),
            NETHolderAccountNo: String(formObj?.AccountNumber),
            NETHolderBankName: String(formObj?.BankName),
            NETUTRNumber: String(formObj?.UTR),
            TotalFee: String(
                Number(formObj?.TutionFee) +
                Number(formObj?.HostelFee) +
                Number(formObj?.TransportFee) +
                Number(formObj?.OtherFee)
            ),
            StudentContactNo: String(formObj?.StudentContact),
            FileName: String(formObj?.fileName)
        }
    };



    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }

    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    // console.log("credentialsJson", credentialsJson);
    // Encrypt the data
    const { Data } = encryptData(credentialsJson, splitValue[1]);

    let requestBody = {
        data: Data, // The encrypted data
    };
    // console.log("requestBody", requestBody);
    try {
        // console.log('hit the api', response)
        const response = await axios.post(`${urls.baseurl}/Accounts/SaveOnlineFeeDetail`,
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
        // console.log("ApiData", ApiData);
        return {
            message: "Data Submitted successfully",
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
        };
    }
}
