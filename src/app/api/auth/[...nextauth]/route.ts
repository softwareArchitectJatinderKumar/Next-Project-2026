import { authOptions } from "@/utils/authOptions";
import NextAuth from "next-auth/next";

//export const runtime = "nodejs";
//export const dynamic = "force-dynamic";
//export const fetchCache = "force-no-store";
//export const revalidate = 0;
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };