"use server";
import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import https from "https";
import urls from "@/app/url";

interface DownloadResponse {
  message: string;
  status: "success" | "error";
  ApiData?: string;
}

export async function getdownlaodreportbonafideAction(Data: string): Promise<DownloadResponse> {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.token) {
      return {
        message: "Authentication required",
        status: "error"
      };
    }

    const agent = new https.Agent({
      rejectUnauthorized: process.env.NODE_ENV !== "production"
    });

    const response = await axios.post(
      `${urls.baseurl}/Rdlreports/DownloadReport`,
      { data: Data },
      {
        headers: {
          Authorization: `Bearer ${session.user.token}`,
          "Content-Type": "application/json"
        },
        httpsAgent: agent,
        responseType: "arraybuffer",
        timeout: 30000
      }
    );

    if (!response.data || response.data.byteLength === 0) {
      return {
        message: "Empty PDF response from server",
        status: "error"
      };
    }

    // Verify PDF header
    const header = new Uint8Array(response.data.slice(0, 4));
    if (header[0] !== 0x25 || header[1] !== 0x50 || header[2] !== 0x44 || header[3] !== 0x46) {
      console.error("Invalid PDF header:", header);
      return {
        message: "Invalid PDF format received",
        status: "error"
      };
    }

    return {
      message: "PDF generated successfully",
      status: "success",
      ApiData: Buffer.from(response.data).toString("base64")
    };

  } catch (error: any) {
    console.error("PDF generation error:", error);

    let errorMessage = "Failed to generate PDF";
    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || error.message || errorMessage;
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return {
      message: errorMessage,
      status: "error"
    };
  }
}