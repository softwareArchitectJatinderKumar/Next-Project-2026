// // // // "use client";
// // // // import { signIn } from "next-auth/react";
// // // // import { usePathname, useRouter } from "next/navigation";
// // // // import { useEffect } from "react";
// // // // import { useSession } from 'next-auth/react';

// // // // export default function AutoLoginss() {
// // // //   const pathname = usePathname();
// // // //   const router = useRouter();


// // // //   useEffect(() => {
// // // //     const loginName = pathname.split("/").filter(Boolean).at(-1); // gets last segment
// // // //     const storedLoginName = localStorage.getItem("loginName");

// // // //     if (!loginName || status === "authenticated") return;

// // // //     const autoLogin = async () => {
// // // //       if (storedLoginName && storedLoginName !== loginName) {
// // // //         localStorage.removeItem("token");
// // // //       }

// // // //       localStorage.setItem("loginName", loginName);

// // // //       const result = await signIn("credentials", {
// // // //         redirect: false,
// // // //         urlParam: pathname,
// // // //       });

// // // //       // if (!result || result.error) {
// // // //       //   router.push("/dashboard");
// // // //       // }
// // // //     };
// // // //   console.log("loginanem",loginName)
// // // //       autoLogin();
// // // //     }, [pathname, router, status]);

// // // //   return null; // important: since this isn't a UI component
// // // // }




// // // //Pushpender


// // // "use client"
// // // import axios from "axios";
// // // import { signIn, useSession } from "next-auth/react";
// // // import { usePathname, useRouter } from "next/navigation";
// // // import { useEffect, useRef } from "react";


// // // export default function AutoLoginss() {
// // //   const pathname = usePathname();
// // //   const router = useRouter();
// // //   const hasRun = useRef(false);  
// // //   const { data: session, status } = useSession();
// // //   const pathSegments = pathname.split("/").filter(Boolean);
// // //   const cleanRedirectPath = "/" + pathSegments.slice(0, -1).join("/"); // Final path
// // //   const segments = pathname.split("/").filter(Boolean);
// // //   const lastSegment = segments.at(-1);
// // //   const isToken = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/.test(lastSegment || "");
// // //   useEffect(() => {
// // //     debugger;
// // //      if (hasRun.current) return;
// // //         hasRun.current = true;
// // //     console.log('Session is',session);
// // //     if(session && isToken)
// // //     {
// // //       router.push(cleanRedirectPath);
// // //       return;
// // //     }

// // //     const loginName = pathname.split("/").filter(Boolean).at(-1); // gets last segment
// // //     // const storedLoginName = localStorage.getItem("loginName");
// // //     const restUrl=pathname.split("/").slice(0,-1).join('/') || ('//');
// // //     // console.log(restUrl);
// // //     if (!loginName || status === "authenticated") return;

// // //     const autoLogin = async () => {
// // //           try {
// // //           //    console.log(loginName);
// // //               debugger;
// // //                 if(!session)
// // //     {
// // //             const res = await axios.post('https://localhost:7125/security/createcommonumstoken', {
// // //               userName: loginName,
// // //               menuName: "test"
// // //             }, {
// // //               headers: {
// // //                 'Content-Type': 'application/json'
// // //               }
// // //             });
// // //                 const result = await signIn("credentials", {
// // //                       redirect: false,
// // //                       urlParam: res.data,
// // //                     });
// // //                     // console.log("result",result);
// // //                     if (!result || result.error) {

// // //                       router.push('/studentdashboard');
// // //                     }else{
// // //                       router.push(restUrl);
// // //                     }
// // //                   }
// // //           } catch (error) {
// // //             console.error('Error:', error);
// // //           }
// // //     };     
// // //           autoLogin();

// // //     }, [pathname]);

// // //   return null;  
// // // }

// // "use client";
// // import { signIn, useSession } from "next-auth/react";
// // import { usePathname, useRouter } from "next/navigation";
// // import { useEffect, useRef } from "react";

// // export default function AutoLoginss() {
// //   const pathname = usePathname();
// //   const router = useRouter();
// //   const hasRun = useRef(false);
// //   const { data: session, status } = useSession();
// // debugger;
// //   const pathSegments = pathname.split("/").filter(Boolean);
// //   const cleanRedirectPath = "/" + pathSegments.slice(0, -1).join("/"); 
// //   const lastSegment = pathSegments.at(-1);
// //   //const isToken = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/.test(lastSegment || "");
// //    const isToken = /^[A-Fa-f0-9]{64,}$/.test(lastSegment || "");

// //   useEffect(() => {
// //     if (hasRun.current) return;
// //     hasRun.current = true;

// //     if (session && isToken) {
// //       router.push(cleanRedirectPath);
// //       return;
// //     }

// //     if (!lastSegment || status === "authenticated") return;

// //     const autoLogin = async () => {
// //       try {
// //         debugger;
// //         // Instead of calling API here, just call signIn with params
// //         const result = await signIn("credentials", {
// //           redirect: false,
// //           username: lastSegment, // pass last segment as login name
// //           //userName:"bdf237fe468755e496d6e8a7e50bbf3ea410c51011f4c239f36b1313e1ab609d8492d32dee6186f66f86a33445f1aee086f4f9435f9d09118783b8cec7d9ea50eb506a176497dea5a3a9dbdc66fd2204bb454bd7fee07743d1f216b7085dd237",
// //           password: 'test',       // pass route to decide API inside NextAuth
// //           menu:window.location.href
// //         });
// //         console.log('Response is',result);
// //         if (!result || result.error) {
// //           router.push("/studentdashboard");
// //         } else {
// //           router.push(cleanRedirectPath);
// //         }
// //       } catch (error) {
// //         console.error("AutoLogin Error:", error);
// //       }
// //     };

// //     autoLogin();
// //   //}, [pathname, session, status, router, cleanRedirectPath, lastSegment, isToken]);
// //     }, [pathname]);

// //   return null;
// // }


// // // "use client";
// // // import { signIn } from "next-auth/react";
// // // import { usePathname, useRouter } from "next/navigation";
// // // import { useEffect } from "react";
// // // import { useSession } from 'next-auth/react';

// // // export default function AutoLoginss() {
// // //   const pathname = usePathname();
// // //   const router = useRouter();


// // //   useEffect(() => {
// // //     const loginName = pathname.split("/").filter(Boolean).at(-1); // gets last segment
// // //     const storedLoginName = localStorage.getItem("loginName");

// // //     if (!loginName || status === "authenticated") return;

// // //     const autoLogin = async () => {
// // //       if (storedLoginName && storedLoginName !== loginName) {
// // //         localStorage.removeItem("token");
// // //       }

// // //       localStorage.setItem("loginName", loginName);

// // //       const result = await signIn("credentials", {
// // //         redirect: false,
// // //         urlParam: pathname,
// // //       });

// // //       // if (!result || result.error) {
// // //       //   router.push("/dashboard");
// // //       // }
// // //     };
// // //   console.log("loginanem",loginName)
// // //       autoLogin();
// // //     }, [pathname, router, status]);

// // //   return null; // important: since this isn't a UI component
// // // }




// // //Pushpender


// // "use client"
// // import axios from "axios";
// // import { signIn, useSession } from "next-auth/react";
// // import { usePathname, useRouter } from "next/navigation";
// // import { useEffect, useRef } from "react";


// // export default function AutoLoginss() {
// //   const pathname = usePathname();
// //   const router = useRouter();
// //   const hasRun = useRef(false);  
// //   const { data: session, status } = useSession();
// //   const pathSegments = pathname.split("/").filter(Boolean);
// //   const cleanRedirectPath = "/" + pathSegments.slice(0, -1).join("/"); // Final path
// //   const segments = pathname.split("/").filter(Boolean);
// //   const lastSegment = segments.at(-1);
// //   const isToken = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/.test(lastSegment || "");
// //   useEffect(() => {
// //     debugger;
// //      if (hasRun.current) return;
// //         hasRun.current = true;
// //     console.log('Session is',session);
// //     if(session && isToken)
// //     {
// //       router.push(cleanRedirectPath);
// //       return;
// //     }

// //     const loginName = pathname.split("/").filter(Boolean).at(-1); // gets last segment
// //     // const storedLoginName = localStorage.getItem("loginName");
// //     const restUrl=pathname.split("/").slice(0,-1).join('/') || ('//');
// //     // console.log(restUrl);
// //     if (!loginName || status === "authenticated") return;

// //     const autoLogin = async () => {
// //           try {
// //           //    console.log(loginName);
// //               debugger;
// //                 if(!session)
// //     {
// //             const res = await axios.post('https://localhost:7125/security/createcommonumstoken', {
// //               userName: loginName,
// //               menuName: "test"
// //             }, {
// //               headers: {
// //                 'Content-Type': 'application/json'
// //               }
// //             });
// //                 const result = await signIn("credentials", {
// //                       redirect: false,
// //                       urlParam: res.data,
// //                     });
// //                     // console.log("result",result);
// //                     if (!result || result.error) {

// //                       router.push('/studentdashboard');
// //                     }else{
// //                       router.push(restUrl);
// //                     }
// //                   }
// //           } catch (error) {
// //             console.error('Error:', error);
// //           }
// //     };     
// //           autoLogin();

// //     }, [pathname]);

// //   return null;  
// // }

// "use client";
// import urls from "@/app/url";
// import axios from "axios";
// import { signIn, useSession } from "next-auth/react";
// import { usePathname, useRouter, useSearchParams } from "next/navigation";
// import { useEffect, useRef } from "react";
// import https from "https";
// //import { getIpToken } from "@/app/api/services/auth/getIpToken";
// export default function AutoLoginss() {
//   const pathname = usePathname();
//   const router = useRouter();
//   const hasRun = useRef(false);
//   const { data: session, status } = useSession();
//   debugger;
//   // const pathSegments = pathname.split("/").filter(Boolean);
//   // const cleanRedirectPath = "/" + pathSegments.slice(0, -1).join("/");
//   // const lastSegment = pathSegments.at(-1);
   
//   const searchParams = useSearchParams();

//   const cleanRedirectPath = pathname;   // ✔ full path (without query)
//   const lastSegment = searchParams.get("token"); // ✔ get token

//   //const isToken = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/.test(lastSegment || "");
//   const isToken = /^[A-Fa-f0-9]{64,}$/.test(lastSegment || "");

//   useEffect(() => {
//     if (hasRun.current) return;
//     hasRun.current = true;

//     if (session && isToken) {
//       router.push(cleanRedirectPath);
//       return;
//     }

//     if (!lastSegment || status === "authenticated") return;

//     const autoLogin = async () => {
//    //   debugger;
//       try {
       
 

//         // const httpsAgent = new https.Agent({
//         //   rejectUnauthorized: false,
//         // });
//         const res = await axios.post(
//           `${urls.baseurl}/security/createTokengetip`,
//           { },
//           // {
//           //   httpsAgent
//           // }
//         );

//         // const data = await getIpToken(); 
//        //  console.log('ip address from server action is',JSON.stringify(data));

// const ipadd = res.data;

//         const currentUrl = window.location.href;
//         // Instead of calling API here, just call signIn with params
//         const result = await signIn("credentials", {
//           redirect: false,
//           username: lastSegment, // pass last segment as login name          
//           password: 'test',       // pass route to decide API inside NextAuth
//           url: currentUrl  ,           //12-11-2025,
//           ipadd:ipadd

//         });
//         //  console.log('Response is',result);
//         if (!result || result.error) {
//           router.push("/studentdashboard");
//         } else {
//           router.push(cleanRedirectPath);
//         }
//       } catch (error) {
//         console.error("AutoLogin Error:", error);
//       }
//     };

//     autoLogin();
//     //}, [pathname, session, status, router, cleanRedirectPath, lastSegment, isToken]);
//   }, [pathname]);

//   return null;
// }
