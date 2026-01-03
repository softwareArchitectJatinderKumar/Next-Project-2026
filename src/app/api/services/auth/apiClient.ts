"use server";
import axios from "axios";
import https from "https";
import { getServerSession } from "next-auth";
import { authOptions } from "@/utils/authOptions";
import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import urls from "@/app/url";
import { redirect } from "next/navigation";

const agent = new https.Agent({ rejectUnauthorized: false });

// Simple in-memory cache
const cache: Record<string, { data: any; expiry: number }> = {};

// TTL in milliseconds (e.g., 5 min)
const CACHE_TTL = 5 * 60 * 1000;
export async function apiPost(
  endpoint: string,
  formfields: any = null,
  rawEncryptedData: string | null = null,
  useCache: boolean = false   // ✅ default false
) {
  try {
    const session = await getServerSession(authOptions);
    const token = session?.user?.token;
    
    if (!token) {
      redirect("https://ums.lpu.in/lpuums/");
      return { status: "error", message: "Token is missing" };
    }

    const cacheKey = `${session.user.token}:${endpoint}`;

    // Only check cache if useCache is true
    if (useCache && cache[cacheKey] && cache[cacheKey].expiry > Date.now()) {
      return {
        status: "success",
        message: "success (from cache)",
        ApiData: cache[cacheKey].data,
      };
    }

    let requestBody;
    if (rawEncryptedData) {
      requestBody = { data: rawEncryptedData };
    } else {
      const split = token.split("NEXT2121ANG");
      const key = split[1];
      const bodyJson = JSON.stringify(formfields);
      const { Data } = encryptData(bodyJson, key);
      requestBody = { data: Data };
    }

    const response = await axios.post(`${urls.baseurl}${endpoint}`, requestBody, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      httpsAgent: agent,
    });

    // Save in cache only if useCache is true
    if (useCache) {
      cache[cacheKey] = {
        data: response.data,
        expiry: Date.now() + CACHE_TTL,
      };
    }

    return { status: "success", message: "success", ApiData: response.data };
  } catch (error: any) {
    const dynamicMessage =
      error?.response?.data?.message ||
      error?.response?.data?.Message ||
      error?.response?.data?.error ||
      error?.message ||
      "Something went wrong";

    return { status: "error", message: dynamicMessage };
  }
}
