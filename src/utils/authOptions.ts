
import NextAuth, { NextAuthOptions, User, getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { SignJWT } from "jose"; // Correct import for 'jose'
import { createSecretKey } from "crypto"; // Node.js built-in module for creating secret keys

import {
  GetServerSidePropsContext,
  NextApiRequest,
  NextApiResponse,
} from "next";
import urls from "@/app/url";



interface CustomUser extends User {
  username: string;
  email: string;
  token: string; // Add the token or other properties if needed
}

const encryptionKey = process.env.JWT_SECRET || "your-secret-key-here"; // 09-12-2024

const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials.password) {
          return null; // Reject if no credentials are provided
        }

        try {
          // const res = await fetch(`${urls.baseurl}`
          const res = await fetch(`${urls.baseurl}/security/createToken`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              username: credentials.username,
              password: credentials.password,
            }),
          });

          const data = await res.json();

          if (data.status === true) {
            const user: CustomUser = {
              id: data.id, // Adjust based on the API response
              username: "User Logged in",
              email: data.email, // Adjust if necessary
              token: data.token, // Include the token if necessary
            };

            return user;
          } else {

            return null;
          }
        } catch (error) {

          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/login", // Optional: custom sign-in page
  },
  callbacks: {

    async redirect({ url }) {
      const baseUrl = process.env.NEXTAUTH_URL || "http://172.19.2.214:4001"; // Fallback for local
      return url.startsWith(baseUrl) ? url : `${baseUrl}/dashboard`; // Redirect to /dashboard
    },

    async signIn({ user, account, profile, email, credentials }) {
      if (user) {
        return true;
      }

      return false;
    },

    async jwt({ token, user, trigger }) {
      if (user) {
        token._id = user.id?.toString();
        token.isVerified = user.isVerified;
        token.isAcceptingMessage = user.isAcceptingMessage;
        token.username = user.username;
        token.email = user.email;
        token.token = user.token;

           // Ensure tokenExpires and lastActivity are set as numbers
           token.tokenExpires = Number(Date.now() + 15 * 60 * 1000);  // 15 minutes expiration
           token.lastActivity = Number(Date.now());

      }
// console.log("Trigeer",token.token)
      // Token refresh logic
      if (trigger === "update") {

        // console.log("Trigeer",token.token)
        token.lastActivity = Number(Date.now());

      }

      // Handle token expiration and refresh if necessary
      if (user || token?.token) {
      if (typeof token.tokenExpires === 'number' && token.tokenExpires - Date.now() < 1 * 60 * 1000) {
        try {
          // console.log("refresh token call")
          if (!token.token) throw new Error("No token available for refresh");

          const refreshResponse = await fetch(`${urls.baseurl}/security/refreshtoken`, 

            {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token.token}`,
            },
            body: JSON.stringify({}),

          },);

          if (!refreshResponse.ok) throw new Error("Refresh failed");

          const refreshData = await refreshResponse.json();
          // console.log("Newtoke",refreshData.token)," ";
          if (refreshData?.status === true) {
            token.token = refreshData.token;
            token.tokenExpires = Number(Date.now() + 15 * 60 * 1000);  // 15 minutes expiration
            token.lastActivity = Number(Date.now());
          }
        } catch (error) {
          // console.error("Token refresh failed:", error);
        }
      }
    }

      return token;
    },

    async session({ session, token }) {
      // Assert that token.token and token.id are strings
      if (token) {
        session.user._id = token._id; // Type assertion
        session.user.isVerified = token.isVerified;

        session.user.token = token.token;
        session.user.name = "User Logged in";
      }

      return session;
    },
  },
  // Configure cookies
  cookies: {
    sessionToken: {
      name: "next-auth.session-token",
      options: {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/"
      },
    },
  },
  session: {
    strategy: "jwt", // Make sure this is set to 'jwt'
    maxAge: 15 * 60, // Max session duration: 15 minutes (in seconds)
  },
  secret: process.env.NEXTAUTH_SECRET, // Make sure the secret is configured
};

function auth( // <-- use this function to access the jwt from React components
  ...args:
    | [GetServerSidePropsContext["req"], GetServerSidePropsContext["res"]]
    | [NextApiRequest, NextApiResponse]
    | []
) {
  return getServerSession(...args, authOptions);
}

export { authOptions, auth };

// import NextAuth, { NextAuthOptions, User, getServerSession } from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import { SignJWT } from "jose"; // Correct import for 'jose'
// import { createSecretKey } from "crypto"; // Node.js built-in module for creating secret keys
// import https from "https";

// import {
//   GetServerSidePropsContext,
//   NextApiRequest,
//   NextApiResponse,
// } from "next";
// import urls from "@/app/url";
// import axios from "axios";

// export const dynamic = "force-dynamic";
// export const fetchCache = "force-no-store";
// export const revalidate = 0;

// interface CustomUser extends User {
//   username: string;
//   email: string;
//   token: string; // Add the token or other properties if needed
// }

// const encryptionKey = process.env.JWT_SECRET || "your-secret-key-here"; // 09-12-2024

// const authOptions: NextAuthOptions = {
//   providers: [
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         username: { label: "Username", type: "text" },
//         password: { label: "Password", type: "password" },
//         url: { label: "Url", type: "text" },
//         ipadd: { label: "ipadd", type: "text" },

//       },
//       async authorize(credentials, req: any) {
//         if (!credentials?.username || !credentials.password) {
//           return null; // Reject if no credentials are provided
//         }
//         //console.log(urls.baseurl);
//         try {

//        //   if (process.env.NODE_ENV === "development") {
//       //      process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
//       //    }

//           const httpsAgent = new https.Agent({
//             rejectUnauthorized: false,
//           });
//           //const forwarded = req.headers["x-forwarded-for"];
//           //     const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded)
//           //     ?.split(",")[0]
//           //   || req.headers["x-real-ip"]
//           // || req.socket?.remoteAddress
//           //|| null;

//           //Jatin Start
//           const forwarded = req.headers["x-forwarded-for"];
//           let ip: string | null = null;

//           if (forwarded) {
//             // x-forwarded-for can contain multiple IPs (client, proxy1, proxy2)
//             if (Array.isArray(forwarded)) {
//               ip = forwarded[0].split(",")[0].trim();
//             } else {
//               ip = forwarded.split(",")[0].trim();
//             }
//           }

//           // 2. Fall back to X-Real-IP header
//           if (!ip && req.headers["x-real-ip"]) {
//             ip = Array.isArray(req.headers["x-real-ip"])
//               ? req.headers["x-real-ip"][0]
//               : req.headers["x-real-ip"];
//           }

//           // 3. Fall back to socket IP (last resort)
//           if (!ip && req.socket?.remoteAddress) {
//             ip = req.socket.remoteAddress;
//           }
//           //Jatin End
//           const ip1 = req.headers["x-real-ip"] ?? null;
//           console.log('ip1', ip);
//           //console.log("User Login IP:", ip);
//           const res = await axios.post(
//             `${urls.baseurl}/security/createTokenStudentUMS`,
//             {
//               UserName: credentials.username,
//               MenuName: credentials.password,
//               ipAddress: credentials.ipadd                       //15-11-2025   
//             },
//             {
//               httpsAgent,
//               headers: {
//                 'X-Frontend-Url': credentials.url,
//                 'X-Frontend-IP': credentials.ipadd,

//                 // Force no caching in HTTP headers
//                 'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
//                 'Pragma': 'no-cache',
//                 'Expires': '0',
//                 'If-Modified-Since': '0',
//               },
//               // Prevent Axios from caching by setting a unique query param
//               params: {
//                 _ts: Date.now(), // Timestamp to prevent caching
//               },
//               // Disable Axios default cache (some environments may cache GET responses)
//               validateStatus: () => true, // optional, to always process the response

//             }
//           );
//           console.log(res);
//           const data = res.data;



//           if (data.status === true) {
//             const user: CustomUser = {
//               id: data.id, // Adjust based on the API response
//               username: "User Logged in",
//               email: data.email, // Adjust if necessary
//               token: data.token, // Include the token if necessary
//             };

//             return user;
//           } else {

//             return null;
//           }
//         } catch (error) {
//           console.log(error);
//           return null;
//         }
//       },
//     }),
//   ],
//   pages: {
//     signIn: "/login", // Optional: custom sign-in page
//   },
//   callbacks: {

//     // async redirect({ url }) {

//     //   const baseUrl = process.env.NEXTAUTH_URL || "http://172.19.2.214:4001"; // Fallback for local
//     //   return url.startsWith(baseUrl) ? url : `${baseUrl}/dashboard`; // Redirect to /dashboard
//     // },

//     async redirect({ url, baseUrl }) {
//       try {


//        const parsed = new URL(url);

// // ✔ Relative path before query
// const cleanPath = parsed.pathname;  

// // ✔ Token
// const token = parsed.searchParams.get("token");

// // ✔ Check if query string exists
// const hasQueryString = parsed.search.length > 0;

// // ✔ Check if token exists
// const hasToken = parsed.searchParams.has("token");
//         if(hasToken == true){
//           return `${baseUrl}${cleanPath}`; 
//         }
// else{
//         // Ensure only internal redirects
//         if (!url.startsWith(baseUrl)) {
//           return `${baseUrl}/dashboard`;
//         }


//         const path = url.replace(baseUrl, "");

//         // Split and remove last segment
//         const segments = path.split("/").filter(Boolean);
//         segments.pop(); // remove last one (token or ID)

//         // Construct parent path
//         const newPath = "/" + segments.join("/");

//         return `${baseUrl}${newPath}`;
//       }
//       } catch {
//         return `${baseUrl}/dashboard`;
//       }
//     },
//     async signIn({ user, account, profile, email, credentials }) {
//       if (user) {
//         return true;
//       }

//       return false;
//     },

//     async jwt({ token, user, trigger }) {
//       if (user) {
//         token._id = user.id?.toString();
//         token.isVerified = user.isVerified;
//         token.isAcceptingMessage = user.isAcceptingMessage;
//         token.username = user.username;
//         token.email = user.email;
//         token.token = user.token;
//       }

//       // Token refresh logic
//       if (trigger === "update") {
//         // console.log("Trigeer",token.token,"   ")
//         token.lastActivity = Number(Date.now());
//       }
//       console.log('Called Refreh Token');
//       // Handle token expiration and refresh if necessary
//       if (typeof token.tokenExpires === 'number' && token.tokenExpires - Date.now() < 1 * 60 * 1000) {
//         try {
//           // console.log("refresh token call")
//           if (!token.token) throw new Error("No token available for refresh");

//           const refreshResponse = await fetch(`${urls.baseurl}/security/refreshtoken`, {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//               "Authorization": `Bearer ${token.token}`,
//             },
//           });

//           if (!refreshResponse.ok) throw new Error("Refresh failed");

//           const refreshData = await refreshResponse.json();
//           // console.log("Newtoke",refreshData.token)," ";
//           if (refreshData?.status === true) {
//             token.token = refreshData.token;
//             token.tokenExpires = Number(Date.now() + 15 * 60 * 1000);  // 15 minutes expiration
//             token.lastActivity = Number(Date.now());
//           }
//         } catch (error) {
//           console.error("Token refresh failed:", error);
//         }
//       }

//       return token;
//     },

//     async session({ session, token }) {
//       // Assert that token.token and token.id are strings
//       if (token) {
//         session.user._id = token._id; // Type assertion
//         session.user.isVerified = token.isVerified;

//         session.user.token = token.token;
//         session.user.name = "User Logged in";
//       }
//       //console.log(session);
//       return session;
//     },
//   },
//   // Configure cookies
//   cookies: {
//     sessionToken: {
//       name: "next-auth.session-token",
//       options: {
//         httpOnly: true,
//         secure: false,
//         sameSite: "lax",
//         path: "/"
//       },
//     },
//   },
//   session: {
//     strategy: "jwt", // Make sure this is set to 'jwt'
//     maxAge: 15 * 60, // Max session duration: 15 minutes (in seconds)
//   },
//   secret: process.env.NEXTAUTH_SECRET, // Make sure the secret is configured
// };

// function auth( // <-- use this function to access the jwt from React components
//   ...args:
//     | [GetServerSidePropsContext["req"], GetServerSidePropsContext["res"]]
//     | [NextApiRequest, NextApiResponse]
//     | []
// ) {
//   return getServerSession(...args, authOptions);
// }

// export { authOptions, auth };