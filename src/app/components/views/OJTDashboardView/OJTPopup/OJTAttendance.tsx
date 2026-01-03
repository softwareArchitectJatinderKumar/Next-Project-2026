// "use client"

// import React, { useEffect, useRef, useState } from "react";
// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   Button,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   Stack,
//   Avatar,
//   Tabs,
//   Tab,
//   Divider,
//   SelectChangeEvent,
//   Modal,
//   Snackbar,
//   Alert,
//   Dialog,
// } from "@mui/material";
// import MessageOutlinedIcon from "@mui/icons-material/MessageOutlined";
// import WatchLaterOutlinedIcon from "@mui/icons-material/WatchLaterOutlined";
// import UpdateIcon from "@mui/icons-material/Update";
// import UpdateDisabledIcon from "@mui/icons-material/UpdateDisabled";
// import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
// import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";

// import CloseIcon from "@mui/icons-material/Close"
// import LocationOffIcon from '@mui/icons-material/LocationOff';
// import OJTHelp from "./OJTHelp";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { OJTAttendenceMarkDetail } from "@/app/actions/OJTDashboard/OJTAttendenceMarkDetail";
// import { OJTMarkAttendence } from "@/app/actions/OJTDashboard/OJTMarkattendence";
// import { useSelector } from "react-redux";
// import { ProfileState } from "@/store/store";

// interface AttendanceState {
//   time: string;
//   date: string;
//   timeSlots: string[];
//   timeOutSlots: string[];
//   isPunchingIn: boolean;
//   slot: string;
//   hasPunchedIn: boolean;
//   punchedInTime: Date | number;
//   punchedOutTime: Date | null;
//   workingHours: string;
//   progress: number;
//   atdType: string;
//   tabValue?: number | null | string;
//   leaveReason: string;
//   submittedLeaveReason: string;
//   show: boolean;
// }

// interface OJTAttendanceProps {
//   isOpen: boolean;
//   closeModal: (data?: boolean) => void;
//   id: number;
// }



// const AttendanceCard: React.FC<OJTAttendanceProps> = ({ isOpen, closeModal, id, onDataFetched }: any) => {

//   if (!isOpen) return null;
//   const [openAtt, setOpenAtt] = React.useState(false);
//   const handleOpenAtt = () => setOpenAtt(true);
//   const handleCloseAtt = () => setOpenAtt(false);


//   const [time, setTime] = useState<AttendanceState["time"]>("");
//   const [date, setDate] = useState<AttendanceState["date"]>("");
//   const [timeSlots, setTimeSlots] = useState<AttendanceState["timeSlots"]>([]);
//   const [timeOutSlots, setTimeOutSlots] = useState<
//     AttendanceState["timeOutSlots"]
//   >([]);
//   const [isPunchingIn, setIsPunchingIn] =
//     useState<AttendanceState["isPunchingIn"]>(true);
//   const [slot, setSlot] = useState<AttendanceState["slot"]>("");
//   const [hasPunchedIn, setHasPunchedIn] =
//     useState<AttendanceState["hasPunchedIn"]>(false);
//   const [punchedInTime, setPunchedInTime] =
//     useState<AttendanceState["punchedInTime"]>();
//   const [punchedOutTime, setPunchedOutTime] =
//     useState<AttendanceState["punchedOutTime"]>(null);
//   const [workingHours, setWorkingHours] =
//     useState<AttendanceState["workingHours"]>("0");
//   const [tabValue, setTabValue] = useState<AttendanceState["tabValue"]>("");
//   const [leaveReason, setLeaveReason] =
//     useState<AttendanceState["leaveReason"]>("");
//   const [submittedLeaveReason, setSubmittedLeaveReason] =
//     useState<AttendanceState["submittedLeaveReason"]>("");
//   const [show, setShow] = useState<AttendanceState["show"]>(true);
//   const [locationAllowed, setLocationAllowed] = useState(false);

//   const [latitude, setLatitude] = useState<number | null>(null);
//   const [longitude, setLongitude] = useState<number | null>(null);
//   const [city, setCity] = useState("");
//   const [stateName, setStateName] = useState("");
//   const [country, setCountry] = useState("");
//   const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
//   const [InTime, setInTime] = useState<string | null>(null);

//   const [loading, setLoading] = useState<boolean>(true);
//   const isDataFetched = useRef(false);
//   const [error, setError] = useState<string | null>(null);
//   const { data: session } = useSession();
//   const [attendencemarkdetail, setattendencemarkdetail] = useState<any[]>([]);
//   const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, name: string, }[] };


//   useEffect(() => {

//     const fetchPlacementData = async () => {
//       if (isDataFetched.current) return;

//       try {
//         setLoading(true);
//         const formfields = {
//           Id: id
//         };

//         console.log("present and absent data :-> ", formfields);

//         if (!session || !session.user || !session.user.token) {
//           throw new Error("Session or token is missing");
//         }

//         let splitValue = session.user.token.split("NEXT2121ANG");
//         const credentialsJson = JSON.stringify(formfields);
//         // console.log("remarks data ", credentialsJson);

//         const { Data } = encryptData(credentialsJson, splitValue[1]);

//         const response = await OJTAttendenceMarkDetail(Data);


//         if (response.status === "success") {
//           let apiData = response.ApiData;
//           let splitValue = String(session?.user?.token).split("NEXT2121ANG");
//           const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData);

//           setattendencemarkdetail(parsedData);
//            if (parsedData?.length > 0) {
//     setInTime(parsedData[0].InTime ?? null); // Set InTime from first record
//   }
//           console.log("api data attendenece",parsedData)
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

// const hasPunchIn = !!InTime; // true if there's a valid punch-in time




//   const handleConfirm = async (id: number,
//     type: string,
//     timeIn?: Date | null,
//     timeOut?: Date | null,
//     reason?: string
//   ) => {
//     console.log("id is ", reason);

//     const formatTime = (val?: number | Date | null) => {
//       if (!val) return null;
//       const date = val instanceof Date ? val : new Date(val);
//       return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
//     };

//     const formfields = {
//       OJTID: id.toString(),
//       RegNo:profilee.profileData[0]?.registerationNumber.toString(),
//       AttType: type,
//       TimeIN: formatTime(timeIn ?? punchedInTime)|| "",
//       TimeOut: formatTime(timeOut ?? punchedOutTime)||"",
//       Date: date,
//       AttLocation: `${city}, ${stateName}, ${country}`,
//       AttLocationCoord: `${latitude}, ${longitude}`,
//       //  AttReason: type === 'A' ? reason || null : null,
//       AttReason: type === 'A' && reason?.trim() ? reason.trim().toString() : null,

//     };
//     // console.log("leaveReason passed:", RegNo);



//     console.log("present and absent data :-> ", formfields);

//     if (!session || !session.user || !session.user.token) {
//       throw new Error("Session or token is missing");
//     }

//     let splitValue = session.user.token.split("NEXT2121ANG");
//     const credentialsJson = JSON.stringify(formfields);
//     console.log("remarks data ", credentialsJson);

//     const { Data } = encryptData(credentialsJson, splitValue[1]);
//     const response1 = await OJTMarkAttendence(Data);
//     let apiData = response1.ApiData;
//     const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//     const parsedData = JSON.parse(decryptedData);
//     console.log("mark atten data :", parsedData)


//   };






//   const handleChange = (event: SelectChangeEvent<string>) => {
//     const selectedValue = event.target.value;
//     if (
//       timeSlots.includes(selectedValue) ||
//       timeOutSlots.includes(selectedValue)
//     ) {
//       setSlot(selectedValue);
//     } else {
//       // console.warn(`Out-of-range value selected: ${selectedValue}`);
//       setSlot(""); // Reset to empty if the value is invalid
//     }
//   };

//   const handleClose = () => {
//     closeModal(false);
//     setShow(!show);
//   };

//   //Show Date
//   useEffect(() => {
//     const updateDateTime = () => {
//       const d = new Date();
//         // d.setDate(d.getDate() + 3); 
//       const day = d.getDate().toString().padStart(2, "0");
//       const monthNames = [
//         "Jan",
//         "Feb",
//         "Mar",
//         "Apr",
//         "May",
//         "Jun",
//         "Jul",
//         "Aug",
//         "Sep",
//         "Oct",
//         "Nov",
//         "Dec",
//       ];
//       const month = monthNames[d.getMonth()];
//       const year = d.getFullYear();
//       let hours = d.getHours();
//       const minutes = d.getMinutes().toString().padStart(2, "0");
//       const ampm = hours >= 12 ? "PM" : "AM";
//       hours = hours % 12 || 12;

//       setTime(`${hours}:${minutes} ${ampm}`);
//       setDate(` ${year} ${month} ${day}`);
//     };

//     updateDateTime();
//     const intervalId = setInterval(updateDateTime, 1000);

//     return () => clearInterval(intervalId);
//   }, []);


//   // code for getting  user location
//   // useEffect(() => {
//   //   if (navigator.geolocation) {
//   //     navigator.geolocation.getCurrentPosition(
//   //       async (position) => {
//   //         const lat = position.coords.latitude;
//   //         const lon = position.coords.longitude;

//   //         // console.log("Latitude:", lat);
//   //         // console.log("Longitude:", lon);

//   //         setLatitude(lat);
//   //         setLongitude(lon);
//   //         setLocationAllowed(true);

//   //         try {
//   //           const response = await fetch(
//   //             `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
//   //           );

//   //           const data = await response.json();

//   //           const cityName = data.city || data.locality || "Unknown City";
//   //           const state = data.principalSubdivision || "Unknown State";
//   //           const countryName = data.countryName || "Unknown Country";

//   //           // console.log(" Location:", `${cityName}, ${state}, ${countryName}`);

//   //           setCity(cityName);
//   //           setStateName(state);
//   //           setCountry(countryName);


//   //           // setLocationDisplay(`${cityName}, ${state}, ${countryName}`);
//   //         } catch (err) {
//   //           // console.error(" Failed to fetch location details:", err);
//   //         }
//   //       },
//   //       (error) => {
//   //         if (error.code === error.PERMISSION_DENIED) {
//   //           // console.warn(" Location permission denied");
//   //           setLocationAllowed(false);
//   //           setOpenToast(true);
//   //         } else {
//   //           // console.error(" Geolocation error:", error.message);
//   //         }
//   //       }
//   //     );
//   //   } else {
//   //     alert("Geolocation is not supported by your browser.");
//   //   }
//   // }, []);


//   useEffect(() => {
//     if (!locationAllowed) {
//       handleCloseAtt(); // close modal
//     }
//   }, [locationAllowed]);




//   const formattedPunchedIn = punchedInTime
//     ? punchedInTime instanceof Date
//       ? punchedInTime.toLocaleTimeString([], {
//         hour: "2-digit",
//         minute: "2-digit",
//         hour12: true,
//       })
//       : "Invalid Date"
//     : "N/A";

//   const formattedPunchedOut = punchedOutTime
//     ? punchedOutTime.toLocaleTimeString([], {
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//     })
//     : "N/A";


//   const generateTimeSlots = (addMinutes = 0) => {
//     const now = new Date();
//     const slots = [];

//     for (let i = 0; i < 4; i++) {
//       const slot = new Date(
//         now.getTime() - i * 10 * 60 * 1000 + addMinutes * 60 * 1000
//       );
//       slots.push(
//         slot.toLocaleTimeString("en-IN", {
//           hour: "2-digit",
//           minute: "2-digit",
//         })
//       );
//     }

//     return slots;
//   };

//   useEffect(() => {
//     setTimeSlots(generateTimeSlots());
//   }, []);

//   // punch in code 

//   const handlePunchIn = () => {
//     if (!locationAllowed) {
//       setOpenToast(true);
//       return;
//     }

//     if (!slot) return console.error("No slot selected.");

//     const now = new Date();
//     const [timePart, period] = slot.split(" ");
//     const [selectedHour, selectedMinute] = timePart.split(":").map(Number);

//     let hour = selectedHour;
//     if (period.toLowerCase() === "pm" && hour !== 12) hour += 12;
//     if (period.toLowerCase() === "am" && hour === 12) hour = 0;

//     const punchedInDate = new Date(
//       now.getFullYear(),
//       now.getMonth(),
//       now.getDate(),
//       hour,
//       selectedMinute
//     );

//     setPunchedInTime(punchedInDate);
//     setHasPunchedIn(true);
//     setWorkingHours("00:00:00");

//     const newTimeOutSlots = generateTimeSlots(5);
//     setTimeOutSlots(newTimeOutSlots);

//     if (newTimeOutSlots.length > 0) {
//       setSlot(newTimeOutSlots[0]);
//     }

//     // Save immediately:
//     handleConfirm(id, 'P', punchedInDate, null);
//   };




//   const handlePunchOut = () => {
//     if (!hasPunchedIn || !(punchedInTime instanceof Date)) return;

//     const punchedOutDate = new Date();
//     setPunchedOutTime(punchedOutDate);
//     setHasPunchedIn(false);

//     const diffInMs = punchedOutDate.getTime() - punchedInTime.getTime();
//     const hours = Math.floor(diffInMs / (1000 * 60 * 60));
//     const minutes = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
//     const seconds = Math.floor((diffInMs % (1000 * 60)) / 1000);

//     const formattedTime = `${String(hours).padStart(2, "0")}:${String(
//       minutes
//     ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

//     setWorkingHours(formattedTime);

//     // Save immediately:
//     handleConfirm(id, 'P', punchedInTime, punchedOutDate);
//   };


//   useEffect(() => {
//     if (hasPunchedIn && punchedInTime instanceof Date) {
//       // Ensure it's a Date object
//       const intervalId = setInterval(() => {
//         const now = new Date();

//         // If user selects slot, use that instead of the current time
//         const punchedInDateTime = new Date(punchedInTime);

//         const diffInMs = now.getTime() - punchedInDateTime.getTime(); // Use .getTime() for accurate comparison

//         // Convert to hours, minutes, and seconds
//         const hours = Math.floor(diffInMs / (1000 * 60 * 60));
//         const minutes = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
//         const seconds = Math.floor((diffInMs % (1000 * 60)) / 1000);

//         const formattedTime = `${String(hours).padStart(2, "0")}:${String(
//           minutes
//         ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

//         setWorkingHours(formattedTime);

//         // Calculate progress for a 12-hour max
//         const totalHours = diffInMs / (1000 * 60 * 60);
//         const progressValue = Math.min((totalHours / 12) * 100, 100);

//       }, 1000);

//       return () => clearInterval(intervalId);
//     }
//   }, [hasPunchedIn, punchedInTime]);

//   // const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
//   //   setTabValue(newValue); // Sets which tab is active
//   //   setOpenToast(true);
//   // };

//   //  handle tab change..................

//   const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
//     setTabValue(newValue); // Sets which tab is active

//     if (!locationAllowed && newValue === 0) {
//       // Only show alert if user tries to go to "Present" tab and location is off
//       setOpenToast(true);
//     }
//   };


//   // Handling change in textarea
//   const handleLeaveReasonChange = (
//     event: React.ChangeEvent<HTMLTextAreaElement>
//   ) => {
//     setLeaveReason(event.target.value);
//   };

//   // Handling submit button click
//   const handleSubmitLeave = () => {
//     if (leaveReason.trim()) {
//       setSubmittedLeaveReason(leaveReason);

//       // Call handleConfirm and pass leaveReason explicitly
//       handleConfirm(id, 'A', null, null, leaveReason);
//     }
//   };

//   useEffect(() => {
//     if (isPunchingIn && !hasPunchedIn && slot === "") {
//       const d = new Date();
//       let hours = d.getHours();
//       const minutes = d.getMinutes().toString().padStart(2, "0");
//       const ampm = hours >= 12 ? "PM" : "AM";
//       hours = hours % 12 || 12;
//       const currentTime = `${hours}:${minutes} ${ampm}`;

//       if (timeSlots.includes(currentTime)) {
//         setSlot(currentTime); // Auto-select current time if available
//       } else if (timeSlots.length > 0) {
//         setSlot(timeSlots[0]); // Otherwise, select the first available slot
//       }
//     }
//   }, [isPunchingIn, hasPunchedIn, timeSlots, slot]);

//   const [showHelp, setShowHelp] = useState(false);

//   const handleClick = () => {
//     setShowHelp(!showHelp);
//   };

//   const [isAgreed, setIsAgreed] = useState(false);
//   // const [openToast, setOpenToast] = useState(false);
//   const handleUpdate = () => {
//     if (isAgreed) {
//       setOpenToast(true);
//     }
//   };





//   const [openToast, setOpenToast] = useState(false);

//   const fetchLocation = () => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         async (position) => {
//           const lat = position.coords.latitude;
//           const lon = position.coords.longitude;

//           setLatitude(lat);
//           setLongitude(lon);
//           setLocationAllowed(true);

//           try {
//             const response = await fetch(
//               `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
//             );

//             const data = await response.json();

//             const cityName = data.city || data.locality || "Unknown City";
//             const state = data.principalSubdivision || "Unknown State";
//             const countryName = data.countryName || "Unknown Country";

//             setCity(cityName);
//             setStateName(state);
//             setCountry(countryName);
//           } catch (err) {
//             console.error("Failed to fetch location details:", err);
//           }
//         },
//         (error) => {
//           if (error.code === error.PERMISSION_DENIED) {
//             setLocationAllowed(false);
//             setOpenToast(true);
//           } else {
//             console.error("Geolocation error:", error.message);
//           }
//         }
//       );
//     } else {
//       alert("Geolocation is not supported by your browser.");
//     }
//   };

//   useEffect(() => {
//     fetchLocation();

//     if (navigator.permissions) {
//       navigator.permissions.query({ name: "geolocation" }).then((permissionStatus) => {
//         // Listen for changes
//         permissionStatus.onchange = () => {
//           if (permissionStatus.state === "denied") {
//             setLocationAllowed(false);
//             setOpenToast(true);
//           } else if (permissionStatus.state === "granted") {
//             fetchLocation();
//           }
//         };
//       });
//     }
//   }, []);




//   return (
//     <>
//       <Snackbar
//         open={openToast}
//         autoHideDuration={3000}
//         onClose={() => setOpenToast(false)}
//         anchorOrigin={{ vertical: "top", horizontal: "center" }}
//       >
//         <Alert onClose={() => setOpenToast(false)} severity="error" sx={{ width: "100%" }}>
//           Location access is required to use this website. Please enable it.
//         </Alert>

//       </Snackbar>
//       <Dialog
//         open={isOpen}
//         onClose={handleCloseAtt}
//         aria-labelledby="modal-dialog-title"
//         aria-describedby="modal-dialog-description"
//         PaperProps={{
//           sx: {
//             width: { xs: "90%", md: "40%" },

//           },
//         }}

//       >


//         <Typography
//           variant="h6"
//           fontWeight="bold"
//           marginTop={"5px"}
//           fontSize={"20px"}
//           mb={0}
//           mt={2}
//           pl={2}
//           sx={{ border: "none" }}
//         >
//           Attendance{" "}
//           <Box
//             onClick={handleClick}
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               ml: { xs: "30px", sm: "-50px", lg: -16 },
//               mb: 0,
//               cursor: "pointer",
//               marginTop: "-20px",
//               mr: { xs: 1, sm: 2 },
//             }}
//           >
//             <HelpOutlineOutlinedIcon
//               sx={{
//                 width: "17px",
//                 color: "goldenrod",
//                 marginRight: { xs: "40px", md: "160px" }

//               }}
//               onClick={() => setIsUploadModalOpen(true)}
//             />

//             <OJTHelp
//               isOpen={isUploadModalOpen}
//               closeModal={() => setIsUploadModalOpen(false)}
//             />

//             <Typography variant="subtitle2" fontSize={"14px"}>
//               {/* <a href={help.src} target="_blank" rel="noopener noreferrer">
//               Help
//               </a> */}
//             </Typography>
//           </Box>
//         </Typography>
//         <Box
//           onClick={handleClose}
//           sx={{
//             display: "inline-flex",
//             alignItems: "center",
//             justifyContent: "center",
//             cursor: "pointer",
//             marginTop: "-30px",

//             float: "right",

//             padding: "2px",
//             color: 'gray',
//             marginLeft: { xs: "300px", md: "550px" },


//             borderRadius: "50%", // Makes it circular
//           }}
//         >
//           <CloseIcon sx={{ width: "15px", height: "15px" }} />
//         </Box>

//         <Box
//           sx={{ display: "flex", alignItems: "center", pl: 2, mt: 1, mb: 0 }}
//         >
//           <CalendarMonthOutlinedIcon
//             sx={{ width: "17px", marginRight: "4px", color: "goldenrod" }}
//           />
//           <Typography variant="subtitle2" fontSize={"14px"}>
//             {date}
//           </Typography>
//         </Box>

//         {!locationAllowed && (

//           <Box sx={{ pl: 1, mt: 0, mb: 0, pr: 2 }}

//           >
//             <Box
//               sx={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 1,
//                 marginLeft: 0.7,
//               }}
//             >

//               <LocationOffIcon sx={{ width: 25, height: 35, color: "#FF4D4D" }} />

//               <Stack>

//                 <Typography
//                   variant="body2"
//                   sx={{
//                     color: " #FF4D4D",
//                     fontSize: { xs: "12px", sm: "14px", md: "14px", },
//                   }}
//                 >
//                   Location access is required for marking attendence.

//                 </Typography>
//               </Stack>



//             </Box>

//           </Box>
//         )}
//         {attendencemarkdetail.map((item, id) => (
//           <Box sx={{ pl: 1, mt: 1, mb: 0, pr: 2 }} key={id}>
//             <Box
//               sx={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 2,
//                 marginTop: 3,
//               }}
//             >
//               {/* Profile Avatar */}
//               <Avatar
//                 sx={{ bgcolor: "#FFD700", width: 40, height: 40 }}
//                 alt="User Avatar"
//               ></Avatar>

//               {/* Text Content */}
//               <Stack>
//                <Typography
//   variant="h6"
//   sx={{
//     fontWeight: "bold",
//     fontSize: { xs: "11px", sm: "13px", md: "18px" }, // Adjust font size for mobile and other devices
//   }}
// >
//   {item.LastAttendanceDate?.split(",")[0]}
// </Typography>

//                 <Typography
//                   variant="body2"
//                   sx={{
//                     color: "gray",
//                     fontSize: { xs: "12px", sm: "14px", md: "14px" }, // Adjust font size for mobile and other devices
//                   }}
//                 >
//                   Last Attendance
//                 </Typography>
//               </Stack>

//               {/* Time Display */}
//               <Box
//                 sx={{
//                   display: "flex",
//                   flexDirection: "column", // Change to column to stack items vertically
//                   alignItems: "flex-end", // Aligns text to the right
//                   marginLeft: "auto",
//                   gap: 0.2,
//                 }}
//               >
//                 <Typography
//                   variant="body2"
//                   sx={{
//                     color: "gray",
//                     fontWeight: "bold",
//                     fontSize: { xs: "12px", sm: "14px", md: "14px" }, // Adjust font size for mobile and other devices
//                   }}
//                 >
//                   IN - OUT
//                 </Typography>
//                 <Typography
//                   variant="body2"
//                   sx={{
//                     color: "gray",
//                     fontSize: { xs: "12px", sm: "14px", md: "14px" }, // Adjust font size for mobile and other devices
//                   }}
//                 >
//                   <b>{item.InTime} - {item.OutTime}</b>
//                 </Typography>
//               </Box>
//             </Box>
//           </Box>
//         ))}

//         <CardContent>



//           <Box
//             sx={{
//               width: "100%",
//               marginTop: 0,
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "space-between",
//               padding: "4px 8px",
//               borderRadius: 1,
//               flexDirection: { xs: "column", sm: "row" }, // Responsive layout
//               gap: { xs: 2, sm: 0 }, // Add gap for mobile
//             }}
//           >
//             {/* Left Side: Icon & Text */}
//             <Box display="flex" alignItems="center" sx={{ flex: 1, marginLeft: -3.5 }}>
//               <Avatar
//                 variant="rounded"
//                 sx={{
//                   bgcolor: "primary.main",
//                   width: 40,
//                   height: 40,
//                   marginRight: "2px",
//                 }}
//               >
//                 <MessageOutlinedIcon sx={{ width: 22, height: 22 }} />
//               </Avatar>
//               <Typography
//                 sx={{
//                   fontWeight: "bold",
//                   marginRight: "8px",
//                   fontSize: { xs: "14px", sm: "14px", mt: 1 }, // Adjust font size for mobile
//                 }}
//               >
//                 Attendance Type
//               </Typography>
//             </Box>

//             {/* Right Side: Tabs */}
//             <Tabs
//               value={tabValue}
//               onChange={handleTabChange}
//               textColor="primary"
//               indicatorColor="primary"
//               TabIndicatorProps={{
//                 sx: { display: "none" },
//               }}
//               sx={{
//                 minHeight: "30px",
//                 flex: 1,
//                 justifyContent: { xs: "center", sm: "flex-end" }, // Center tabs on mobile
//               }}
//             >
//               <Tab
//                 label="Present"
//                 // disabled={!!leaveReason}

//                 disabled={!!leaveReason || !locationAllowed || hasPunchIn }


//                 sx={{
//                   backgroundColor: tabValue === 0 ? "#E3F2FD" : "transparent",
//                   border: "1px solid #D3D3D3",
//                   borderTopLeftRadius: 4,
//                   borderBottomLeftRadius: 4,
//                   transition: "background-color 0.3s",
//                   padding: "2px 8px",
//                   minHeight: "30px",
//                   height: "30px",
//                   fontSize: { xs: "12px", sm: "14px" }, // Adjust font size for mobile
//                   "&:not(:last-child)": { borderRight: "1px solid #D3D3D3" },
//                 }}
//               />
//               <Tab
//                 label="On Leave"
//                 // disabled={!!punchedInTime || !locationAllowed} // Disable when punched in
//                   disabled={!!punchedInTime || !locationAllowed || hasPunchIn}

//                 sx={{
//                   backgroundColor: tabValue === 1 ? "#E0E0E0" : "transparent",
//                   border: "1px solid #D3D3D3",
//                   borderTopRightRadius: 4,
//                   borderBottomRightRadius: 4,
//                   transition: "background-color 0.3s",
//                   padding: "2px 8px",
//                   minHeight: "30px",
//                   height: "30px",
//                   fontSize: { xs: "12px", sm: "14px" }, // Adjust font size for mobile
//                 }}
//               />
//               <Tab
//                 key=""
//                 label=""
//                 value=""
//                 sx={{
//                   visibility: "hidden", // Keeps it in the DOM without being visible
//                   height: 0, // Collapses the height to prevent space
//                   minHeight: 0,
//                   padding: 0,
//                   position: "absolute",
//                 }}
//               />
//             </Tabs>
//           </Box>


//           {tabValue === 0   && (
//             <>
//               {!punchedOutTime && (
//                 <div>
//                   <Typography
//                     variant="body1"
//                     align="center"
//                     mb={2}
//                     mt={2}
//                     sx={{ fontSize: { xs: "14px", sm: "16px" } }} // Adjust font size for mobile
//                   >
//                     Select Timing
//                   </Typography>
//                   <FormControl
//                     sx={{
//                       width: { xs: "100%", sm: "60%" }, // Full width for mobile
//                       marginBottom: { xs: 2, sm: 0 }, // Add margin for mobile
//                     }}
//                   >
//                     <InputLabel id="demo-simple-select-label">
//                       {time || "Current Time"}
//                     </InputLabel>
//                     <Select
//                       labelId="demo-simple-select-label"
//                       id="demo-simple-select"
//                       // value={slot} // Set default time when punching out
//                       label="Slot"
//                       onChange={handleChange}
//                     >
//                       {(isPunchingIn ? timeSlots : timeOutSlots).map((time, index) => (
//                         <MenuItem key={index} value={time}>
//                           {time}
//                         </MenuItem>
//                       ))}
//                     </Select>

//                   </FormControl>

//                   <Button
//                     disabled={!locationAllowed}
//                     variant="contained"
//                     color="warning"
//                     size="medium"
//                     sx={{
//                       borderRadius: 0,
//                       backgroundColor: "#F76542",
//                       marginTop: "2px",
//                       marginLeft: { xs: "", sm: "13px" },
//                       width: { xs: "100%", sm: "30%" }, // Full width for mobile
//                     }}
//                     onClick={hasPunchedIn ? handlePunchOut : handlePunchIn}
//                   >
//                     {hasPunchedIn ? "Punch Out" : "Punch In"}
//                   </Button>
//                 </div>
//               )}
//               <br />
//               {punchedInTime && (
//                 <Box
//                   sx={{
//                     display: "flex",
//                     flexDirection: { xs: "column", sm: "row" }, // Responsive layout
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     width: "100%",
//                     marginBottom: 0,
//                     padding: 1,
//                     gap: { xs: 2, sm: 0 }, // Add gap for mobile
//                   }}
//                 >
//                   {/* Punch In */}
//                   <Box
//                     sx={{ textAlign: "center", flex: 1, cursor: "pointer" }}
//                   >
//                     <Typography
//                       variant="h6"
//                       sx={{
//                         fontWeight: "bold",
//                         fontSize: { xs: "14px", sm: "16px" },
//                       }}
//                     >
//                       <UpdateIcon fontSize="small" sx={{ color: "red" }} />
//                       <br />
//                       {formattedPunchedIn ? formattedPunchedIn : "Not Checked In"}
//                     </Typography>

//                     <Typography
//                       sx={{ fontSize: { xs: "12px", sm: "14px" } }}

//                     //  onClick={() => handleConfirm(id,"P")} 
//                     >
//                       Punch In
//                     </Typography>
//                   </Box>

//                   <Divider
//                     orientation="horizontal"
//                     flexItem
//                     sx={{
//                       marginY: 2,
//                       display: { xs: "block", sm: "none" }, // Show divider for mobile
//                     }}
//                   />
//                   <Divider
//                     orientation="vertical"
//                     flexItem
//                     sx={{
//                       marginX: 2,
//                       display: { xs: "none", sm: "block" }, // Show divider for desktop
//                     }}
//                   />
//                   <div onClick={handleClose}>
//                     {/* Punch Out */}
//                     <Box sx={{ textAlign: "center", flex: 1 }}>
//                       <Typography
//                         variant="h6"
//                         sx={{
//                           fontWeight: "bold",
//                           fontSize: { xs: "14px", sm: "16px" }, // Adjust font size for mobile
//                         }}
//                       >
//                         <UpdateDisabledIcon
//                           fontSize="small"
//                           sx={{ color: "green" }}
//                         />{" "}
//                         <br />
//                         {formattedPunchedOut
//                           ? formattedPunchedOut
//                           : "Not Checked In"}
//                       </Typography>
//                       <Typography
//                         sx={{ fontSize: { xs: "12px", sm: "14px" } }} // Adjust font size for mobile
//                       >
//                         Punch Out
//                       </Typography>
//                     </Box>
//                   </div>

//                   <Divider
//                     orientation="horizontal"
//                     flexItem
//                     sx={{
//                       marginY: 2,
//                       display: { xs: "block", sm: "none" }, // Show divider for mobile
//                     }}
//                   />
//                   <Divider
//                     orientation="vertical"
//                     flexItem
//                     sx={{
//                       marginX: 2,
//                       display: { xs: "none", sm: "block" }, // Show divider for desktop
//                     }}
//                   />

//                   {/* Working Hours */}
//                   <Box sx={{ textAlign: "center", flex: 1 }}>
//                     <Typography
//                       variant="h6"
//                       sx={{
//                         fontWeight: "bold",
//                         fontSize: { xs: "14px", sm: "16px" }, // Adjust font size for mobile
//                       }}
//                     >
//                       <WatchLaterOutlinedIcon
//                         fontSize="small"
//                         sx={{ color: "goldenrod" }}
//                       />{" "}
//                       <br /> {workingHours}
//                     </Typography>
//                     <Typography
//                       sx={{ fontSize: { xs: "12px", sm: "14px" } }} // Adjust font size for mobile
//                     >
//                       Total Hours
//                     </Typography>
//                   </Box>
//                 </Box>
//               )}
//             </>
//           )}
//         </CardContent>

//         {tabValue === 1 && (
//           <div style={{ marginTop: "4px", textAlign: "center", padding: 5 }}>
//             <Typography
//               variant="h6"
//               sx={{ fontWeight: "bold", marginBottom: 1 }}
//             >
//               Reason for Leave
//             </Typography>

//             {submittedLeaveReason ? (
//               // Show the submitted reason as plain text
//               <div
//                 style={{
//                   padding: "12px",
//                   marginTop: "10px",
//                   borderRadius: "8px",
//                   border: "1px solid #B0BEC5",
//                   backgroundColor: "#FAFAFA",
//                   textAlign: "left",

//                 }}
//               >
//                 <Typography variant="body2" sx={{ color: "gray" }}>
//                   <strong> Leave Reason:</strong> {submittedLeaveReason}
//                 </Typography>
//               </div>
//             ) : (
//               // Show the textarea when no reason has been submitted
//               <>
//                 <textarea
//                   value={leaveReason}
//                   onChange={handleLeaveReasonChange}
//                   rows={5}
//                   cols={30}
//                   placeholder="Please describe your reason for leave..."
//                   style={{
//                     width: "90%",
//                     padding: "12px",
//                     marginTop: "10px",
//                     borderRadius: "8px",
//                     border: "1px solid #B0BEC5",
//                     backgroundColor: "#F5F5F5",
//                     resize: "none",
//                     fontFamily: "Arial, sans-serif",
//                     fontSize: "14px",
//                     outlineColor: "#42A5F5",
//                     transition: "border-color 0.3s, background-color 0.3s",
//                     color: 'black'
//                   }}
//                 />
//                 <Button
//                   variant="contained"
//                   color="primary"
//                   onClick={() => {
//                     handleSubmitLeave();
//                     // handleConfirm(id, 'A');
//                   }}
//                   sx={{
//                     marginTop: "15px",
//                     backgroundColor: "#42A5F5",
//                     "&:hover": { backgroundColor: "#1E88E5" },
//                     borderRadius: 0,
//                   }}

//                 >
//                   Submit
//                 </Button>
//                 <br />
//               </>
//             )}
//           </div>
//         )}
//       </Dialog>

//     </>
//   );
// };

// export default AttendanceCard;



"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Avatar,
  Tabs,
  Tab,
  Divider,
  SelectChangeEvent,
  Modal,
  Snackbar,
  Alert,
  Dialog,
} from "@mui/material";
import MessageOutlinedIcon from "@mui/icons-material/MessageOutlined";
import WatchLaterOutlinedIcon from "@mui/icons-material/WatchLaterOutlined";
import UpdateIcon from "@mui/icons-material/Update";
import UpdateDisabledIcon from "@mui/icons-material/UpdateDisabled";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";

import CloseIcon from "@mui/icons-material/Close"
import LocationOffIcon from '@mui/icons-material/LocationOff';
import OJTHelp from "./OJTHelp";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { OJTAttendenceMarkDetail } from "@/app/actions/OJTDashboard/OJTAttendenceMarkDetail";
import { OJTMarkAttendence } from "@/app/actions/OJTDashboard/OJTMarkattendence";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import MuiAlert from "@mui/material/Alert";

interface AttendanceState {
  time: string;
  date: string;
  timeSlots: string[];
  timeOutSlots: string[];
  isPunchingIn: boolean;
  slot: string;
  hasPunchedIn: boolean;
  punchedInTime: Date | null;
  punchedOutTime: Date | null;
  workingHours: string;
  progress: number;
  atdType: string;
  tabValue?: number | null | string;
  leaveReason: string;
  submittedLeaveReason: string;
  show: boolean;
}
interface OJTAttendanceProps {
  isOpen: boolean;
  closeModal: (data?: boolean) => void;
  id: number;
}



const AttendanceCard: React.FC<OJTAttendanceProps> = ({ isOpen, closeModal, id, onDataFetched }: any) => {

  if (!isOpen) return null;
  const [openAtt, setOpenAtt] = React.useState(false);
  const handleOpenAtt = () => setOpenAtt(true);
  const handleCloseAtt = () => setOpenAtt(false);


  const [time, setTime] = useState<AttendanceState["time"]>("");
  const [date, setDate] = useState<AttendanceState["date"]>("");
  const [timeSlots, setTimeSlots] = useState<AttendanceState["timeSlots"]>([]);
  const [timeOutSlots, setTimeOutSlots] = useState<
    AttendanceState["timeOutSlots"]
  >([]);
  const [isPunchingIn, setIsPunchingIn] =
    useState<AttendanceState["isPunchingIn"]>(true);
  const [slot, setSlot] = useState<AttendanceState["slot"]>("");
  const [hasPunchedIn, setHasPunchedIn] =
    useState<AttendanceState["hasPunchedIn"]>(false);
  const [punchedInTime, setPunchedInTime] =
    useState<AttendanceState["punchedInTime"]>();
  const [punchedOutTime, setPunchedOutTime] =
    useState<AttendanceState["punchedOutTime"]>(null);
  // const [workingHours, setWorkingHours] =
  //   useState<AttendanceState["workingHours"]>("0");
  const [tabValue, setTabValue] = useState<AttendanceState["tabValue"]>("");
  const [leaveReason, setLeaveReason] =
    useState<AttendanceState["leaveReason"]>("");
  const [submittedLeaveReason, setSubmittedLeaveReason] =
    useState<AttendanceState["submittedLeaveReason"]>("");
  const [show, setShow] = useState<AttendanceState["show"]>(true);
  const [locationAllowed, setLocationAllowed] = useState(false);

  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [country, setCountry] = useState("");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [InTime, setInTime] = useState<string | null>(null);
  const [OutTime, setOutTime] = useState<string | null>(null);
  const [Message, setMessage] = useState<any>("");
  const [loading, setLoading] = useState<boolean>(true);
  const isDataFetched = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();
  const [attendencemarkdetail, setattendencemarkdetail] = useState<any[]>([]);
  const [successmessage , setsuccessmessage] = useState(false);
  const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, name: string, }[] };


  useEffect(() => {

    const fetchPlacementData = async () => {
      if (isDataFetched.current) return;

      try {
        setLoading(true);
        const formfields = {
          Id: id
        };

 

        if (!session || !session.user || !session.user.token) {
          throw new Error("Session or token is missing");
        }

        let splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
      

        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const response = await OJTAttendenceMarkDetail(Data);


        if (response.status === "success") {
          let apiData = response.ApiData;
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);

          setattendencemarkdetail(parsedData);
          
          if (parsedData?.length > 0) {
            const { InTime: inTimeStr, OutTime: outTimeStr } = parsedData[0];

            // if (inTimeStr) {
            //   const inTimeDate = new Date(`1970-01-01T${inTimeStr}`);
            //   setPunchedInTime(inTimeDate);
            //   setHasPunchedIn(true);
            // }

            if (inTimeStr) {
              const inTimeDate = parseTimeString(inTimeStr);
              if (inTimeDate) {
                setPunchedInTime(inTimeDate);
                setHasPunchedIn(true);
              }
            }


            if (outTimeStr) {
              const outTimeDate = parseTimeString(outTimeStr);
              if (outTimeDate) {
                setPunchedOutTime(outTimeDate);
                setHasPunchedIn(false);
              




              if (inTimeStr) {
                const inTimeDate = new Date(`1970-01-01T${inTimeStr}`);
                const diffInMs = outTimeDate.getTime() - inTimeDate.getTime();
                const hours = Math.floor(diffInMs / (1000 * 60 * 60));
                const minutes = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((diffInMs % (1000 * 60)) / 1000);
                const formattedTime = `${String(hours).padStart(2, "0")}:${String(
                  minutes
                ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
                setWorkingHours(formattedTime);
              }
            }
          }
          }


        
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

  const hasPunchIn = !!InTime; // true if there's a valid punch-in time

const attReasonFromApi = attendencemarkdetail?.[0]?.AttReason;

useEffect(() => {
  if (attendencemarkdetail?.length > 0) {
    const reason = attendencemarkdetail[0]?.AttReason;
    if (reason) {
      setSubmittedLeaveReason(reason);
    }
  }
}, [attendencemarkdetail]);


  function parseTimeString(timeStr: string): Date | null {
    const [time, modifier] = timeStr.split(" ");
    if (!time || !modifier) return null;

    let [hours, minutes] = time.split(":").map(Number);

    if (modifier.toUpperCase() === "PM" && hours < 12) hours += 12;
    if (modifier.toUpperCase() === "AM" && hours === 12) hours = 0;

    const date = new Date();
    date.setHours(hours);
    date.setMinutes(minutes);
    date.setSeconds(0);
    date.setMilliseconds(0);

    return date;
  }







  const [workingHours, setWorkingHours] = useState("00:00:00");

  useEffect(() => {
    if (
      attendencemarkdetail?.[0]?.InTime &&
      attendencemarkdetail?.[0]?.OutTime
    ) {
      const { InTime, OutTime } = attendencemarkdetail[0];

      // Parse InTime and OutTime (e.g., "09:11 AM") to Date objects
      const parseTime = (timeStr: string) => {
        const dateStr = `1970-01-01T${new Date(`1970-01-01 ${timeStr}`).toLocaleTimeString('en-US', { hour12: false })}`;
        return new Date(dateStr);
      };

      const inTime = parseTime(InTime);
      const outTime = parseTime(OutTime);

      const diffMs = outTime.getTime() - inTime.getTime();

      if (!isNaN(diffMs) && diffMs > 0) {
        const totalSeconds = Math.floor(diffMs / 1000);
        const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
        const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
        const seconds = String(totalSeconds % 60).padStart(2, "0");
        setWorkingHours(`${hours}:${minutes}:${seconds}`);
      } else {
        setWorkingHours("00:00:00");
      }
    }
  }, [attendencemarkdetail]);





  const handleConfirm = async (id: number,
    type: string,
    timeIn?: Date | null,
    timeOut?: Date | null,
    reason?: string
  ) => {
   

    const formatTime = (val?: number | Date | null) => {
      if (!val) return null;
      const date = val instanceof Date ? val : new Date(val);
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
    };

    const formfields = {
      OJTID: id.toString(),
      RegNo: profilee.profileData[0]?.registerationNumber.toString(),
      AttType: type.toString(),
      TimeIN: formatTime(timeIn ?? punchedInTime) || "",
      TimeOut: formatTime(timeOut ?? punchedOutTime) || "",
      Date: date.toString(),
      AttLocation: `${city}, ${stateName}, ${country}`,
      AttLocationCoord: `${latitude}, ${longitude}`,
      //  AttReason: type === 'A' ? reason || null : null,
      AttReason: type === 'A' && reason?.trim() ? reason.trim().toString() : "",

    };




 

    if (!session || !session.user || !session.user.token) {
      throw new Error("Session or token is missing");
    }

    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
  

    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response1 = await OJTMarkAttendence(Data);
    let apiData = response1.ApiData;
    const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
 

   if (Array.isArray(parsedData) && parsedData[0]?.msg) {
        setMessage(parsedData[0].msg);
      } else if (parsedData.msg) {
        setMessage(parsedData.msg);
      } else {
        setMessage("Unexpected response");
      }

    setsuccessmessage(true);

  };






  const handleChange = (event: SelectChangeEvent<string>) => {
    const selectedValue = event.target.value;
    if (
      timeSlots.includes(selectedValue) ||
      timeOutSlots.includes(selectedValue)
    ) {
      setSlot(selectedValue);
    } else {
      
      setSlot(""); // Reset to empty if the value is invalid
    }
  };

  const handleClose = () => {
    closeModal(false);
    setShow(!show);
  };
  useEffect(() => {
    const updateDateTime = () => {
      const d = new Date();
      
      // d.setDate(d.getDate() + 1);

      const year = d.getFullYear();
      const month = (d.getMonth() + 1).toString().padStart(2, "0"); // add 1 since getMonth() returns 0-11
      const day = d.getDate().toString().padStart(2, "0");

      const hoursRaw = d.getHours();
      const minutes = d.getMinutes().toString().padStart(2, "0");
      const ampm = hoursRaw >= 12 ? "PM" : "AM";
      const hours = (hoursRaw % 12 || 12).toString();

      setTime(`${hours}:${minutes} ${ampm}`);
      setDate(`${year}-${month}-${day}`);
    };

    updateDateTime();
    const intervalId = setInterval(updateDateTime, 1000);

    return () => clearInterval(intervalId);
  }, []);


  useEffect(() => {
    if (!locationAllowed) {
      handleCloseAtt(); // close modal
    }
  }, [locationAllowed]);




  // const formattedPunchedIn = punchedInTime
  //   ? punchedInTime instanceof Date
  //     ? punchedInTime.toLocaleTimeString([], {
  //       hour: "2-digit",
  //       minute: "2-digit",
  //       hour12: true,
  //     })
  //     : "Invalid Date"
  //   : "N/A";

  // const formattedPunchedOut = punchedOutTime
  //   ? punchedOutTime.toLocaleTimeString([], {
  //     hour: "2-digit",
  //     minute: "2-digit",
  //     hour12: true,
  //   })
  //   : "N/A";


  const generateTimeSlots = (addMinutes = 0) => {
    const now = new Date();
    const slots = [];

    for (let i = 0; i < 4; i++) {
      const slot = new Date(
        now.getTime() - i * 10 * 60 * 1000 + addMinutes * 60 * 1000
      );
      slots.push(
        slot.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    }

    return slots;
  };

  useEffect(() => {
    setTimeSlots(generateTimeSlots());
  }, []);

  // punch in code 

  const handlePunchIn = () => {
    if (!locationAllowed) {
      setOpenToast(true);
      return;
    }

   

    const now = new Date();
    const [timePart, period] = slot.split(" ");
    const [selectedHour, selectedMinute] = timePart.split(":").map(Number);

    let hour = selectedHour;
    if (period.toLowerCase() === "pm" && hour !== 12) hour += 12;
    if (period.toLowerCase() === "am" && hour === 12) hour = 0;

    const punchedInDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      hour,
      selectedMinute
    );

    setPunchedInTime(punchedInDate);
    setHasPunchedIn(true);
    setWorkingHours("00:00:00");

    const newTimeOutSlots = generateTimeSlots(5);
    setTimeOutSlots(newTimeOutSlots);

    if (newTimeOutSlots.length > 0) {
      setSlot(newTimeOutSlots[0]);
    }

    // Save immediately:
    handleConfirm(id, 'P', punchedInDate, null);
  };




  const handlePunchOut = () => {
    if (!hasPunchedIn || !(punchedInTime instanceof Date)) return;

    const punchedOutDate = new Date();
    setPunchedOutTime(punchedOutDate);
    setHasPunchedIn(false);

    const diffInMs = punchedOutDate.getTime() - punchedInTime.getTime();
    const hours = Math.floor(diffInMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diffInMs % (1000 * 60)) / 1000);

    const formattedTime = `${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    setWorkingHours(formattedTime);

    // Save immediately:
    handleConfirm(id, 'P', punchedInTime, punchedOutDate);
  };


  useEffect(() => {
    if (hasPunchedIn && punchedInTime instanceof Date) {
      // Ensure it's a Date object
      const intervalId = setInterval(() => {
        const now = new Date();

        // If user selects slot, use that instead of the current time
        const punchedInDateTime = new Date(punchedInTime);

        const diffInMs = now.getTime() - punchedInDateTime.getTime(); // Use .getTime() for accurate comparison

        // Convert to hours, minutes, and seconds
        const hours = Math.floor(diffInMs / (1000 * 60 * 60));
        const minutes = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diffInMs % (1000 * 60)) / 1000);

        const formattedTime = `${String(hours).padStart(2, "0")}:${String(
          minutes
        ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

        setWorkingHours(formattedTime);

        // Calculate progress for a 12-hour max
        const totalHours = diffInMs / (1000 * 60 * 60);
        const progressValue = Math.min((totalHours / 12) * 100, 100);

      }, 1000);

      return () => clearInterval(intervalId);
    }
  }, [hasPunchedIn, punchedInTime]);

  // const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
  //   setTabValue(newValue); // Sets which tab is active
  //   setOpenToast(true);
  // };

  //  handle tab change..................

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue); // Sets which tab is active

    if (!locationAllowed && newValue === 0) {
      // Only show alert if user tries to go to "Present" tab and location is off
      setOpenToast(true);
    }
  };


  // Handling change in textarea
  const handleLeaveReasonChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setLeaveReason(event.target.value);
  };

  // Handling submit button click
  const handleSubmitLeave = () => {
    if (leaveReason.trim()) {
      setSubmittedLeaveReason(leaveReason);

      // Call handleConfirm and pass leaveReason explicitly
      handleConfirm(id, 'A', null, null, leaveReason);
    }
  };

  useEffect(() => {
    if (isPunchingIn && !hasPunchedIn && slot === "") {
      const d = new Date();
      let hours = d.getHours();
      const minutes = d.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      const currentTime = `${hours}:${minutes} ${ampm}`;

      if (timeSlots.includes(currentTime)) {
        setSlot(currentTime); // Auto-select current time if available
      } else if (timeSlots.length > 0) {
        setSlot(timeSlots[0]); // Otherwise, select the first available slot
      }
    }
  }, [isPunchingIn, hasPunchedIn, timeSlots, slot]);

  const [showHelp, setShowHelp] = useState(false);

  const handleClick = () => {
    setShowHelp(!showHelp);
  };

  const [isAgreed, setIsAgreed] = useState(false);
  // const [openToast, setOpenToast] = useState(false);
  const handleUpdate = () => {
    if (isAgreed) {
      setOpenToast(true);
    }
  };





  const [openToast, setOpenToast] = useState(false);

  const fetchLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          setLatitude(lat);
          setLongitude(lon);
          setLocationAllowed(true);

          try {
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
            );

            const data = await response.json();

            const cityName = data.city || data.locality || "Unknown City";
            const state = data.principalSubdivision || "Unknown State";
            const countryName = data.countryName || "Unknown Country";

            setCity(cityName);
            setStateName(state);
            setCountry(countryName);
          } catch (err) {
     
          }
        },
        (error) => {
          if (error.code === error.PERMISSION_DENIED) {
            setLocationAllowed(false);
            setOpenToast(true);
          } else {
         
          }
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  useEffect(() => {
    fetchLocation();

    if (navigator.permissions) {
      navigator.permissions.query({ name: "geolocation" }).then((permissionStatus) => {
        // Listen for changes
        permissionStatus.onchange = () => {
          if (permissionStatus.state === "denied") {
            setLocationAllowed(false);
            setOpenToast(true);
          } else if (permissionStatus.state === "granted") {
            fetchLocation();
          }
        };
      });
    }
  }, []);




  return (
    <>
      <Snackbar
        open={openToast}
        autoHideDuration={3000}
        onClose={() => setOpenToast(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setOpenToast(false)} severity="error" sx={{ width: "100%" }}>
          Location access is required to use this website. Please enable it.
        </Alert>

      </Snackbar>
       <Snackbar
              open={successmessage}
              autoHideDuration={3000}
              onClose={() => setsuccessmessage(false)}
              anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
              <MuiAlert
                onClose={() => setsuccessmessage(false)}
                severity="success"
                sx={{ width: "100%" }}
              >
                {Message}
              </MuiAlert>
            </Snackbar>
      
      <Dialog
        open={isOpen}
        onClose={handleCloseAtt}
        aria-labelledby="modal-dialog-title"
        aria-describedby="modal-dialog-description"
        PaperProps={{
          sx: {
            width: { xs: "90%", md: "40%" },

          },
        }}

      >


        <Typography
          variant="h6"
          fontWeight="bold"
          marginTop={"5px"}
          fontSize={"20px"}
          mb={0}
          mt={2}
          pl={2}
          sx={{ border: "none" }}
        >
          Attendance{" "}
          <Box
            onClick={handleClick}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ml: { xs: "30px", sm: "-50px", lg: -16 },
              mb: 0,
              cursor: "pointer",
              marginTop: "-20px",
              mr: { xs: 1, sm: 2 },
            }}
          >
            <HelpOutlineOutlinedIcon
              sx={{
                width: "17px",
                color: "goldenrod",
                marginRight: { xs: "40px", md: "160px" }

              }}
              onClick={() => setIsUploadModalOpen(true)}
            />

            <OJTHelp
              isOpen={isUploadModalOpen}
              closeModal={() => setIsUploadModalOpen(false)}
            />

            <Typography variant="subtitle2" fontSize={"14px"}>
              {/* <a href={help.src} target="_blank" rel="noopener noreferrer">
              Help
              </a> */}
            </Typography>
          </Box>
        </Typography>
        <Box
          onClick={handleClose}
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            marginTop: "-30px",

            float: "right",

            padding: "2px",
            color: 'gray',
            marginLeft: { xs: "300px", md: "550px" },


            borderRadius: "50%", // Makes it circular
          }}
        >
          <CloseIcon sx={{ width: "15px", height: "15px" }} />
        </Box>

        <Box
          sx={{ display: "flex", alignItems: "center", pl: 2, mt: 1, mb: 0 }}
        >
          <CalendarMonthOutlinedIcon
            sx={{ width: "17px", marginRight: "4px", color: "goldenrod" }}
          />
          <Typography variant="subtitle2" fontSize={"14px"}>
            {date}
          </Typography>
        </Box>

        {!locationAllowed && (

          <Box sx={{ pl: 1, mt: 0, mb: 0, pr: 2 }}

          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                marginLeft: 0.7,
              }}
            >

              <LocationOffIcon sx={{ width: 25, height: 35, color: "#FF4D4D" }} />

              <Stack>

                <Typography
                  variant="body2"
                  sx={{
                    color: " #FF4D4D",
                    fontSize: { xs: "12px", sm: "14px", md: "14px", },
                  }}
                >
                  Location access is required for marking attendence.

                </Typography>
              </Stack>



            </Box>

          </Box>
        )}
        {attendencemarkdetail.map((item, id) => (
          <Box sx={{ pl: 1, mt: 1, mb: 0, pr: 2 }} key={id}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                marginTop: 3,
              }}
            >
              {/* Profile Avatar */}
              <Avatar
                sx={{ bgcolor: "#FFD700", width: 40, height: 40 }}
                alt="User Avatar"
              ></Avatar>

              {/* Text Content */}
              <Stack>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    fontSize: { xs: "11px", sm: "13px", md: "18px" }, // Adjust font size for mobile and other devices
                  }}
                >
                  {item.LastAttendanceDate?.split(",")[0]}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: "gray",
                    fontSize: { xs: "12px", sm: "14px", md: "14px" }, // Adjust font size for mobile and other devices
                  }}
                >
                  Last Attendance
                </Typography>
              </Stack>

              {/* Time Display */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column", // Change to column to stack items vertically
                  alignItems: "flex-end", // Aligns text to the right
                  marginLeft: "auto",
                  gap: 0.2,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: "gray",
                    fontWeight: "bold",
                    fontSize: { xs: "12px", sm: "14px", md: "14px" }, // Adjust font size for mobile and other devices
                  }}
                >
                  IN - OUT
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "gray",
                    fontSize: { xs: "12px", sm: "14px", md: "14px" }, // Adjust font size for mobile and other devices
                  }}
                >
                  <b>{item.InTime} - {item.OutTime}</b>

                </Typography>
              </Box>
            </Box>
          </Box>
        ))}

        <CardContent>



          <Box
            sx={{
              width: "100%",
              marginTop: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "4px 8px",
              borderRadius: 1,
              flexDirection: { xs: "column", sm: "row" }, // Responsive layout
              gap: { xs: 2, sm: 0 }, // Add gap for mobile
            }}
          >
            {/* Left Side: Icon & Text */}
            <Box display="flex" alignItems="center" sx={{ flex: 1, marginLeft: -3.5 }}>
              <Avatar
                variant="rounded"
                sx={{
                  bgcolor: "primary.main",
                  width: 40,
                  height: 40,
                  marginRight: "2px",
                }}
              >
                <MessageOutlinedIcon sx={{ width: 22, height: 22 }} />
              </Avatar>
              <Typography
                sx={{
                  fontWeight: "bold",
                  marginRight: "8px",
                  fontSize: { xs: "14px", sm: "14px", mt: 1 }, // Adjust font size for mobile
                }}
              >
                Attendance Type
              </Typography>
            </Box>

            {/* Right Side: Tabs */}
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              textColor="primary"
              indicatorColor="primary"
              TabIndicatorProps={{
                sx: { display: "none" },
              }}
              sx={{
                minHeight: "30px",
                flex: 1,
                justifyContent: { xs: "center", sm: "flex-end" }, // Center tabs on mobile
              }}
            >
              <Tab
                label="Present"
                // disabled={!!leaveReason}

                disabled={!!leaveReason || !!attendencemarkdetail?.[0]?.AttReason || !locationAllowed || hasPunchIn}


                sx={{
                  backgroundColor: tabValue === 0 ? "#E3F2FD" : "transparent",
                  border: "1px solid #D3D3D3",
                  borderTopLeftRadius: 4,
                  borderBottomLeftRadius: 4,
                  transition: "background-color 0.3s",
                  padding: "2px 8px",
                  minHeight: "30px",
                  height: "30px",
                  fontSize: { xs: "12px", sm: "14px" }, // Adjust font size for mobile
                  "&:not(:last-child)": { borderRight: "1px solid #D3D3D3" },
                }}
              />
              <Tab
                label="On Leave"
                // disabled={!!punchedInTime || !locationAllowed} // Disable when punched in
                disabled={!!punchedInTime || !locationAllowed || hasPunchIn}

                sx={{
                  backgroundColor: tabValue === 1 ? "#E0E0E0" : "transparent",
                  border: "1px solid #D3D3D3",
                  borderTopRightRadius: 4,
                  borderBottomRightRadius: 4,
                  transition: "background-color 0.3s",
                  padding: "2px 8px",
                  minHeight: "30px",
                  height: "30px",
                  fontSize: { xs: "12px", sm: "14px" }, // Adjust font size for mobile
                }}
              />
              <Tab
                key=""
                label=""
                value=""
                sx={{
                  visibility: "hidden", // Keeps it in the DOM without being visible
                  height: 0, // Collapses the height to prevent space
                  minHeight: 0,
                  padding: 0,
                  position: "absolute",
                }}
              />
            </Tabs>
          </Box>


          {(hasPunchedIn || punchedOutTime  || tabValue === 0) && (
            <>
              {!punchedOutTime && (
                <div>
                  <Typography
                    variant="body1"
                    align="center"
                    mb={2}
                    mt={2}
                    sx={{ fontSize: { xs: "14px", sm: "16px" } }} // Adjust font size for mobile
                  >
                    Select Timing
                  </Typography>
                  <FormControl
                    sx={{
                      width: { xs: "100%", sm: "60%" }, // Full width for mobile
                      marginBottom: { xs: 2, sm: 0 }, // Add margin for mobile
                    }}
                  >
                    <InputLabel id="demo-simple-select-label">
                      {time || "Current Time"}
                    </InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      // value={slot} // Set default time when punching out
                      label="Slot"
                      onChange={handleChange}
                    >
                      {(isPunchingIn ? timeSlots : timeOutSlots).map((time, index) => (
                        <MenuItem key={index} value={time}>
                          {time}
                        </MenuItem>
                      ))}
                    </Select>

                  </FormControl>

                  <Button
                    disabled={!locationAllowed}
                    variant="contained"
                    color="warning"
                    size="medium"
                    sx={{
                      borderRadius: 0,
                      backgroundColor: "#F76542",
                      marginTop: "2px",
                      marginLeft: { xs: "", sm: "13px" },
                      width: { xs: "100%", sm: "30%" }, // Full width for mobile
                    }}
                    onClick={hasPunchedIn ? handlePunchOut : handlePunchIn}
                  >
                    {hasPunchedIn ? "Punch Out" : "Punch In"}
                  </Button>
                </div>
              )}
              <br />
              {/* {punchedInTime && ( */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" }, // Responsive layout
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "100%",
                  marginBottom: 0,
                  padding: 1,
                  gap: { xs: 2, sm: 0 }, // Add gap for mobile
                }}
              >
                {/* Punch In */}
                <Box
                  sx={{ textAlign: "center", flex: 1, cursor: "pointer" }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      fontSize: { xs: "14px", sm: "16px" },
                    }}
                  >
                    <UpdateIcon fontSize="small" sx={{ color: "red" }} />
                    <br />
                    {/* {formattedPunchedIn ? formattedPunchedIn : "Not Checked In"} */}



                    {/* {attendencemarkdetail[0].InTime} */}



                    {punchedInTime
                      ? punchedInTime.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })
                      : attendencemarkdetail[0].InTime || "N/A"}







                  </Typography>

                  <Typography
                    sx={{ fontSize: { xs: "12px", sm: "14px" } }}

                  //  onClick={() => handleConfirm(id,"P")} 
                  >
                    Punch In
                  </Typography>
                </Box>

                <Divider
                  orientation="horizontal"
                  flexItem
                  sx={{
                    marginY: 2,
                    display: { xs: "block", sm: "none" }, // Show divider for mobile
                  }}
                />
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    marginX: 2,
                    display: { xs: "none", sm: "block" }, // Show divider for desktop
                  }}
                />
                <div onClick={handleClose}>
                  {/* Punch Out */}
                  <Box sx={{ textAlign: "center", flex: 1 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: "bold",
                        fontSize: { xs: "14px", sm: "16px" }, // Adjust font size for mobile
                      }}
                    >
                      <UpdateDisabledIcon
                        fontSize="small"
                        sx={{ color: "green" }}
                      />{" "}
                      <br />
                      {/* {formattedPunchedOut
                        ? formattedPunchedOut
                        : "Not Checked In"} */}


                      {/* {attendencemarkdetail[0].OutTime} */}


                      {/* {punchedOutTime
                        ? punchedOutTime instanceof Date
                          ? punchedOutTime.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })
                          : attendencemarkdetail[0].OutTime || "N/A"
                        : attendencemarkdetail[0].OutTime || "N/A"} */}



                      {punchedOutTime
                        ? punchedOutTime.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })
                        : attendencemarkdetail[0].OutTime || "N/A"}





                    </Typography>
                    <Typography
                      sx={{ fontSize: { xs: "12px", sm: "14px" } }} // Adjust font size for mobile
                    >
                      Punch Out
                    </Typography>
                  </Box>
                </div>

                <Divider
                  orientation="horizontal"
                  flexItem
                  sx={{
                    marginY: 2,
                    display: { xs: "block", sm: "none" }, // Show divider for mobile
                  }}
                />
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    marginX: 2,
                    display: { xs: "none", sm: "block" }, // Show divider for desktop
                  }}
                />

                {/* Working Hours */}
                <Box sx={{ textAlign: "center", flex: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      fontSize: { xs: "14px", sm: "16px" }, // Adjust font size for mobile
                    }}
                  >
                    <WatchLaterOutlinedIcon
                      fontSize="small"
                      sx={{ color: "goldenrod" }}
                    />{" "}
                    <br /> {workingHours}
                  </Typography>
                  <Typography sx={{ fontSize: { xs: "12px", sm: "14px" } }}>
                    Total Hours
                  </Typography>
                </Box>
              </Box>
              {/*  )} */}
            </>
          )}
        </CardContent>

        { (submittedLeaveReason || tabValue === 1 ) && (
          // <div style={{ marginTop: "4px", textAlign: "center", padding: 5 }}>
          //   <Typography
          //     variant="h6"
          //     sx={{ fontWeight: "bold", marginBottom: 1 }}
          //   >
          //     Reason for Leave
          //   </Typography>

          //   {submittedLeaveReason ? (
          //     // Show the submitted reason as plain text
          //     <div
          //       style={{
          //         padding: "12px",
          //         marginTop: "10px",
          //         borderRadius: "8px",
          //         border: "1px solid #B0BEC5",
          //         backgroundColor: "#FAFAFA",
          //         textAlign: "left",

          //       }}
          //     >
          //       <Typography variant="body2" sx={{ color: "gray" }}>
          //         <strong> Leave Reason:</strong> {submittedLeaveReason}
          //       </Typography>
          //     </div>
          //   ) : (
          //     // Show the textarea when no reason has been submitted
          //     <>
          //       <textarea
          //         value={leaveReason}
          //         onChange={handleLeaveReasonChange}
          //         rows={5}
          //         cols={30}
          //         placeholder="Please describe your reason for leave..."
          //         style={{
          //           width: "90%",
          //           padding: "12px",
          //           marginTop: "10px",
          //           borderRadius: "8px",
          //           border: "1px solid #B0BEC5",
          //           backgroundColor: "#F5F5F5",
          //           resize: "none",
          //           fontFamily: "Arial, sans-serif",
          //           fontSize: "14px",
          //           outlineColor: "#42A5F5",
          //           transition: "border-color 0.3s, background-color 0.3s",
          //           color: 'black'
          //         }}
          //       />
          //       <Button
          //         variant="contained"
          //         color="primary"
          //         onClick={() => {
          //           handleSubmitLeave();
          //           // handleConfirm(id, 'A');
          //         }}
          //         sx={{
          //           marginTop: "15px",
          //           backgroundColor: "#42A5F5",
          //           "&:hover": { backgroundColor: "#1E88E5" },
          //           borderRadius: 0,
          //         }}

          //       >
          //         Submit
          //       </Button>
          //       <br />
          //     </>
          //   )}
          // </div>

          <div style={{ marginTop: "4px", textAlign: "center", padding: 5 }}>
  <Typography
    variant="h6"
    sx={{ fontWeight: "bold", marginBottom: 1 }}
  >
    Reason for Leave
  </Typography>

  {submittedLeaveReason ? (
    // ✅ Show submitted reason from API
    <div
      style={{
        padding: "12px",
        marginTop: "10px",
        borderRadius: "8px",
        border: "1px solid #B0BEC5",
        backgroundColor: "#FAFAFA",
        textAlign: "left",
      }}
    >
      <Typography variant="body2" sx={{ color: "gray" }}>
        <strong>Leave Reason:</strong> {submittedLeaveReason}
      </Typography>
    </div>
  ) : (
    // 📝 Allow user to submit reason if not already submitted
    <>
      <textarea
        value={leaveReason}
        onChange={handleLeaveReasonChange}
        rows={5}
        cols={30}
        placeholder="Please describe your reason for leave..."
        style={{
          width: "90%",
          padding: "12px",
          marginTop: "10px",
          borderRadius: "8px",
          border: "1px solid #B0BEC5",
          backgroundColor: "#F5F5F5",
          resize: "none",
          fontFamily: "Arial, sans-serif",
          fontSize: "14px",
          outlineColor: "#42A5F5",
          transition: "border-color 0.3s, background-color 0.3s",
          color: "black",
        }}
      />
      <Button
        variant="contained"
        color="primary"
        onClick={() => {
          handleSubmitLeave();
        }}
        sx={{
          marginTop: "15px",
          backgroundColor: "#42A5F5",
          "&:hover": { backgroundColor: "#1E88E5" },
          borderRadius: 0,
        }}
      >
        Submit
      </Button>
    </>
  )}
</div>

        )}
      </Dialog>

    </>
  );
};

export default AttendanceCard;









