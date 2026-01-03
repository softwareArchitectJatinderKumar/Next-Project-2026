"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import {
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import https from "https";
import urls from "@/app/url";

export async function OJTAttendenceMarkDetail(Data:string) {
  const session = await getServerSession(authOptions);


  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });

  // const formfields = {
  //   Id:2642
   
  // };

  // if (!session?.user?.token) {
  //   throw new Error("Token is undefined");
  // }
  // let splitValue = session.user.token.split("NEXT2121ANG");
  // const credentialsJson = JSON.stringify(formfields);

  // // Encrypt the data
  // const { Data } = encryptData(credentialsJson, splitValue[1]);

  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
    const response = await axios.post(
      `${urls.baseurl}/OJT/OJTAttendanceMarkDetail`,
      // 'https://localhost:7118/api/OJTDashboard/AcademicDetailOJT',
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
      message: "attendence mark data fetched successfully",
      status: "success",
      ApiData, // Return the decrypted data
    };
  } catch (error) {

    return {
      message: "User registration failed.",
      status: "error",
    };
  }
}




    // useEffect(() => {
    //   const fetchPlacementData = async () => {
    //     if (isDataFetched.current) return;
  
    //     try {
    //       setLoading(true);
    //       const response = await  OJTAttendenceMarkDetail();
    //       console.log("message ", response)
  
    //       if (response.status === "success") {
    //         let apiData = response.ApiData;
    //         let splitValue = String(session?.user?.token).split("NEXT2121ANG");
    //         const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
    //         const parsedData = JSON.parse(decryptedData);
    //         // console.log("message", parsedData)
    //         setattendencemarkdetail(parsedData);
    //         onDataFetched(apiData);
    //       } else {
    //         setError(response.message);
    //       }
    //     } catch (err) {
    //       setError(err instanceof Error ? err.message : "Unknown error occurred");
    //     } finally {
    //       setLoading(false);
    //       isDataFetched.current = true;
    //     }
    //   };
  
    //   fetchPlacementData();
    // }, [onDataFetched, session]);
