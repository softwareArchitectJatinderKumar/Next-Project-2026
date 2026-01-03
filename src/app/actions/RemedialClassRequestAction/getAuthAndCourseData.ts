"use server";

import {
    decryptDataforResponse,
    encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { authOptions } from "@/utils/authOptions";
import axios from "axios";
import { getServerSession } from "next-auth";
import https from "https";
import urls from "@/app/url";
export async function getAuthAndCourseData() {
    const session = await getServerSession(authOptions);
    const bearerToken = session?.user?.token;
    const agent = new https.Agent({
        rejectUnauthorized: false,
    });
    const formfields = {
        VId: null,
    };
    let splitValue = bearerToken?.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue![1]);
    let requestBody = {
        data: Data,
    };

    try {
        const response = await axios.post(
            `${urls.baseurl}/RemedialClassRequest/AuthAndFetchData`,
            requestBody,
            {
                headers: {
                    Authorization: `Bearer ${bearerToken}`,
                    "Content-Type": "application/json",
                },
                httpsAgent: agent,
            }
        );

        const ApiData = response.data;
        const responseData = decryptDataforResponse(ApiData, splitValue![1]);
        let data = JSON.parse(responseData);
        return {
            statusCode: response.status,
            data: data[0],
        };
    } catch (error) {
        return {
            statusCode: (error as any).status,
            data: null,
        };
    }
}
