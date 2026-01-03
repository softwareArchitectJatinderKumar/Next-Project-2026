// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import Box from "@mui/material/Box";
// import Stack from "@mui/material/Stack";
// import Typography from "@mui/material/Typography";
// import dynamic from "next/dynamic";
// import { useTheme } from "@mui/material/styles";
// import { Card, CardContent } from "@mui/material";
// import { getOJTWorkinghours } from "@/app/actions/OJTDashboard/OJTWorkinghourAction";
// import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
// import { useSession } from "next-auth/react";

// const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

// const OJTWorkingHours = ({ onDataFetched }: any) => {
//   const theme = useTheme();
//   const primary = theme.palette.primary.main;



//   const [loading, setLoading] = useState<boolean>(true);
//     const isDataFetched = useRef(false);
//     const [error, setError] = useState<string | null>(null);
//     const { data: session } = useSession();
//     const [Workinghours, setWorkinghour] = useState<any[]>([]);
  
  
//     useEffect(() => {
//       const fetchPlacementData = async () => {
//         if (isDataFetched.current) return;
  
//         try {
//           setLoading(true);
//           const response = await getOJTWorkinghours();
//           console.log("message ", response)
  
//           if (response.status === "success") {
//             let apiData = response.ApiData;
//             let splitValue = String(session?.user?.token).split("NEXT2121ANG");
//             const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//             const parsedData = JSON.parse(decryptedData);
//             // console.log("working", parsedData)
//             setWorkinghour(parsedData);
//             onDataFetched(apiData);
//           } else {
//             setError(response.message);
//           }
//         } catch (err) {
//           setError(err instanceof Error ? err.message : "Unknown error occurred");
//         } finally {
//           setLoading(false);
//           isDataFetched.current = true;
//         }
//       };
  
//       fetchPlacementData();
//     }, [onDataFetched, session]);
  



// // const transformedData = Workinghours.map((item) => {
// //   const isAbsent =
// //     item.AttendanceType?.toString().trim().toLowerCase() === "absent";

// //   return {
// //     category: new Date(item.AttendanceDate).getDate().toString(),
// //     barColor: isAbsent ? "#BDBDBD" : theme.palette.warning.dark,
// //     displayHours: isAbsent ? 50 : item.TotalMinutes, //50% if absent
// //     tooltipText: isAbsent
// //       ? "Absent"
// //       : `Working Hours: ${item.TotalTime} <br/>Punch Out: ${item.OutTime}`,
// //     AttendanceType: item.AttendanceType,
// //     rawHours: item.TotalTime,
// //     totaltime: isAbsent ? 50 : item.TotalMinutes, //also use in series
// //   };
// // });

// const transformedData = Workinghours.map((item) => {
//   const isAbsent =
//     item.AttendanceType?.toString().trim().toLowerCase() === "absent";
//   const isZeroMinutes = item.TotalMinutes === 0;

//   return {
//     category: new Date(item.AttendanceDate).getDate().toString(),
//     barColor: isZeroMinutes
//       ? '#BDBDBD' // Override to green if TotalMinutes is 0
//       : isAbsent
//         ? "#BDBDBD"
//         : theme.palette.warning.dark,
//     displayHours: isAbsent || isZeroMinutes ? 50 : item.TotalMinutes, // Use 50% if absent or 0 mins
//     tooltipText: isAbsent
//       ? "Absent"
//       : `Working Hours: ${item.TotalTime} <br/>Punch Out: ${item.OutTime}`,
//     AttendanceType: item.AttendanceType,
//     rawHours: item.TotalTime,
//     totaltime: isAbsent || isZeroMinutes ? 50 : item.TotalMinutes, // Use 50 in chart data as well
//     barHeight: isZeroMinutes ? 50 : 20, // Add barHeight for dynamic styling if needed
//   };
// });



 

//   const seriescolumnchart = [
//   {
//     name: "",
//     data: transformedData.map((item) => Number(item.totaltime)),
//   },
// ];

//   const optionscolumnchart: any = {
//     chart: {
//       type: "bar",
//       fontFamily: "'Plus Jakarta Sans', sans-serif;",
//       foreColor: "#adb0bb",
//       toolbar: { show: false },
//       height: 150,
//     },
//     colors: transformedData.map((item) => item.barColor),
//     plotOptions: {
//       bar: {
//         horizontal: false,
//         columnWidth: "26%",
//         borderRadius: 3,
//         distributed: true,
//       },
//     },
//     stroke: { show: false },
//     dataLabels: {
//       formatter: () => "",
//     },
//     legend: { show: false },
//     grid: { show: false },
//     xaxis: {
//       categories: transformedData.map((item) => item.category),
//       axisBorder: { show: false },
//       axisTicks: { show: false },
//     },
//     yaxis: {
//       max: 100,
//       labels: { show: false },
//     },
//    tooltip: {
//   theme: theme.palette.mode === "dark" ? "dark" : "light",
//   fillSeriesColor: false,
//   y: {
//     formatter: (_: number, opts: any) => {
//       return transformedData[opts.dataPointIndex].tooltipText;
//     },
//   },
//   fixed: {
//     enabled: true,
//     position: "top", // place tooltip above the bar
//     offsetY: -20,    // optional, adjust vertical position
//   },
//   style: {
//     fontSize: '12px',
//   },
// },

//   };

//   return (
//     <Card sx={{ height: "295px", p: 2 }}>
//       <Typography variant="h5">Working Hours</Typography>
//       <Typography variant="subtitle1">Last 7 Days</Typography>
//       <CardContent>
//         <Box mt={-3} height="165px" gap={2}>
//           <Chart
//             options={optionscolumnchart}
//             series={seriescolumnchart}
//             type="bar"
//             height={150}
//             width="100%"
//           />
//         </Box>

//         <Stack
//           direction="row"
//           spacing={2}
//           mt={3}
//           sx={{ display: "flex", justifyContent: "center" }}
//         >
//           <Box display="flex" alignItems="center" gap={1}>
//             <Box
//               sx={{
//                 width: 12,
//                 height: 12,
//                 backgroundColor: theme.palette.warning.dark,
//                 borderRadius: "50%",
//               }}
//             />
//             <Typography variant="caption">Present</Typography>
//           </Box>
//           <Box display="flex" alignItems="center" gap={1}>
//             <Box
//               sx={{
//                 width: 12,
//                 height: 12,
//                 backgroundColor: "#BDBDBD",
//                 borderRadius: "50%",
//               }}
//             />
//             <Typography variant="caption">Absent</Typography>
//           </Box>
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// };

// export default OJTWorkingHours;



//  without show card when no data is coming 





"use client";
import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import dynamic from "next/dynamic";
import { useTheme } from "@mui/material/styles";
import { Card, CardContent, CardHeader, Skeleton } from "@mui/material";
import { getOJTWorkinghours } from "@/app/actions/OJTDashboard/OJTWorkinghourAction";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const OJTWorkingHours = ({ onDataFetched }: any) => {
  const theme = useTheme();
  const primary = theme.palette.primary.main;



  const [loading, setLoading] = useState<boolean>(true);
    const isDataFetched = useRef(false);
    const [error, setError] = useState<string | null>(null);
    const { data: session } = useSession();
    const [Workinghours, setWorkinghour] = useState<any[]>([]);
  
  
    useEffect(() => {
      const fetchPlacementData = async () => {
        if (isDataFetched.current) return;
  
        try {
          setLoading(true);
          const response = await getOJTWorkinghours();
    
  
          if (response.status === "success") {
            let apiData = response.ApiData;
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
         
            setWorkinghour(parsedData);
            onDataFetched(apiData);
          } else {
            setError(response.message);
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : "Unknown error occurred");
        } finally {
          setLoading(false);
          isDataFetched.current = true;
        }
      };
  
      fetchPlacementData();
    }, [onDataFetched, session]);
  





const transformedData = Workinghours.map((item) => {
  const isAbsent =
    item.AttendanceType?.toString().trim().toLowerCase() === "absent";
  const isZeroMinutes = item.TotalMinutes === 0;


 

  return {
    category: new Date(item.AttendanceDate).getDate().toString(),
    barColor: isZeroMinutes
      ? '#BDBDBD' // Override to green if TotalMinutes is 0
      : isAbsent
        ? "#BDBDBD"
        : theme.palette.warning.dark,
    displayHours: isAbsent || isZeroMinutes ? 50 : item.TotalMinutes, // Use 50% if absent or 0 mins
    tooltipText: isAbsent
      ? "Absent"
      : `Working Hours: ${item.TotalTime} <br/>Punch Out: ${item.OutTime}`,
    AttendanceType: item.AttendanceType,
    rawHours: item.TotalTime,
    totaltime: isAbsent || isZeroMinutes ? 50 : item.TotalMinutes, // Use 50 in chart data as well
    barHeight: isZeroMinutes ? 50 : 20, // Add barHeight for dynamic styling if needed
  };
});



 

  const seriescolumnchart = [
  {
    name: "",
    data: transformedData.map((item) => Number(item.totaltime)),
  },
];

  const optionscolumnchart: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif;",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 150,
    },
    colors: transformedData.map((item) => item.barColor),
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "26%",
        borderRadius: 3,
        distributed: true,
      },
    },
    stroke: { show: false },
    dataLabels: {
      formatter: () => "",
    },
    legend: { show: false },
    grid: { show: false },
    xaxis: {
      categories: transformedData.map((item) => item.category),
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      max: 100,
      labels: { show: false },
    },
   tooltip: {
  theme: theme.palette.mode === "dark" ? "dark" : "light",
  fillSeriesColor: false,
  y: {
    formatter: (_: number, opts: any) => {
      return transformedData[opts.dataPointIndex].tooltipText;
    },
  },
  fixed: {
    enabled: true,
    position: "top", // place tooltip above the bar
    offsetY: -20,    // optional, adjust vertical position
  },
  style: {
    fontSize: '12px',
  },
},

  };

if (loading) {
  return (
    <Card
      sx={{
        height: "295px",
        p: 2,
        borderRadius: 1,
        boxShadow: 2,
        display: "flex",
        flexDirection: "column",
        mb: 2,
      }}
    >
      {/* Title + Subtitle */}
      <Skeleton variant="text" width="40%" height={28} sx={{ mb: 0.5 }} />
      <Skeleton variant="text" width="30%" height={20} sx={{ mb: 2 }} />

      <CardContent sx={{ p: 0 }}>
        {/* Chart Skeleton */}
        <Skeleton
          variant="rectangular"
          height={150}
          width="100%"
          sx={{ borderRadius: 1, mb: 2 }}
        />

        {/* Legend Skeleton */}
        <Stack
          direction="row"
          spacing={4}
          sx={{ display: "flex", justifyContent: "center" }}
        >
          {/* Present legend */}
          <Stack direction="row" spacing={1} alignItems="center">
            <Skeleton
              variant="circular"
              width={12}
              height={12}
              sx={{ borderRadius: "50%" }}
            />
            <Skeleton variant="text" width={50} height={16} />
          </Stack>

          {/* Absent legend */}
          <Stack direction="row" spacing={1} alignItems="center">
            <Skeleton
              variant="circular"
              width={12}
              height={12}
              sx={{ borderRadius: "50%" }}
            />
            <Skeleton variant="text" width={50} height={16} />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}


return (
  <Card sx={{ height: "295px", p: 2 }}>
    <Typography variant="h5">Working Hours</Typography>
    <Typography variant="subtitle1">Last 7 Days</Typography>
    <CardContent>
    
        <>
          {/* Chart Section */}
          <Box mt={-3} height="165px" gap={2}>
            <Chart
              options={optionscolumnchart}
              series={seriescolumnchart}
              type="bar"
              height={150}
              width="100%"
            />
          </Box>

          {/* Legend Section */}
          <Stack
            direction="row"
            spacing={2}
            mt={3}
            sx={{ display: "flex", justifyContent: "center" }}
          >
            <Box display="flex" alignItems="center" gap={1}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  backgroundColor: theme.palette.warning.dark,
                  borderRadius: "50%",
                }}
              />
              <Typography variant="caption">Present</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  backgroundColor: "#BDBDBD",
                  borderRadius: "50%",
                }}
              />
              <Typography variant="caption">Absent</Typography>
            </Box>
          </Stack>
        </>
  
    </CardContent>
  </Card>
);

};

export default OJTWorkingHours;






