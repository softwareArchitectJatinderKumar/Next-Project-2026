"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { decryptDataforResponse, encryptData, } from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";




export async function postSubmitStudentTrainingLetterDetailsActions(FormData: any) {

    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });


    console.log("formdata in actions", FormData);
    // const formfields = {
    //     "routeKey": "examination.SubmitStudentTrainingLetterDetails",
    //     "method": "POST",
    //     "body": {   // kjfhkljhljhlejhl 
    //         ...FormData,
    //         // "CompanyName": FormData.organizationName,
    //         // "CompanyAddress": FormData.organizationAddress,
    //         // "CompanyCity": FormData.organizationCity,
    //         // "CompanyState": FormData.organizationState,
    //         // "CompanyCountry": FormData.organizationCountry,
    //         // "CompanyPincode": FormData.organizationPincode,
    //         // "CompanyWebsite": FormData.organizationWebsite,
    //         // "ApplicationMode": FormData.applicationMode,
    //         // "StartDate": FormData.durationFrom,
    //         // "EndDate": FormData.durationTo,
    //         // "IsUpdate": 1,
    //         // "PersonName": FormData.authorityName,
    //         // "PersonEmail": FormData.authorityEmail,
    //         // "PersonContact": FormData.authorityPhone,
    //         // "PersonDesignation": FormData.authorityDesignation,
    //         // "AreaOfInterest": FormData.areaOfInterest,
    //         // "InternshipType": FormData.internshipType,
    //         // "OfferLetter": FormData.organizationOfferLetter,
    //     },
    //     "IsFormData": false,
    //     "IsQueryString": false
    // }
    // console.log("formfieldsactions", formfields.body);

    if (!session?.user?.token) {
        throw new Error("Token is undefined");
    }
    let splitValue = session.user.token.split("NEXT2121ANG");
    // const credentialsJson = JSON.stringify(FormData);

    // Encrypt the data
    // const { Data } = encryptData(credentialsJson, splitValue[1]);

    let requestBody = {
        data: FormData, // The encrypted data
    };

    try {
        const response = await axios.post(
            `${urls.baseurl}/Common/CallApiUniversal`,
            //  `${urls.PlacementCoordinatorReg}`,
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
        console.log('response from api data is', ApiData);

        return {
            message: "Application Submitted Successfully",
            status: "success",
            ApiData, // Return the decrypted data
        };
    } catch (error) {

        return {
            message: "Registration Failed",
            status: "error",
        };
    }
}

export async function getGetStudentTrainingLetterDetailsActions() {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
    const formfields = {
        "routeKey": "examination.GetStudentTrainingLetterDetails",
        "method": "POST",
        "body": {
            "Vid": 10800012
        },
        "IsFormData": false,
        "IsQueryString": false
    }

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
        console.log("ApiData in actions", ApiData)
        return {
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the decrypted data
        };
    }
    catch (error) {
        return {
            message: "Data not fetched",
            status: "error",
        };
    }

}

export async function getSubmitJoinedCompanyDetails(offer: any) {
    const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });

    const formfields = {
        "routeKey": "examination.SubmitJoinedCompanyDetails",
        "method": "POST",
        "body": {
            "id": offer?.id,
        },
        "IsFormData": false,
        "IsQueryString": false
    }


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
        console.log("ApiData in actions", ApiData)
        return {
            message: "Data fetched successfully",
            status: "success",
            ApiData, // Return the decrypted data
        };
    }
    catch (error) {
        return {
            message: "Data not fetched",
            status: "error",
        };
    }

} 