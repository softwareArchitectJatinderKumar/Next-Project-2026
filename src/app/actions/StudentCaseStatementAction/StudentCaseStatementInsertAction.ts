
"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";

export async function StudentCaseStatementInsertAction(formData: FormData) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.token) {
    throw new Error("Token is undefined");
  }

  const agent = new https.Agent({
    rejectUnauthorized: false, // Disable SSL certificate validation
  });

  try {
    const response = await axios.post(
     // `https://localhost:7145/api/SummerTermHostelBooking/StudentCaseStatementInsert`,
           `${urls.baseurl}/SummerTermHostelBooking/StudentCaseStatementInsert`,
      formData, // 🚀 Send FormData directly
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
          // ❌ Don't set "Content-Type": Axios + FormData handle it
        },
        httpsAgent: agent,
      }
    );

    const ApiData = response.data;

    return {
      message: "Data submitted successfully",
      status: "success",
      ApiData,
    };
  } catch (error) {
    console.error("API error:", error);
    return {
      message: "Data submission failed",
      status: "error",
    };
  }
}
