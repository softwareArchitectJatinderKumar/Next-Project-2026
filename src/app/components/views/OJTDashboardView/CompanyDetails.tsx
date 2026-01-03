// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   Avatar,
//   Box,
//   Button,
//   Card,
//   CardHeader,
//   Divider,
//   Grid,
//   Skeleton,
//   Stack,
//   Typography,
// } from "@mui/material";
// import { useTheme } from "@mui/material/styles";
// import { IconCircle } from "@tabler/icons-react";
// import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
// import DateRangeIcon from "@mui/icons-material/DateRange";
// import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
// import FileUploadIcon from "@mui/icons-material/FileUpload";
// import EventBusyIcon from "@mui/icons-material/EventBusy";
// import OJTAttendance from "./OJTPopup/OJTAttendance";
// import OJTCancelllation from "./OJTPopup/OJTCancellation";
// import ViewCompanyDetails from "./OJTPopup/ViewCompanyDetails";
// import UploadDocuments from "./OJTPopup/UploadOJTDocuments";
// import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
// import { useSession } from "next-auth/react";
// import { OJTCompanyDetails } from "@/app/actions/OJTDashboard/CompanyDetails";
// import { Icon } from "@iconify/react";
// import Viewmorecompany from "./OJTPopup/Viewmorecompany";

// const CompanyDetails = ({ isLoading, onDataFetched }: any) => {
//   const theme = useTheme();
//  const [isModalOpenInfo, setIsModalOpenInfo] = useState(false);
//   const [loading, setLoading] = useState<boolean>(true);
//   const isDataFetched = useRef(false);
//   const [error, setError] = useState<string | null>(null);
//   const { data: session } = useSession();
//   const [companydetail, setcompanydetail] = useState<any[]>([]);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const [isModalOpenAtt, setIsModalOpenAtt] = useState(false);
//   const [isModalOpenCan, setIsModalOpenCan] = useState(false);
//   const [isModalOpenCompanyView, setIsModalOpenCompanyView] = useState(false);
//   const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
//   const [selectedCompany, setSelectedCompany] = useState<any>(null);


  
// const handleInfoClick = () => setIsModalOpenInfo(true);
//   const closeModalInfo = () => setIsModalOpenInfo(false);

//   useEffect(() => {
//     const fetchPlacementData = async () => {
//       if (isDataFetched.current) return;

//       try {
//         setLoading(true);
//         const response = await OJTCompanyDetails(null);
//         if (response.status === "success") {
//           const apiData = response.ApiData;
//           const splitValue = String(session?.user?.token).split("NEXT2121ANG");
//           const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData);
       
       

//           setcompanydetail(parsedData);
//           onDataFetched(apiData);
//         } else {
//           setError(response.message);
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error occurred");
//       } finally {
//         setLoading(false);
//         isDataFetched.current = true;
//       }
//     };

//     fetchPlacementData();
//   }, [onDataFetched, session]);

//   const getStatusColor = (OJTStatus: string | undefined) => {
//     switch (OJTStatus?.toLowerCase?.()) {
//       case "approved":
//         return { bgcolor: "success.light", color: "success.main" };
//       case "cancelled":
//         return { bgcolor: "error.light", color: "error.main" };
//       // case "pending":
//       //   return { bgcolor: "error.light", color: "error.main" };
//       default:
//         return { bgcolor: "info.light", color: "text.primary" };
//     }
//   };

//   const handleViewCompanyClick = (company: any, currentIndex: number) => {
//     setSelectedCompany(company);
//     setIsModalOpenCompanyView(true);
//   };





//   if (loading || isLoading) {
//     return <Card sx={{
//       height: '295px',
//       p: 2, borderRadius: 1, boxShadow: 2, display: 'flex', flexDirection: 'column'
//       , mb: 2
//     }}>
//       <CardHeader
//         title={<Skeleton variant="text" width="60%" height={28} />}
//         subheader={<Skeleton variant="text" width="30%" height={20} />}
//         sx={{ pb: 0, pt: 1 }}
//         action={
//           <Box textAlign="right">
//             <Skeleton variant="rectangular" width={90} height={24} sx={{ mt: 1, borderRadius: 2 }} />
//           </Box>
//         }
//       />
//       <Stack spacing={2} mt={2}>
//         {/* First Row */}
//         <Stack direction="row" justifyContent="space-around">
//           <Stack direction="row" spacing={1} alignItems="center">
//             <Skeleton variant="circular" width={50} height={50} />

//             <Skeleton variant="text" width={80} height={20} />


//           </Stack>
//           <Stack direction="row" spacing={1} alignItems="center">
//             <Skeleton variant="circular" width={50} height={50} />
//             <Skeleton variant="text" width={80} height={20} />
//           </Stack>
//         </Stack>

//         {/* Second Row */}
//         <Stack direction="row" justifyContent="space-around">
//           <Stack direction="row" spacing={1} alignItems="center">
//             <Skeleton variant="circular" width={50} height={50} />

//             <Skeleton variant="text" width={80} height={20} />


//           </Stack>
//           <Stack direction="row" spacing={1} alignItems="center">
//             <Skeleton variant="circular" width={50} height={50} />
//             <Skeleton variant="text" width={80} height={20} />
//           </Stack>
//         </Stack>
//       </Stack>
//       <Box mt={1} sx={{ display: "flex", justifyContent: "space-between" }}>
//         <Box >
//           <Skeleton variant="text" width={140} height={50} />
//         </Box>
//         <Box >
//           <Skeleton variant="text" width={140} height={50} />
//         </Box>
//       </Box>




//     </Card>;
//   }

//   if (!companydetail.length) {
//     return (
//       <Card
//         sx={{
//           height: '295px',
//           p: 3,
//           borderRadius: 2,
//           boxShadow: 3,
//           display: 'flex',
//           flexDirection: 'column',
//           justifyContent: 'space-between',
//           bgcolor: 'background.paper',
//           mb: 2
//         }}
//       >
//         <CardHeader
//           title={
//             <Typography variant="h6" fontWeight={600}>
//               Company record
//             </Typography>
//           }
//           subheader={
//             <Typography variant="subtitle2" color="text.secondary">
//               No Data
//             </Typography>
//           }
//           sx={{ pb: 1, pt: 1 }}
//         />

//         <Divider />

//         <Box
//           sx={{
//             flexGrow: 1,
//             display: 'flex',
//             flexDirection: 'column',
//             alignItems: 'center',
//             justifyContent: 'center',
//             textAlign: 'center',
//             px: 2,
//           }}
//         >
//           <Box
//             sx={{
//               backgroundColor: 'info.light',
//               color: 'info.dark',
//               borderRadius: '50%',
//               width: 70,
//               height: 70,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               mb: 2,
//             }}
//           >
//             <Icon icon="mdi:company" width="40" height="40" />
//           </Box>

//           <Typography variant="h6" color="text.secondary">
//             Currently No  OJT Available
//           </Typography>
//           <Typography variant="caption" color="text.disabled">
//             Please check back later.
//           </Typography>
//         </Box>
//       </Card>
//     );
//   }


//   return (
//     <Grid container spacing={3}>
//       <Card sx={{  height: { xs: "auto", md: "295px" }, width: "100%" }}>
//         {companydetail.length > 1 && (
//           <Box
//             display="flex"
//             alignItems="center"
//             justifyContent="flex-end"
//             sx={{ mt: "-20px", pr: 2 }}
//           >
//             {companydetail.map((_, idx) => (

//               <IconCircle
//                 key={idx}
//                 size={10}
//                 onClick={() => setCurrentIndex(idx)}
//                 style={{
//                   marginRight: 4,
//                   cursor: "pointer",
//                   color: "#9e9e9e",
//                   fill: currentIndex === idx ? "#9e9e9e" : "none",
//                 }}
//               />
//             ))}
//           </Box>
//         )}

//         <CardHeader
//           title={  <Box display="flex" alignItems="center" >
//       <Typography variant="h6" noWrap>
//         {companydetail[currentIndex].CompanyName || "N/A"}
//       </Typography>
//       {/* <Button
//         variant="text"
//         size="small"
//         sx={{ ml: 1 }}
//         // onClick={() => console.log("View More clicked")}
//       >
//         View More
//       </Button> */}
//           <Box>
//                 <Typography variant="subtitle2" color="textSecondary" >
//                   <span
//                     style={{
//                       cursor: "pointer",
//                       display: "inline-block",
//                       whiteSpace: "pre-line",
//                       textAlign: "center",
//                     }}
//                     onClick={handleInfoClick}
//                   >
//                     View more
//                   </span>
//                   <Viewmorecompany
//                    isOpen={isModalOpenInfo} closeModal={closeModalInfo} 
//                  companies={companydetail}

//                   />
//                 </Typography>
//               </Box>
//     </Box>}

//           subheader={companydetail[currentIndex].OfferType}
//           action={
//             <Box textAlign="right">
//               <Box
//                 bgcolor={getStatusColor(companydetail[currentIndex].OJTStatus).bgcolor}
//                 color={getStatusColor(companydetail[currentIndex].OJTStatus).color}
//                 fontSize="12px"
//                 p="0px 4px"
//                 border="1px solid"
//                 borderRadius={2}
//               >
//                 {companydetail[currentIndex].OJTStatus}
//               </Box>
//             </Box>
//           }
//         />

//         <Box sx={{ pl: "10px" ,justifyContent:"center",alignItems:"center",animation: `recentPlacedSlide 10s infinite linear`}}>

//           <Box>
//             <Stack direction="row" spacing={2} mt={0}>
//               <Avatar sx={{ bgcolor: "warning.light", color: "warning.main", width: 36, height: 36 }}>
//                 <CalendarMonthIcon />
//               </Avatar>
//               <Box >
//                 {/* <Typography variant="subtitle2">{companydetail[currentIndex].OJTStartDate?.split('T')[0]}</Typography> */}
//                          <Typography variant="subtitle2"> {new Date(companydetail[currentIndex].OJTStartDate)
//         .toLocaleDateString("en-GB", { day: "numeric", month: "short" ,year: "numeric",})}</Typography>

//                 <Typography variant="subtitle2" color="textSecondary">
//                   DOJ
//                 </Typography>
//               </Box>
//               <Box sx={{paddingLeft: {xs:"1px",s:"24px"}}}>
//               <Avatar sx={{ bgcolor: "warning.light", color: "warning.main", width: 36, height: 36 ,  }}>
//                 <DateRangeIcon />
//               </Avatar>
//               </Box>
//               <Box  >
//                 {/* <Typography variant="subtitle2"> {companydetail[currentIndex].OJTEndDate?.split('T')[0]}</Typography> */}

//                   <Typography variant="subtitle2"> {new Date(companydetail[currentIndex].OJTEndDate)
//         .toLocaleDateString("en-GB", { day: "numeric", month: "short",year: "numeric", })}</Typography>


//                 <Typography variant="subtitle2" color="textSecondary">
//                   End Date
//                 </Typography>
//               </Box>
           
//             </Stack>



//             <Stack direction="row" spacing={2} mt={1.5}>
//               <Avatar sx={{ bgcolor: "warning.light", color: "warning.main", width: 36, height: 36 }}>
//                 <RemoveRedEyeIcon />
//               </Avatar>
//               <Box>
//                 <Typography variant="subtitle2" color="textSecondary" >
//                   <span

//                     onClick={() => handleViewCompanyClick(companydetail, currentIndex)}


//                     style={{
//                       cursor: "pointer",
//                       display: "inline-block",
//                       whiteSpace: "pre-line",
//                       textAlign: "center",
//                     }}
//                   >
//                     View{"\n"}Details
//                   </span>
//                   <ViewCompanyDetails
//                     isOpen={isModalOpenCompanyView}
//                     closeModal={() => {
//                       setIsModalOpenCompanyView(false);
//                       setSelectedCompany(null);
//                     }}
//                     request={companydetail[currentIndex].RequestId}
//                     regNo={companydetail[currentIndex].RegNo}
                

//                   />
//                 </Typography>
//               </Box>

//               <Box>
//                 {(companydetail[currentIndex].OJTStatus?.toLowerCase?.() || "") !== "cancelled" ? (
//                   <Box sx={{ display: "flex", alignItems: "center", ml: 2, gap: 1.5, paddingLeft: {xs:"11px",s:"24px",}}}>
//                     <Avatar
//                       sx={{
//                         bgcolor: "warning.light",
//                         color: "warning.main",
//                         width: 36,
//                         height: 36,

//                       }}

//                     >
//                       <FileUploadIcon />
//                     </Avatar>
//                     <Box>
//                       <Typography variant="subtitle2" color="textSecondary" >
//                         <span
//                           onClick={() => setIsUploadModalOpen(true)}
//                           style={{
//                             cursor: "pointer",
//                             display: "inline-block",
//                             whiteSpace: "pre-line",
//                             textAlign: "center",

//                           }}
//                         >
//                           Upload{"\n"}Documents
//                         </span>
//                         <UploadDocuments
//                           isOpen={isUploadModalOpen}
//                           closeModal={() => setIsUploadModalOpen(false)}
//                           request={companydetail[currentIndex].RequestId} />
//                       </Typography>
//                     </Box>
//                   </Box>
//                 ) : (
//                   <Box sx={{ display: "flex", alignItems: "center", ml: 2, gap: 1.5, paddingLeft: {xs:"11px",s:"24px",} }} >
//                     <Avatar
//                       sx={{
//                         bgcolor: "warning.light",
//                         color: "warning.main",
//                         width: 36,
//                         height: 36,
//                       }}
//                     >
//                       <EventBusyIcon />
//                     </Avatar>
//                     <Box>
//                       {/* <Typography variant="subtitle2">{companydetail[currentIndex].CancelledOn.split('T')[0]}</Typography> */}
                      
//                   <Typography variant="subtitle2"> {new Date(companydetail[currentIndex].CancelledOn)
//         .toLocaleDateString("en-GB", { day: "numeric", month: "short",year: "numeric", })}</Typography>
//                       <Typography variant="subtitle2" color="textSecondary">
//                         Cancelled On
//                       </Typography>
//                     </Box>
//                   </Box>
//                 )}
//               </Box>
//             </Stack>

//           </Box>
//           {companydetail[currentIndex].EligibleforOJTAtt === 1 &&
//             (companydetail[currentIndex].OJTStatus?.toLowerCase?.() || "") !== "cancelled" && (
//               <Stack direction="row" spacing={1} mt={3}>
//                 <Button onClick={() => setIsModalOpenAtt(true)}>Mark Attendance</Button>
//                 <OJTAttendance
//                   isOpen={isModalOpenAtt}
//                   closeModal={() => setIsModalOpenAtt(false)}                  
//                   id={companydetail[currentIndex].RequestId}
//                 />

//                 <Typography variant="subtitle1" color="textPrimary" ml="auto">
//                   <Button onClick={() => setIsModalOpenCan(true)}>Cancel OJT</Button>
//                   <OJTCancelllation
//                     isOpen={isModalOpenCan}
//                     closeModalCan={() => setIsModalOpenCan(false)}
                 
//                     id={companydetail[currentIndex].RequestId}
//                   />
//                 </Typography>
//               </Stack>
//             )}



//         </Box>
        
//       </Card>
//     </Grid>
//   );




// };

// export default CompanyDetails;




"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardHeader,
  Tooltip,
  Divider,
  Grid,
  Skeleton,
  Stack,
  Typography,
  IconButton,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { IconCircle } from "@tabler/icons-react";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DateRangeIcon from "@mui/icons-material/DateRange";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import OJTAttendance from "./OJTPopup/OJTAttendance";
import OJTCancelllation from "./OJTPopup/OJTCancellation";
import ViewCompanyDetails from "./OJTPopup/ViewCompanyDetails";
import UploadDocuments from "./OJTPopup/UploadOJTDocuments";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import { OJTCompanyDetails } from "@/app/actions/OJTDashboard/CompanyDetails";
import { Icon } from "@iconify/react";
import Viewmorecompany from "./OJTPopup/Viewmorecompany";
// import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowLeftIcon from '@mui/icons-material/ArrowLeft';
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos"
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import dynamic from "next/dynamic";

const CompanyDetails = ({ isLoading, onDataFetched }: any) => {
  const theme = useTheme();
 const [isModalOpenInfo, setIsModalOpenInfo] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);
  const isDataFetched = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();
  const [companydetail, setcompanydetail] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [isModalOpenAtt, setIsModalOpenAtt] = useState(false);
  const [isModalOpenCan, setIsModalOpenCan] = useState(false);
  const [isModalOpenCompanyView, setIsModalOpenCompanyView] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<any>(null);





  
const handleInfoClick = () => setIsModalOpenInfo(true);
  const closeModalInfo = () => setIsModalOpenInfo(false);

  useEffect(() => {
    const fetchPlacementData = async () => {
      if (isDataFetched.current) return;

      try {
        setLoading(true);
        const response = await OJTCompanyDetails(null);
        if (response.status === "success") {
          const apiData = response.ApiData;
          const splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
 

          setcompanydetail(parsedData);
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
  

  const getStatusColor = (OJTStatus: string | undefined) => {
    switch (OJTStatus?.toLowerCase?.()) {
      case "approved":
        return { bgcolor: "success.light", color: "success.main" };
      case "cancelled":
        return { bgcolor: "error.light", color: "error.main" };
      // case "pending":
      //   return { bgcolor: "error.light", color: "error.main" };
      default:
        return { bgcolor: "info.light", color: "text.primary" };
    }
  };

  const handleViewCompanyClick = (company: any, currentIndex: number) => {
    setSelectedCompany(company);
    setIsModalOpenCompanyView(true);
  };

const allowedStatuses = ["approved", "cancelled","Pending"];
const filteredCompanies = companydetail.filter(
  (company) =>
    allowedStatuses.includes(company.OJTStatus?.toLowerCase?.() || "")
);




  if (loading || isLoading) {
    return <Card sx={{
      height: '295px',
      p: 2, borderRadius: 1, boxShadow: 2, display: 'flex', flexDirection: 'column'
      , mb: 2
    }}>
      <CardHeader
        title={<Skeleton variant="text" width="60%" height={28} />}
        subheader={<Skeleton variant="text" width="30%" height={20} />}
        sx={{ pb: 0, pt: 1 }}
        action={
          <Box textAlign="right">
            <Skeleton variant="rectangular" width={90} height={24} sx={{ mt: 1, borderRadius: 2 }} />
          </Box>
        }
      />
      <Stack spacing={2} mt={2}>
        {/* First Row */}
        <Stack direction="row" justifyContent="space-around">
          <Stack direction="row" spacing={1} alignItems="center">
            <Skeleton variant="circular" width={50} height={50} />

            <Skeleton variant="text" width={80} height={20} />


          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Skeleton variant="circular" width={50} height={50} />
            <Skeleton variant="text" width={80} height={20} />
          </Stack>
        </Stack>

        {/* Second Row */}
        <Stack direction="row" justifyContent="space-around">
          <Stack direction="row" spacing={1} alignItems="center">
            <Skeleton variant="circular" width={50} height={50} />

            <Skeleton variant="text" width={80} height={20} />


          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Skeleton variant="circular" width={50} height={50} />
            <Skeleton variant="text" width={80} height={20} />
          </Stack>
        </Stack>
      </Stack>
      <Box mt={1} sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box >
          <Skeleton variant="text" width={140} height={50} />
        </Box>
        <Box >
          <Skeleton variant="text" width={140} height={50} />
        </Box>
      </Box>




    </Card>;
  }

  if (!companydetail.length) {
    return (
      <Card
        sx={{
          height: '295px',
          p: 3,
          borderRadius: 2,
          boxShadow: 3,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          bgcolor: 'background.paper',
          mb: 2
        }}
      >
        <CardHeader
          title={
            <Typography variant="h6" fontWeight={600}>
              Company record
            </Typography>
          }
          subheader={
            <Typography variant="subtitle2" color="text.secondary">
              No Data
            </Typography>
          }
          sx={{ pb: 1, pt: 1 }}
        />

        <Divider />

        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            px: 2,
          }}
        >
          <Box
            sx={{
              backgroundColor: 'info.light',
              color: 'info.dark',
              borderRadius: '50%',
              width: 70,
              height: 70,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2,
            }}
          >
            <Icon icon="mdi:company" width="40" height="40" />
          </Box>

          <Typography variant="h6" color="text.secondary">
            Currently No  OJT Available
          </Typography>
          <Typography variant="caption" color="text.disabled">
            Please check back later.
          </Typography>
        </Box>
      </Card>
    );
  }


  return (
    <Grid container spacing={3}>
      <Card sx={{  height: { xs: "auto", md: "295px" }, width: "100%" }}>
      

        {filteredCompanies.length > 1 && (
  <Box
    display="flex"
    alignItems="center"
    justifyContent="flex-end"
    sx={{ mt: "-20px", pr: 2, gap: 1 }}
  >
    {/* Previous Button */}
    <IconButton
      size="small"
      onClick={() =>
        setCurrentIndex((prev) =>
          prev === 0 ? filteredCompanies.length - 1 : prev - 1
        )
      }
    >
      <ArrowLeftIcon sx={{ height: "35px" }}  />
    </IconButton>

    {/* Next Button */}
    <IconButton
      size="small"
      onClick={() =>
        setCurrentIndex((prev) =>
          prev === filteredCompanies.length - 1 ? 0 : prev + 1
        )
      }
    >
      <ArrowRightIcon sx={{ height: "35px" }} />
    </IconButton>
  </Box>
)}

       
              <CardHeader
  title={
    <Box display="flex" alignItems="center" mt={-4}>
    
      <Typography
  variant="h6"
  sx={{
    wordBreak: "break-word", 
    whiteSpace: "normal",   
  }}
>
  {filteredCompanies[currentIndex].CompanyName || "N/A"} <br/><Typography sx={{fontWeight: 'light',fontSize:"12px"}}> Req.Id: ( {filteredCompanies[currentIndex].RequestId})</Typography>
</Typography>

     
      <Viewmorecompany
        isOpen={isModalOpenInfo}
        closeModal={closeModalInfo}
        companies={companydetail}
      />
    </Box>
  }
  subheader={
    <Box display="flex" alignItems="center"  width="100%">
      <Typography variant="body2" color="text.secondary">
        {filteredCompanies[currentIndex].OfferType}
      </Typography>
      

    <Button
  onClick={handleInfoClick}
  size="small"
  sx={{
    ml: 1,
    textTransform: "none",
    fontWeight: "light",
    fontSize: "0.75rem",
    padding: "2px 6px" 
  }}
>
  View more
</Button>

    </Box>
  }
  action={
    <Box textAlign="right">
      <Box
        color={getStatusColor(filteredCompanies[currentIndex].OJTStatus).color}
        fontSize="14px"
        p="0px 4px"
        sx={{ fontWeight: "bold" }}
      >
        {filteredCompanies[currentIndex].OJTStatus}
      </Box>
    </Box>
  }
/>

        <Box sx={{ pl: "10px" ,justifyContent:"center",alignItems:"center",animation: `recentPlacedSlide 10s infinite linear`}}>

          <Box>
            <Stack direction="row" spacing={2} mt={0}>
              <Avatar sx={{ bgcolor: "warning.light", color: "warning.main", width: 36, height: 36 }}>
                <CalendarMonthIcon />
              </Avatar>
              <Box >
                {/* <Typography variant="subtitle2">{companydetail[currentIndex].OJTStartDate?.split('T')[0]}</Typography> */}
                         <Typography variant="subtitle2"> {new Date(filteredCompanies[currentIndex].OJTStartDate)
        .toLocaleDateString("en-GB", { day: "numeric", month: "short" ,year: "numeric",})}</Typography>

                <Typography variant="subtitle2" color="textSecondary">
                  DOJ
                </Typography>
              </Box>
              <Box sx={{paddingLeft: {xs:"1px",s:"24px"}}}>
              <Avatar sx={{ bgcolor: "warning.light", color: "warning.main", width: 36, height: 36 ,  }}>
                <DateRangeIcon />
              </Avatar>
              </Box>
              <Box  >
                {/* <Typography variant="subtitle2"> {companydetail[currentIndex].OJTEndDate?.split('T')[0]}</Typography> */}

                  <Typography variant="subtitle2"> {new Date(filteredCompanies[currentIndex].OJTEndDate)
        .toLocaleDateString("en-GB", { day: "numeric", month: "short",year: "numeric", })}</Typography>


                <Typography variant="subtitle2" color="textSecondary">
                  End Date
                </Typography>
              </Box>
           
            </Stack>



            <Stack direction="row" spacing={2} mt={1.5}>
              <Avatar sx={{ bgcolor: "warning.light", color: "warning.main", width: 36, height: 36 }}>
                <RemoveRedEyeIcon />
              </Avatar>
              <Box>
                <Typography variant="subtitle2" color="textSecondary" >
                  <span

                    onClick={() => handleViewCompanyClick(filteredCompanies, currentIndex)}


                    style={{
                      cursor: "pointer",
                      display: "inline-block",
                      whiteSpace: "pre-line",
                      textAlign: "center",
                    }}
                  >
                    View{"\n"}Details
                  </span>
                  <ViewCompanyDetails
                    isOpen={isModalOpenCompanyView}
                    closeModal={() => {
                      setIsModalOpenCompanyView(false);
                      setSelectedCompany(null);
                    }}
                    request={filteredCompanies[currentIndex].RequestId}
                    regNo={filteredCompanies[currentIndex].RegNo}
                

                  />
                </Typography>
              </Box>
<Box>
  {(filteredCompanies[currentIndex].OJTStatus?.toLowerCase?.() || "") !== "cancelled" ? (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        ml: 2,
        gap: 1.5,
        paddingLeft: { xs: "11px", s: "24px" },
      }}
    >
      <Avatar
        sx={{
          bgcolor: "warning.light",
          color: "warning.main",
          width: 36,
          height: 36,
        }}
      >
        <FileUploadIcon />
      </Avatar>
      <Box>
        <Typography variant="subtitle2" color="textSecondary">
          <span
            onClick={() => setIsUploadModalOpen(true)}
            style={{
              cursor: "pointer",
              display: "inline-block",
              whiteSpace: "pre-line",
              textAlign: "center",
            }}
          >
            Upload{"\n"}Documents
          </span>
        </Typography>
      </Box>
    </Box>
  ) : (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        ml: 2,
        gap: 1.5,
        paddingLeft: { xs: "11px", s: "24px" },
      }}
    >
      <Avatar
        sx={{
          bgcolor: "warning.light",
          color: "warning.main",
          width: 36,
          height: 36,
        }}
      >
        <EventBusyIcon />
      </Avatar>
      <Box>
        <Typography variant="subtitle2">
          {new Date(filteredCompanies[currentIndex].CancelledOn).toLocaleDateString(
            "en-GB",
            { day: "numeric", month: "short", year: "numeric" }
          )}
        </Typography>
        <Typography variant="subtitle2" color="textSecondary">
          Cancelled On
        </Typography>
      </Box>
    </Box>
  )}
</Box>


{isUploadModalOpen && (
  <UploadDocuments
    isOpen={isUploadModalOpen}
    closeModal={() => setIsUploadModalOpen(false)}
    request={filteredCompanies[currentIndex].RequestId}
  />
)}

            </Stack>

          </Box>
          {filteredCompanies[currentIndex].EligibleforOJTAtt === 1 &&
            (filteredCompanies[currentIndex].OJTStatus?.toLowerCase?.() || "") !== "cancelled" && (
              <Stack direction="row" spacing={3} mt={3}>
                <Button onClick={() => setIsModalOpenAtt(true)}>Mark Attendance</Button>
                    {isModalOpenAtt && (
                <OJTAttendance
                  isOpen={isModalOpenAtt}
                  closeModal={() => setIsModalOpenAtt(false)}                  
                  id={filteredCompanies[currentIndex].RequestId}
                />
                    )}

                <Typography variant="subtitle1" color="textPrimary" ml="auto">
                  <Button onClick={() => setIsModalOpenCan(true)}>Cancel OJT</Button>
                    {isModalOpenCan && (
                  <OJTCancelllation
                    isOpen={isModalOpenCan}
                    closeModalCan={() => setIsModalOpenCan(false)}
                 
                    id={filteredCompanies[currentIndex].RequestId}
                  />
                    )}
                </Typography>
              </Stack>
            )}



        </Box>
        
      </Card>
    </Grid>
  );




};

export default CompanyDetails;




 

// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   Avatar,
//   Box,
//   Button,
//   Card,
//   CardHeader,
//   Divider,
//   Grid,
//   Skeleton,
//   Stack,
//   Typography,
// } from "@mui/material";
// import { useTheme } from "@mui/material/styles";
// import { IconCircle } from "@tabler/icons-react";
// import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
// import DateRangeIcon from "@mui/icons-material/DateRange";
// import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
// import FileUploadIcon from "@mui/icons-material/FileUpload";
// import EventBusyIcon from "@mui/icons-material/EventBusy";
// import OJTAttendance from "./OJTPopup/OJTAttendance";
// import OJTCancelllation from "./OJTPopup/OJTCancellation";
// import ViewCompanyDetails from "./OJTPopup/ViewCompanyDetails";
// import UploadDocuments from "./OJTPopup/UploadOJTDocuments";
// import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
// import { useSession } from "next-auth/react";
// import { OJTCompanyDetails } from "@/app/actions/OJTDashboard/CompanyDetails";
// import { Icon } from "@iconify/react";

// const CompanyDetails = ({ isLoading, onDataFetched }: any) => {
//   const theme = useTheme();
//   const [loading, setLoading] = useState<boolean>(true);
//   const isDataFetched = useRef(false);
//   const [error, setError] = useState<string | null>(null);
//   const { data: session } = useSession();
//   const [isHovered, setIsHovered] = useState(false);
//   const [companydetail, setcompanydetail] = useState<any[]>([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isModalOpenAtt, setIsModalOpenAtt] = useState(false);
//   const [isModalOpenCan, setIsModalOpenCan] = useState(false);
//   const [isModalOpenCompanyView, setIsModalOpenCompanyView] = useState(false);
//   const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
//   const [selectedCompany, setSelectedCompany] = useState<any>(null);
//   const intervalRef = useRef<NodeJS.Timeout | null>(null);

//   // Fetch data
//   useEffect(() => {
//     const fetchPlacementData = async () => {
//       if (isDataFetched.current) return;
//       try {
//         setLoading(true);
//         const response = await OJTCompanyDetails(null);
//         if (response.status === "success") {
//           const apiData = response.ApiData;
//           const splitValue = String(session?.user?.token).split("NEXT2121ANG");
//           const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData);
//           setcompanydetail(parsedData);
//           onDataFetched(apiData);
//         } else {
//           setError(response.message);
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error occurred");
//       } finally {
//         setLoading(false);
//         isDataFetched.current = true;
//       }
//     };

//     fetchPlacementData();
//   }, [onDataFetched, session]);

//   const getStatusColor = (OJTStatus: string | undefined) => {
//     switch (OJTStatus?.toLowerCase?.()) {
//       case "approved":
//         return { bgcolor: "success.light", color: "success.main" };
//       case "cancelled":
//       case "pending":
//         return { bgcolor: "error.light", color: "error.main" };
//       default:
//         return { bgcolor: "info.light", color: "text.primary" };
//     }
//   };

//   const handleViewCompanyClick = (company: any) => {
//     setSelectedCompany(company);
//     setIsModalOpenCompanyView(true);
//   };

//   // Auto Slide
//   useEffect(() => {
//     if (companydetail.length > 1 && !isHovered) {
//       intervalRef.current = setInterval(() => {
//         setCurrentIndex((prev) => (prev + 1) % companydetail.length);
//       }, 5000);
//     }
//     return () => intervalRef.current && clearInterval(intervalRef.current);
//   }, [companydetail.length, isHovered]);

//   const goToSlide = (index: number) => {
//     setCurrentIndex(index);
//     if (intervalRef.current) clearInterval(intervalRef.current);
//     if (companydetail.length > 1 && !isHovered) {
//       intervalRef.current = setInterval(() => {
//         setCurrentIndex((prev) => (prev + 1) % companydetail.length);
//       }, 5000);
//     }
//   };

//   // Loader
//   if (loading || isLoading) {
//     return <div>Loading...</div>; // Keep your skeleton here
//   }

//   // No Data
//   if (!companydetail.length) {
//     return <div>No Data Available</div>; // Keep your empty card here
//   }

//   return (
//     <Grid container spacing={3}>
//       <Card
//         sx={{
//           height: { xs: "auto", md: "295px" },
//           width: "100%",
//           overflow: "hidden",
//           position: "relative",
//         }}
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//       >
//         {/* Dots Navigation */}
//         {companydetail.length > 1 && (
//           <Box
//             display="flex"
//             alignItems="center"
//             justifyContent="flex-end"
//             sx={{ mt: "-20px", pr: 2, position: "absolute", right: 0, zIndex: 2 }}
//           >
//             {companydetail.map((_, idx) => (
//               <IconCircle
//                 key={idx}
//                 size={10}
//                 onClick={() => goToSlide(idx)}
//                 style={{
//                   marginRight: 4,
//                   cursor: "pointer",
//                   color: currentIndex === idx ? "#616161" : "#bdbdbd",
//                 }}
//               />
//             ))}
//           </Box>
//         )}

//         {/* Slides Container */}
//         <Box
//           sx={{
//             display: "flex",
//             transition: "transform 0.6s ease-in-out",
//             transform: `translateX(-${currentIndex * 100}%)`,
//             width: `${companydetail.length * 100}%`,
//           }}
//         >
//           {companydetail.map((company, idx) => (
//             <Box key={idx} sx={{ width: "100%", flexShrink: 0, p: 2 }}>
//               <CardHeader
//                 title={company.CompanyName || "N/A"}
//                 subheader={company.OfferType}
//                 action={
//                   <Box
//                     bgcolor={getStatusColor(company.OJTStatus).bgcolor}
//                     color={getStatusColor(company.OJTStatus).color}
//                     fontSize="12px"
//                     p="0px 4px"
//                     border="1px solid"
//                     borderRadius={2}
//                   >
//                     {company.OJTStatus}
//                   </Box>
//                 }
//               />

//               {/* DOJ & End Date */}
//               <Stack direction="row" spacing={2} mb={2}>
//                 <Avatar sx={{ bgcolor: "warning.light", color: "warning.main", width: 36, height: 36 }}>
//                   <CalendarMonthIcon />
//                 </Avatar>
//                 <Box>
//                   <Typography variant="subtitle2">
//                     {new Date(company.OJTStartDate).toLocaleDateString("en-GB", {
//                       day: "numeric",
//                       month: "short",
//                       year: "numeric",
//                     })}
//                   </Typography>
//                   <Typography variant="subtitle2" color="textSecondary">
//                     DOJ
//                   </Typography>
//                 </Box>

//                 <Avatar sx={{ bgcolor: "warning.light", color: "warning.main", width: 36, height: 36 }}>
//                   <DateRangeIcon />
//                 </Avatar>
//                 <Box>
//                   <Typography variant="subtitle2">
//                     {new Date(company.OJTEndDate).toLocaleDateString("en-GB", {
//                       day: "numeric",
//                       month: "short",
//                       year: "numeric",
//                     })}
//                   </Typography>
//                   <Typography variant="subtitle2" color="textSecondary">
//                     End Date
//                   </Typography>
//                 </Box>
//               </Stack>

//               {/* View Details + Upload/Cancel */}
//               <Stack direction="row" spacing={2} mb={2}>
//                 <Avatar sx={{ bgcolor: "warning.light", color: "warning.main", width: 36, height: 36 }}>
//                   <RemoveRedEyeIcon />
//                 </Avatar>
//                 <Typography
//                   variant="subtitle2"
//                   color="textSecondary"
//                   onClick={() => handleViewCompanyClick(company)}
//                   sx={{ cursor: "pointer" }}
//                 >
//                   View Details
//                 </Typography>
//                 <ViewCompanyDetails
//                   isOpen={isModalOpenCompanyView}
//                   closeModal={() => setIsModalOpenCompanyView(false)}
//                   request={company.RequestId}
//                   regNo={company.RegNo}
//                 />

//                 {(company.OJTStatus?.toLowerCase?.() || "") !== "cancelled" ? (
//                   <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                     <Avatar sx={{ bgcolor: "warning.light", color: "warning.main", width: 36, height: 36 }}>
//                       <FileUploadIcon />
//                     </Avatar>
//                     <Typography
//                       variant="subtitle2"
//                       color="textSecondary"
//                       onClick={() => setIsUploadModalOpen(true)}
//                       sx={{ cursor: "pointer" }}
//                     >
//                       Upload Documents
//                     </Typography>
//                     <UploadDocuments
//                       isOpen={isUploadModalOpen}
//                       closeModal={() => setIsUploadModalOpen(false)}
//                       request={company.RequestId}
//                     />
//                   </Box>
//                 ) : (
//                   <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                     <Avatar sx={{ bgcolor: "warning.light", color: "warning.main", width: 36, height: 36 }}>
//                       <EventBusyIcon />
//                     </Avatar>
//                     <Typography variant="subtitle2">
//                       {new Date(company.CancelledOn).toLocaleDateString("en-GB", {
//                         day: "numeric",
//                         month: "short",
//                         year: "numeric",
//                       })}
//                     </Typography>
//                     <Typography variant="subtitle2" color="textSecondary">
//                       Cancelled On
//                     </Typography>
//                   </Box>
//                 )}
//               </Stack>

//               {/* Attendance / Cancel OJT */}
//               {company.EligibleforOJTAtt === 1 &&
//                 (company.OJTStatus?.toLowerCase?.() || "") !== "cancelled" && (
//                   <Stack direction="row" spacing={1}>
//                     <Button onClick={() => setIsModalOpenAtt(true)}>Mark Attendance</Button>
//                     <OJTAttendance
//                       isOpen={isModalOpenAtt}
//                       closeModal={() => setIsModalOpenAtt(false)}
//                       id={company.RequestId}
//                     />
//                     <Button onClick={() => setIsModalOpenCan(true)}>Cancel OJT</Button>
//                     <OJTCancelllation
//                       isOpen={isModalOpenCan}
//                       closeModalCan={() => setIsModalOpenCan(false)}
//                       id={company.RequestId}
//                     />
//                   </Stack>
//                 )}
//             </Box>
//           ))}
//         </Box>
//       </Card>
//     </Grid>
//   );
// };

// export default CompanyDetails;
