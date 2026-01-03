
"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";


export async function FilePath(Data:string) {
  const session = await getServerSession(authOptions);

  const formfields = {

  };

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }
  let splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(formfields);

  // Encrypt the data
//   const { Data } = encryptData(credentialsJson, splitValue[1]);

  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });



  let requestBody = {
    data: Data, // The encrypted data
  };

  try {
    console.log("toekn",session?.user?.token)
    const response = await axios.post(
      `${urls.baseurl}/Common/CallApiUniversal`,  // Ensure the correct endpoint
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`, // Authorization header with bearer token
          "Content-Type": "application/json",
        },
        httpsAgent: agent, // Disable SSL certificate verification
      }
    );
    console.log(response.data);
    return {
      message: "course data fetch successfully",
      status: "success",
      ApiData: response.data,
    };
  } catch (error: unknown) {
  
    return {
      message: "checked fetching raise error",
      status: "error",
    };
  }
}
