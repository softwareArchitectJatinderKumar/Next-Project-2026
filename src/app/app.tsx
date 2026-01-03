"use client";
import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import RTL from "@/app/dashboard/(DashboardLayout)/layout/shared/customizer/RTL";
import { ThemeSettings } from "@/utils/theme/Theme";
import { useSelector } from 'react-redux';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import { AppState } from "@/store/store";
import { SessionProvider } from "next-auth/react"
import "@/utils/i18n";
import "@/app/api/index";
import NextTopLoader from 'nextjs-toploader';
import { disableConsoleInProduction } from "@/utils/consoleblocker";
disableConsoleInProduction();


const MyApp = ({ children,session }: { children: React.ReactNode,session:any }) => {
    const theme = ThemeSettings();
    const customizer = useSelector((state: AppState) => state.customizer);

    return (
        <>

        <SessionProvider session={session}>
        <NextTopLoader />
            <AppRouterCacheProvider options={{ enableCssLayer: true }}>
                <ThemeProvider theme={theme}>
                    <RTL direction={customizer.activeDir}>
                        <CssBaseline />
                        {children}
                    </RTL>
                </ThemeProvider>
            </AppRouterCacheProvider>
        </SessionProvider>
        </>
    );
};

export default MyApp;


// 'use client';
// import React from 'react';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import RTL from '@/app/dashboard/(DashboardLayout)/layout/shared/customizer/RTL';
// import { ThemeSettings } from '@/utils/theme/Theme';
// import { useSelector } from 'react-redux';
// import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
// import type { AppState } from '@/store/store';
// import { SessionProvider } from 'next-auth/react';
// import { Session } from 'next-auth';
// import '@/utils/i18n';
// import NextTopLoader from 'nextjs-toploader';
// import { useActivityTracker } from '@/utils/useActivityTracker';
// import { disableConsoleInProduction } from '@/utils/consoleblocker';
// import { usePathname } from "next/navigation";
// import AutoLoginss from '@/utils/logins';
// import { useSearchParams } from "next/navigation";

// interface MyAppProps {
//   children: React.ReactNode;
//   session?: Session;
// }

// disableConsoleInProduction();

// const MyApp = ({ children, session }: MyAppProps) => {
//   const theme = ThemeSettings();
//   const customizer = useSelector((state: AppState) => state.customizer);
//   debugger;
//   const pathname = usePathname();
//   const allowedtokenRoutes = ["/dashboard"];
//   // Split the path into segments
//   const searchParams = useSearchParams();

//   const cleanRedirectPath = pathname;   // ✔ full path (without query)
//   const lastSegment = searchParams.get("token"); // ✔ get token


//   // let token = "";
//   // if (pathname.includes("?token=")) {
//   //   token = pathname.split("?token=")[1];
//   //   lastSegment = token;
//   // }
//   // const searchParams = useSearchParams();
//   // const token = searchParams.get("token") || "";
//   // lastSegment = token;
//   const isToken = /^[A-Fa-f0-9]{64,}$/.test(lastSegment || "");

//   // Check if path starts with one of the allowed routes
//   const startsWithtokenAllowed = allowedtokenRoutes.some(route =>
//     pathname.startsWith(route)
//   );
//   const shouldShowAutoLogin = startsWithtokenAllowed && isToken;

//   return (
//     <SessionProvider
//       session={session}
//       refetchOnWindowFocus={true}
//     >
//       <NextTopLoader
//         color="#5D87FF"
//         height={3}
//         showSpinner={false}
//       />
//       <AppRouterCacheProvider options={{ enableCssLayer: true }}>
//         <ThemeProvider theme={theme}>
//           <RTL direction={customizer.activeDir}>
//             <CssBaseline enableColorScheme />
//             <ActivityTrackerWrapper>
//               {shouldShowAutoLogin && <AutoLoginss />}
//               {children}
//             </ActivityTrackerWrapper>
//           </RTL>
//         </ThemeProvider>
//       </AppRouterCacheProvider>
//     </SessionProvider>

//   );
// };

// //test
// // Wrapper component for proper provider nesting
// const ActivityTrackerWrapper = ({ children }: { children: React.ReactNode }) => {
//   useActivityTracker();
//   return <>{children}</>;
// };

// export default MyApp;