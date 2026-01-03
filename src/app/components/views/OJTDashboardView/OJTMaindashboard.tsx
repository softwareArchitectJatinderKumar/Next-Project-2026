// "use client"
// import CompanyDetails from "@/app/components/views/OJTDashboardView/CompanyDetails"
// import OJTAttendanceView from "@/app/components/views/OJTDashboardView/OJTAttendanceView"
// import OverallDetail from "@/app/components/views/OJTDashboardView/OverallDetail"
// import OverallPerformance from "@/app/components/views/OJTDashboardView/OverallPerformance"
// import { Card, Grid, Tooltip, Typography } from "@mui/material"
// import Box from "@mui/material/Box"
// import OJTWorkingHours from "@/app/components/views/OJTDashboardView/OJTWorkingHours"
// import OJTLeaveRecord from "@/app/components/views/OJTDashboardView/OJTLeaveRecord"
// import Link from "next/link"
// import OJTGuidelines from "@/app/components/views/OJTDashboardView/OJTPopup/OJTGuidelines"
// import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
// import { useState } from "react"
// import Messages from "@/app/components/views/OJTDashboardView/OJTMessage"
// import { Icon } from "@iconify/react";

// const OJTMaindashboard = () => {

//   const [isModalOpenInfo, setIsModalOpenInfo] = useState(false);
//   const handleInfoClick = () => {
//     setIsModalOpenInfo(true);
//   };

//   const closeModalInfo = () => {
//     setIsModalOpenInfo(false);
//   };


//   return (

//     <Box>
   

//       <Box sx={{ mt: 1 }}>
//         <Card>

//          <Box >
//           <Box
//   sx={{
//     display: "flex",
//     alignItems: { xs: "flex-start", sm: "center" },
//     flexDirection: { xs: "column", sm: "row" },
//     gap: 1,
//   }}
// >
//   <Typography variant="h4">OJT Dashboard</Typography>
//   <Typography variant="subtitle2" color="red">
//     Please don't use this interface for Summer internships
//   </Typography>
// </Box>

         
//           <Box sx={{ display: "flex", justifyContent: "right", 
//           marginTop:{xs:-9.5,lg:-3}

//            }} gap={5}>

//             <OJTGuidelines isOpen={isModalOpenInfo} closeModal={closeModalInfo}></OJTGuidelines>
//             <Tooltip title="UMS Home">
//               <Link href="/dashboard" style={{ color: 'inherit' }}>
//               <Icon icon="lucide:dot" width="24" height="24"/>

//                 <Typography sx={{ float: "right", marginTop: 0 }}><li style={{ marginRight: -20,listStyle:"none"}}>Home</li>

//                 </Typography>
//               </Link>
//             </Tooltip>
//             <Tooltip title="Guidelines">
//               <InfoOutlinedIcon onClick={() => handleInfoClick()} sx={{ float: "right" }} />
//             </Tooltip >

//             <Messages />
//             </Box>

//           </Box>
          

          
//         {/* <Typography variant="subtitle2" color="red" sx={{ mt: '15px' }}> Please don't use this interface for Summer internships</Typography> */}
    
//         </Card>

//       </Box>
//       <br />
//       <Grid container spacing={3}>
//         {/* first row  */}
//         <Grid size={{ xs: 12, lg: 7 }}>
//           <OverallDetail isLoading={false}></OverallDetail>
//         </Grid>
//         {/* <Grid item xs={12} lg={5}> */}
//         <Grid size={{ xs: 12, lg: 5 }}>
//           <OverallPerformance></OverallPerformance>
//         </Grid>
//         {/* <Grid item xs={12} lg={4}> */}
//         <Grid size={{ xs: 12, lg: 4 }}>
//           <CompanyDetails isLoading={false}></CompanyDetails>
//         </Grid>
//         {/* <Grid item xs={12} lg={4}> */}
//         <Grid size={{ xs: 12, lg: 4 }}>
//           <OJTLeaveRecord></OJTLeaveRecord>
//         </Grid>
//         <Grid size={{ xs: 12, lg: 4 }}>
//           <OJTWorkingHours></OJTWorkingHours>
//         </Grid>
//         <Grid size={{ xs: 12, lg: 12 }}>
//           <OJTAttendanceView></OJTAttendanceView>
//         </Grid>

//       </Grid>


//     </Box>

//   )

// }
// export default OJTMaindashboard







"use client"
import CompanyDetails from "@/app/components/views/OJTDashboardView/CompanyDetails"
import OJTAttendanceView from "@/app/components/views/OJTDashboardView/OJTAttendanceView"
import OverallDetail from "@/app/components/views/OJTDashboardView/OverallDetail"
import OverallPerformance from "@/app/components/views/OJTDashboardView/OverallPerformance"
import { Card, Grid, Tooltip, Typography } from "@mui/material"
import Box from "@mui/material/Box"
import OJTWorkingHours from "@/app/components/views/OJTDashboardView/OJTWorkingHours"
import OJTLeaveRecord from "@/app/components/views/OJTDashboardView/OJTLeaveRecord"
import Link from "next/link"
import OJTGuidelines from "@/app/components/views/OJTDashboardView/OJTPopup/OJTGuidelines"
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { useState } from "react"
import Messages from "@/app/components/views/OJTDashboardView/OJTMessage"
import { Icon } from "@iconify/react";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb"
import LazySectionWrapper from "@/utils/lazyloading"


const BCrumb = [
    { to: "/dashboard", title: "Home" , icon: "ic:baseline-home"},
    { title: "OJTDashboard"},
];
const OJTMaindashboard = () => {

  const [isModalOpenInfo, setIsModalOpenInfo] = useState(false);
  const handleInfoClick = () => {
    setIsModalOpenInfo(true);
  };

  const closeModalInfo = () => {
    setIsModalOpenInfo(false);
  };


  return (

    <Box>
   <Breadcrumb title="OJTDashboard" items={BCrumb} titleIcon="ix:certificate"/>

   

      <Grid container spacing={3}>
        {/* first row  */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <OverallDetail isLoading={false}></OverallDetail>
        </Grid>
        {/* <Grid item xs={12} lg={5}> */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <OverallPerformance></OverallPerformance>
        </Grid>
        {/* <Grid item xs={12} lg={4}> */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <LazySectionWrapper>
          <CompanyDetails isLoading={false}></CompanyDetails>
          </LazySectionWrapper>
        </Grid>
        {/* <Grid item xs={12} lg={4}> */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <LazySectionWrapper>
          <OJTLeaveRecord></OJTLeaveRecord>
          </LazySectionWrapper>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
           <LazySectionWrapper>
          <OJTWorkingHours></OJTWorkingHours>
          </LazySectionWrapper>
        </Grid>
        <Grid size={{ xs: 12, lg: 12 }}>
           <LazySectionWrapper>
          <OJTAttendanceView></OJTAttendanceView>
          </LazySectionWrapper>
        </Grid>

      </Grid>


    </Box>

  )

}
export default OJTMaindashboard