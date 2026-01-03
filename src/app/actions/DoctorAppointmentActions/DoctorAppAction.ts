'use server'
import axios from '@/utils/axios';
import https from "https";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
 
import urls from "@/app/url";
 

export const getDoctorDetails = async (Data:any, specialization: string ) => {
   
        const session = await getServerSession(authOptions);
        const agent = new https.Agent({
            rejectUnauthorized: false, // Disable SSL certificate validation
        });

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
                    httpsAgent: agent, // Disable SSL certificate verification
                }
            );

            const ApiData = response.data;

            return {
                message: "Categories fetched successfully",
                status: "success",
                ApiData, // Return the decrypted data
            };
        } catch (error) {

            return {
                message: "Categories fetching raise error",
                status: "error",
            };
        }
    }
 
 
export const getDoctorTimeSlot = async (Data:any) => {
     const session = await getServerSession(authOptions);
    const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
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
                    httpsAgent: agent, // Disable SSL certificate verification
                }
            );

            const ApiData = response.data;

            return {
                message: "Doctor Time Slots fetched successfully",
                status: "success",
                ApiData, // Return the decrypted data
            };
        } catch (error) {

            return {
                message: "Doctor Time Slots fetching raise error",
                status: "error",
            };
        }
}

 
    export const postDoctorAppointment = async (Data:any)=> {
         let requestBody = {
            data: Data, // The encrypted data
        };
         const agent = new https.Agent({
        rejectUnauthorized: false, // Disable SSL certificate validation
    });
         const session = await getServerSession(authOptions);
    
     try {
            const response = await axios.post(
                `${urls.baseurl}/Common/CallApiUniversal`,
                requestBody,
                {
                    headers: {
                        Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
                        "Content-Type": "application/json", // Content type is JSON
                    },
                    httpsAgent: agent, // Disable SSL certificate verification
                }
            );
console.log(response);
            const ApiData = response.data;

            return {
                message: "Doctor Appointment Done successfully",
                status: "success",
                ApiData, // Return the decrypted data
            };
        } catch (error) {

            return {
                message: "Doctor Appointment raise error",
                status: "error",
            };
        }
}