"use client";
import React, { useState } from "react";
import {
  Dialog,
  Box,
  IconButton,
  TextField,
  Stack,
  Typography
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface ExemptionreasonProps {
  isOpen: boolean;
  closeModal: (data?: boolean) => void;
    setDate: (value: string) => void;
  setReason: (value: string) => void;
     rowKey?: any;
  
}

const Exemptionreason: React.FC<ExemptionreasonProps> = ({ isOpen, closeModal, setDate,setReason}) => {
   const [toDate, setToDate] = useState("");
   const [exemptionreason, setexemptionreason] = useState("");
  const handleClose = () => {
    closeModal(false);
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      scroll="paper"
      fullWidth
      maxWidth="lg"
      PaperProps={{
        sx: {
          width: { xs: "90%", md: "25%" },
          height: { md: "25%" },
          position: "relative", // Needed for absolute positioning
        },
      }}
    >
      <IconButton
        onClick={handleClose}
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          color: "black",
          height:"1px"
        }}
      >
        <CloseIcon />
      </IconButton>
 <Stack
  direction="column"
  spacing={2} 
  sx={{
    width: "100%",
    mt: "30px",
  }}
>
<Box sx={{display:"flex",gap:"5",alignItems:"center"}}>  <Typography sx={{ml:"10px"}}>Exemption Date :</Typography>
  <TextField
    variant="outlined"
    size="small"
    type="date"
   onChange={(e) => setDate(e.target.value)}

    sx={{
      width: "150px",
      "& .MuiInputBase-root": {
        fontSize: "13px",
    m:"5px"
      },
    }}
    InputLabelProps={{ shrink: true }}
  />
</Box>
<Box sx={{display:"flex",gap:"5",alignItems:"center"}}>  <Typography sx={{ml:"10px"}}>Exemption Reason :</Typography>
  <TextField
    fullWidth
    label="Reason for exemption"
    variant="outlined"
    name="LeaveReason"
    onChange={(e) => setReason(e.target.value)}
    sx={{p:"10px"}}
  />
  </Box>
</Stack>

    </Dialog>
  );
};

export default Exemptionreason;


















// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Typography,
//   Paper,
//   Stack,
//   Box,
//   Card,
//   useMediaQuery,
//   Checkbox,
//   TextField,
//   Button,
//   Tooltip,
//   Switch,
//   Collapse,
//   Divider,
// } from "@mui/material";
// import { Icon } from "@iconify/react";
// import { useTheme } from "@mui/material/styles";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { GetOJTDocMonths } from "@/app/actions/OJTDashboard/OJTDocumentMonths";
// import Exemptionreason from "./Uploaddocuments";

// interface DocumentDetailProps {
//   show?: boolean;
//   request: any;
//   onMonthSelect?: (month: number, year: number) => void;
// }

// const Documentdetail: React.FC<DocumentDetailProps> = ({ show = true, request }) => {
//   const [isModalOpenInfo, setIsModalOpenInfo] = useState(false);
//   const [salaryamount, setsalaryamount] = useState("");
//   const [exemptionChecked, setExemptionChecked] = useState<{ [key: string]: boolean }>({});
//   const [modeChecked, setModeChecked] = useState<{ [key: string]: boolean }>({});
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [exemptionReason, setExemptionReason] = useState<string | null>(null);
//   const [salaryslip, setSalarySlip] = useState<File | any>(null);
//   const [bankstatement, setBankStatement] = useState<File | any>(null);
//   const [monthlyreport, setMonthlyReport] = useState<File | any>(null);
//   const [attendance, setCompanyAttendance] = useState<File | any>(null);
//   const [supportdoc, setSupportingDocument] = useState<File | any>(null);
//   const [expandedRow, setExpandedRow] = useState<number | null>(null);

//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   const expandrow = (index: number) => {
//     if (isMobile) {
//       setExpandedRow(expandedRow === index ? null : index);
//     }
//   };

//   const handleModalClose = () => {
//     setIsModalOpenInfo(false);
//   };

//   // fetch API
//   const [loading, setLoading] = useState<boolean>(true);
//   const isDataFetched = useRef(false);
//   const [error, setError] = useState<string | null>(null);
//   const { data: session } = useSession();
//   const [months, setmonths] = useState<any[]>([]);

//   useEffect(() => {
//     const fetchPlacementData = async () => {
//       if (!request || isDataFetched.current) return;

//       try {
//         setLoading(true);
//         setError(null);

//         const reqId = {
//           Id: request,
//           Mnth: null,
//           Year: null,
//         };

//         if (!session?.user?.token) {
//           throw new Error("Session or token is missing");
//         }

//         const splitValue = session.user.token.split("NEXT2121ANG");
//         const credentialsJson = JSON.stringify(reqId);
//         const { Data } = encryptData(credentialsJson, splitValue[1]);

//         const response = await GetOJTDocMonths(Data);
//         if (response.status === "success") {
//           const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
//           const parsedData = JSON.parse(decryptedData);
//           setmonths(parsedData);
//           console.log("all month detail", parsedData);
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
//   }, [request, session]);

//   return (
//     show && (
//       <Card sx={{ mt: "-9px" }}>
//         <Box sx={{ padding: 2, width: "100%" }}>
//           <Stack
//             direction={{ xs: "column", sm: "row" }}
//             justifyContent="space-between"
//             alignItems={{ xs: "flex-start", sm: "center" }}
//             spacing={2}
//             mb={2}
//           >
//             <Box display="flex" flexDirection="column">
//               <Typography variant="h6" sx={{ fontWeight: "bold" }}>
//                 All Doc's
//               </Typography>
//             </Box>
//           </Stack>

//           <Box sx={{ width: "100%", overflowX: "auto", mt: 2 }}>
//             <TableContainer component={Paper} sx={{ width: "100%", minWidth: 600, margin: "auto" }}>
//               <Table stickyHeader>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell><b>Month (Year)</b></TableCell>
//                     {!isMobile && <TableCell><b>Mode (Is online)</b></TableCell>}
//                     {!isMobile && <TableCell><b>Exemption</b></TableCell>}
//                     {!isMobile && <TableCell><b>Salary Slip</b></TableCell>}
//                     {!isMobile && <TableCell><b>Bank Statement</b></TableCell>}
//                     {!isMobile && <TableCell><b>Monthly Report</b></TableCell>}
//                     {!isMobile && <TableCell><b>Company Attendance</b></TableCell>}
//                     {!isMobile && <TableCell><b>Supporting Document</b></TableCell>}
//                     {!isMobile && <TableCell><b>Stipend Amount</b></TableCell>}
//                     {!isMobile && <TableCell><b>Action</b></TableCell>}
//                   </TableRow>
//                 </TableHead>

//                 <TableBody>
//                   {months.map((monthitem, index) => {
//                     const rowKey = `${monthitem.Salarymonth}-${monthitem.Salaryyear}`;
//                     const isOnline = !!modeChecked[rowKey];
//                     const isExemptionActive = exemptionChecked[rowKey] && !!selectedDate && !!exemptionReason;

//                     const disableBankAndSalary = !isOnline || isExemptionActive;
//                     const disableSupportingDoc = isOnline || isExemptionActive;

//                     return (
//                       <React.Fragment key={index}>
//                         <TableRow
//                           hover
//                           sx={{ cursor: isMobile ? "pointer" : "default" }}
//                           onClick={() => expandrow(index)}
//                         >
//                           <TableCell>{monthitem.Salarymonth} {monthitem.Salaryyear}</TableCell>

//                           {!isMobile && (
//                             <>
//                               <TableCell>
//                                 <Switch
//                                   checked={isOnline}
//                                   onChange={(event) =>
//                                     setModeChecked((prev) => ({
//                                       ...prev,
//                                       [rowKey]: event.target.checked,
//                                     }))
//                                   }
//                                   color="primary"
//                                 />
//                                 <Typography variant="caption" sx={{ ml: 1 }}>
//                                   {isOnline ? "Online" : "Offline"}
//                                 </Typography>
//                               </TableCell>
//                               <TableCell>
//                                 <Checkbox
//                                   onChange={(event) => {
//                                     const checked = event.target.checked;
//                                     setExemptionChecked((prev) => ({
//                                       ...prev,
//                                       [rowKey]: checked,
//                                     }));
//                                     setIsModalOpenInfo(checked);
//                                   }}
//                                   checked={!!exemptionChecked[rowKey]}
//                                 />
//                                 {exemptionChecked[rowKey] && (selectedDate || exemptionReason) && (
//                                   <Box sx={{ mt: 1, p: 1 }}>
//                                     {selectedDate && (
//                                       <Typography variant="body2"><b>Date:</b> {selectedDate}</Typography>
//                                     )}
//                                     {exemptionReason && (
//                                       <Typography variant="body2" sx={{ mt: 0.5 }}>
//                                         <b>Reason:</b> {exemptionReason}
//                                       </Typography>
//                                     )}
//                                   </Box>
//                                 )}
//                               </TableCell>
//                               {/* Remaining desktop columns as in your original code */}
//                               {/* ... */}
//                             </>
//                           )}
//                         </TableRow>

//                         {isMobile && (
//                           <TableRow>
//                             <TableCell colSpan={12} sx={{ p: 0 }}>
//                               <Collapse in={expandedRow === index} timeout="auto" unmountOnExit>
//                                 <Box sx={{ p: 2, backgroundColor: "#fafafa", borderRadius: 2 }}>
//                                   <Stack spacing={2}>
//                                     <Stack direction="row" alignItems="center" justifyContent="space-between">
//                                       <Typography variant="subtitle2">Mode (Is online)</Typography>
//                                       <Switch
//                                         checked={isOnline}
//                                         onChange={(event) =>
//                                           setModeChecked((prev) => ({
//                                             ...prev,
//                                             [rowKey]: event.target.checked,
//                                           }))
//                                         }
//                                         color="primary"
//                                       />
//                                     </Stack>

//                                     <Divider />

//                                     <Stack>
//                                       <Typography variant="subtitle2">Exemption</Typography>
//                                       <Checkbox
//                                         onChange={(event) => {
//                                           const checked = event.target.checked;
//                                           setExemptionChecked((prev) => ({
//                                             ...prev,
//                                             [rowKey]: checked,
//                                           }));
//                                           setIsModalOpenInfo(checked);
//                                         }}
//                                         checked={!!exemptionChecked[rowKey]}
//                                       />
//                                       {exemptionChecked[rowKey] && (selectedDate || exemptionReason) && (
//                                         <Box sx={{ mt: 1 }}>
//                                           {selectedDate && <Typography variant="body2"><b>Date:</b> {selectedDate}</Typography>}
//                                           {exemptionReason && <Typography variant="body2"><b>Reason:</b> {exemptionReason}</Typography>}
//                                         </Box>
//                                       )}
//                                     </Stack>

//                                     <Divider />

//                                     {/* Salary Slip */}
//                                     {monthitem.EnableSalarySlipFile === 1 && (
//                                       <Stack>
//                                         <Typography variant="subtitle2">Salary Slip</Typography>
//                                         <label style={{ cursor: disableBankAndSalary ? "not-allowed" : "pointer" }}>
//                                           <Icon icon="line-md:upload-loop" height={22} />
//                                           <input
//                                             type="file"
//                                             hidden
//                                             disabled={disableBankAndSalary}
//                                             onChange={(e) => {
//                                               const file = e.target.files?.[0];
//                                               if (file) setSalarySlip(file);
//                                             }}
//                                           />
//                                         </label>
//                                         {salaryslip && (
//                                           <Typography variant="caption">
//                                             {typeof salaryslip === "string"
//                                               ? salaryslip.split("/").pop()
//                                               : salaryslip.name}
//                                           </Typography>
//                                         )}
//                                       </Stack>
//                                     )}

//                                     {/* Repeat for Bank Statement, Monthly Report, Attendance, Supporting Document */}

//                                     <Divider />

//                                     <Stack>
//                                       <Typography variant="subtitle2">Stipend Amount</Typography>
//                                       <TextField
//                                         fullWidth
//                                         value={salaryamount}
//                                         onChange={(e) => setsalaryamount(e.target.value)}
//                                       />
//                                     </Stack>

//                                     <Button variant="contained" fullWidth>Submit</Button>
//                                   </Stack>
//                                 </Box>
//                               </Collapse>
//                             </TableCell>
//                           </TableRow>
//                         )}
//                       </React.Fragment>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           </Box>
//         </Box>

//         <Exemptionreason
//           isOpen={isModalOpenInfo}
//           closeModal={handleModalClose}
//           setDate={setSelectedDate}
//           setReason={setExemptionReason}
//         />
//       </Card>
//     )
//   );
// };

// export default Documentdetail;
