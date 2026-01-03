"use server"
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function GetTermOffEligibility()
{
    
    const session = await getServerSession(authOptions);
    const formfields = {
           "DATA": "12403357"
            };
            const credentialsJson = JSON.stringify(formfields);
            if (!session || !session.user || !session.user.token) {
              throw new Error("Session or token is missing");
            }
            let splitValue = session.user.token.split("NEXT2121ANG");
            // Encrypt the data
            const { Data } = encryptData(credentialsJson, splitValue[1]);
   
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
            `${urls.baseurl}/TermOff/GetTermOffEligibility`,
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

export async function GetTermoffData()
{
    
    const session = await getServerSession(authOptions);
    const formfields = {
           "DATA": "12403357"
            };
            const credentialsJson = JSON.stringify(formfields);
            if (!session || !session.user || !session.user.token) {
              throw new Error("Session or token is missing");
            }
            let splitValue = session.user.token.split("NEXT2121ANG");
            // Encrypt the data
            const { Data } = encryptData(credentialsJson, splitValue[1]);
   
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
            `${urls.baseurl}/TermOff/GetTermOffData`,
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


//save the Term off data 
export async function SaveTermOffData(Data: any) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let requestBody = {
        data: Data, 
    };
    try {
        const response = await axios.post(
            `${urls.baseurl}/termoff/SaveTermOffData`,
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