//  first apporach

"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Paper,
  Stack,
  Box,
  Card,
  Collapse,
  useMediaQuery,
  Link,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { useTheme } from "@mui/material/styles";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { GetOJTDocMonths } from "@/app/actions/OJTDashboard/OJTDocumentMonths";

interface DocumentDetailProps {
  show?: boolean;
  request: any;
  onMonthSelect?: (month: number, year: number) => void;
  onOpenOJTUpload: () => void;
}

const Documentdetail: React.FC<DocumentDetailProps> = ({
  show = true,
  request,
  onMonthSelect,
   onOpenOJTUpload
}) => {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const isDataFetched = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();
  const [AllDocuments, SetAllDocuments] = useState<any[]>([]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const fetchPlacementData = async () => {
      if (!request || isDataFetched.current) return;

      try {
        setLoading(true);
        setError(null);

        const reqId = {
          Id: request,
          Mnth: null,
          Year: null,
        };

        if (!session?.user?.token) {
          throw new Error("Session or token is missing");
        }

        const splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(reqId);
        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const response = await GetOJTDocMonths(Data);
        if (response.status === "success") {
          const apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          SetAllDocuments(parsedData);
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
  }, [request, session]);

  const handleRowClick = (index: number, month: number, year: number) => {
    if (isMobile) {
      setExpandedRow(expandedRow === index ? null : index);
    }
    onMonthSelect?.(month, year);
  };

  const expandrow = (index: number) => {
    if (isMobile) {
      setExpandedRow(expandedRow === index ? null : index);
    }
  };

  // Updated renderIcon to make it clickable
  const renderIcon = (
    file?: string,
    month?: number,
    year?: number,
    index?: number
  ) => {
    const handleIconClick = (e: React.MouseEvent) => {
      e.stopPropagation(); // Prevent row expansion
      if (month !== undefined && year !== undefined && index !== undefined) {
        handleRowClick(index, month, year);
      }
    };

    return (
      <Icon
        icon={file && file !== "" ? "mdi:check-circle" : "line-md:upload-loop"}
        color={file && file !== "" ? "green" : "gray"}
        width={22}
        style={{ cursor: "pointer" }}
        onClick={handleIconClick}
      />
    );
  };

  return (
    show && (
      <Card sx={{ mt: "-9px" }}>
        <Box sx={{ padding: 2, width: "100%" }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2}
            // mb={2}
          >
            <Box display="flex" flexDirection="column">
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                View all doc's
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ width: "100%", overflowX: "auto", mt: 2 }}>
            <TableContainer
              component={Paper}
              sx={{ width: "100%", minWidth: 600, margin: "auto" }}
            >
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <b>Month (Year)</b>
                    </TableCell>
                    {!isMobile && (
                      <>
                        <TableCell>
                          <b>Exemption</b>
                        </TableCell>
                        <TableCell>
                          <b>Salary Slip</b>
                        </TableCell>
                        <TableCell>
                          <b>Bank Statement</b>
                        </TableCell>
                        <TableCell>
                          <b>Company Attendance</b>
                        </TableCell>
                        <TableCell>
                          <b>Monthly Report</b>
                        </TableCell>
                        <TableCell>
                          <b>Action</b>
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {AllDocuments.map((doc, index) => (
                    <React.Fragment key={index}>
                      <TableRow
                        hover
                        sx={{ cursor: "pointer" }}
                        onClick={() => expandrow(index)}
                      >
                        <TableCell>
                          {doc.Salarymonth} {doc.Salaryyear}
                        </TableCell>
                        {!isMobile && (
                          <>
                            <TableCell>{doc.IsExemption}</TableCell>
                            <TableCell>
                              {renderIcon(
                                doc.SalarySlipFile,
                                doc.Salarymonth,
                                doc.Salaryyear,
                                index
                              )}
                            </TableCell>
                            <TableCell>
                              {renderIcon(
                                doc.BankStatement,
                                doc.Salarymonth,
                                doc.Salaryyear,
                                index
                              )}
                            </TableCell>
                            <TableCell>
                              {renderIcon(
                                doc.CompanyattendanceFile,
                                doc.Salarymonth,
                                doc.Salaryyear,
                                index
                              )}
                            </TableCell>
                            <TableCell>
                              {renderIcon(
                                doc.MonthlyReport,
                                doc.Salarymonth,
                                doc.Salaryyear,
                                index
                              )}
                            </TableCell>
                            <TableCell>
                              <Link
                                onClick={() =>
                                  handleRowClick(
                                    index,
                                    doc.Salarymonth,
                                    doc.Salaryyear
                                  )
                                }
                                sx={{
                                  color: "blue",
                                  textDecoration: "none",
                                  cursor: "pointer",
                                }}
                              >
                                Click
                              </Link>
                            </TableCell>
                          </>
                        )}
                      </TableRow>

                      {isMobile && (
                        <TableRow>
                          <TableCell colSpan={6} sx={{ p: 0 }}>
                            <Collapse
                              in={expandedRow === index}
                              timeout="auto"
                              unmountOnExit
                            >
                              <Box sx={{ p: 2, backgroundColor: "#f9f9f9" }}>
                                <Typography>
                                  <b>Exemption:</b> {doc.IsExemption}
                                </Typography>
                                <Typography>
                                  <b>Salary Slip:</b>{" "}
                                  {renderIcon(
                                    doc.SalarySlipFile,
                                    doc.Salarymonth,
                                    doc.Salaryyear,
                                    index
                                  )}
                                </Typography>
                                <Typography>
                                  <b>Bank Statement:</b>{" "}
                                  {renderIcon(
                                    doc.BankStatement,
                                    doc.Salarymonth,
                                    doc.Salaryyear,
                                    index
                                  )}
                                </Typography>
                                <Typography>
                                  <b>Company Attendance:</b>{" "}
                                  {renderIcon(
                                    doc.CompanyattendanceFile,
                                    doc.Salarymonth,
                                    doc.Salaryyear,
                                    index
                                  )}
                                </Typography>
                                <Typography>
                                  <b>Monthly Report:</b>{" "}
                                  {renderIcon(
                                    doc.MonthlyReport,
                                    doc.Salarymonth,
                                    doc.Salaryyear,
                                    index
                                  )}
                                </Typography>
                                <Link
                                  onClick={() =>
                                    handleRowClick(
                                      index,
                                      doc.Salarymonth,
                                      doc.Salaryyear
                                    )
                                  }
                                  sx={{
                                    color: "blue",
                                    textDecoration: "none",
                                    cursor: "pointer",
                                  }}
                                >
                                  Click
                                </Link>
                              </Box>
                            </Collapse>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Card>
    )
  );
};

export default Documentdetail;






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
//   Snackbar,
//   Alert,
// } from "@mui/material";
// import { Icon } from "@iconify/react";
// import { useTheme } from "@mui/material/styles";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { GetOJTDocMonths } from "@/app/actions/OJTDashboard/OJTDocumentMonths";
// import Exemptionreason from "./Uploaddocuments";
// import { uploadDocument } from "@/app/actions/OJTDashboard/OJTUploadDocument";
// import { useSelector } from "@/store/hooks";
// import { ProfileState } from "@/store/store";

// interface DocumentDetailProps {
//   show?: boolean;
//   request: any;
//   onMonthSelect?: (month: number, year: number) => void;
//   rowKey: any
// }

// const Documentdetail: React.FC<DocumentDetailProps> = ({ show = true, request }) => {
//   const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, }[] };
//   const [isModalOpenInfo, setIsModalOpenInfo] = useState(false);
//   // const [salaryamount, setsalaryamount] = useState("");
//   const [salaryAmounts, setSalaryAmounts] = useState<{ [key: string]: string }>({});
//   // const [isChecked, setIsChecked] = useState(false); // Global Exemption checkbox
//   const [exemptionChecked, setExemptionChecked] = useState<{ [key: string]: boolean }>({});
//   const [modeChecked, setModeChecked] = useState<{ [key: string]: boolean }>({}); // Row-wise switch state
//   // const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   // const [exemptionReason, setExemptionReason] = useState<string | null>(null);
//   const [selectedDate, setSelectedDate] = useState<{ [key: string]: string }>({});
//   const [exemptionReason, setExemptionReason] = useState<{ [key: string]: string }>({});

//   const [salaryslip, setSalarySlip] = useState<File | any>(null);
//   const [bankstatement, setBankStatement] = useState<File | any>(null);
//   const [monthlyreport, setMonthlyReport] = useState<File | any>(null);
//   const [attendance, setCompanyAttendance] = useState<File | any>(null);
//   const [supportdoc, setSupportingDocument] = useState<File | any>(null);
//   const [expandedRow, setExpandedRow] = useState<number | null>(null);
//   const [Message, setMessage] = useState<any>("");
//   const [activeRowKey, setActiveRowKey] = useState<string | null>(null);
//   const [ErroropenToast, setErrorOpenToast] = useState(false);
//   const [filesizeopenToast, setfilesizeOpenToast] = useState(false);


//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   const expandrow = (index: number) => {
//     if (isMobile) {
//       setExpandedRow(expandedRow === index ? null : index);
//     }
//   };;

//   const handleModalClose = () => {
//     setIsModalOpenInfo(false);
//   };







//   // fetch api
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
//         // console.log("id is",reqId)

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
//           console.log("alll month detail", parsedData)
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





//   const handleConfirm = async (request: any, monthitem: any) => {
//     const rowKey = `${monthitem.Salarymonth}-${monthitem.Salaryyear}`;
//     // console.log("DDDDD", { request, monthitem });

//     const formfields = {
//       ...(monthitem.ActionRequired === "Updation" && { ID: monthitem.id?.toString() }),
//       ApplicationId: request?.toString(),
//       SalaryMonth: monthitem.Salarymonth?.toString(),
//       Stipend: salaryAmounts?.[rowKey]?.toString(),
//       SalaryMode: modeChecked?.[rowKey].toString() ? "Online" : "Offline",
//       ActionReq: monthitem.ActionRequired?.toString(),
//       Exemption: exemptionChecked?.[rowKey] ? "1" : "0",
//       SalarySlipYear: monthitem.Salaryyear?.toString(),
//       LoginName: profilee.profileData?.[0]?.registerationNumber?.toString(),
//       ExemptionReason: exemptionReason?.[rowKey].toString(),
//       ExemptLastDate: selectedDate?.[rowKey].toString()
//     };

//     console.log("form dta", formfields)



//     if (!session || !session.user || !session.user.token) {
//       throw new Error("Session or token is missing");
//     }





//     let splitValue = session.user.token.split("NEXT2121ANG");
//     const credentialsJson = JSON.stringify(formfields);


//     const { Data } = encryptData(credentialsJson, splitValue[1]);
//     const response1 = await uploadDocument(Data, salaryslip, bankstatement, monthlyreport, attendance, supportdoc);
//     console.log("data submitted", response1)


//     const decryptedData = decryptDataforResponse(response1.apiResponse.data, splitValue[1]);

//     const parsedData = JSON.parse(decryptedData);
//     //  console.log("data submitted",parsedData)


//     if (Array.isArray(parsedData) && parsedData[0]?.msg) {
//       setMessage(parsedData[0].msg);
//     } else if (parsedData.msg) {
//       setMessage(parsedData.msg);
//     } else {
//       setMessage("Unexpected response");
//     }

//     // setOpenToast(true);
//   };




//   const handleFileChange = (
//     e: React.ChangeEvent<HTMLInputElement>,
//     title: string
//   ) => {
//     const file = e.target.files?.[0] || null;

//     if (!file) return; // No file selected

//     // Validate file type
//     if (file.type !== "application/pdf") {
//       setErrorOpenToast(true); // Invalid file type
//       return;
//     }

//     // Validate file size (max 5 MB)
//     const fileSizeInMB = file.size / (1024 * 1024);
//     if (fileSizeInMB > 5) {
//       setfilesizeOpenToast(true); // File too large
//       return;
//     }

//     // Only set state if validation passes
//     switch (title) {
//       case "Salary Slip":
//         setSalarySlip(file);
//         break;
//       case "Bank Statement":
//         setBankStatement(file);
//         break;
//       case "Monthly Report":
//         setMonthlyReport(file);
//         break;
//       case "Company Attendance":
//         setCompanyAttendance(file);
//         break;
//       case "Supporting Document":
//         setSupportingDocument(file);
//         break;
//     }
//   };

//   const handleViewFile = (fileUrl: string) => {
//     if (!fileUrl) {
//       setErrorOpenToast(true); // Optional: show toast if no file is available
//       return;
//     }
//     // Ensure the URL is valid
//     const finalUrl = fileUrl.startsWith("http") ? fileUrl : `${process.env.NEXT_PUBLIC_BASE_URL}/${fileUrl}`;
//     window.open(finalUrl, "_blank", "noopener,noreferrer");
//   };


//   return (
//     <>
//       <Snackbar
//         open={ErroropenToast}
//         autoHideDuration={3000}
//         onClose={() => setErrorOpenToast(false)}
//         anchorOrigin={{ vertical: "top", horizontal: "center" }}
//       >
//         <Alert onClose={() => setErrorOpenToast(false)} severity="error" sx={{ width: "150%" }}>
//           Please choose a PDF file only.
//         </Alert>

//       </Snackbar>
//       <Snackbar
//         open={filesizeopenToast}
//         autoHideDuration={3000}
//         onClose={() => setfilesizeOpenToast(false)}
//         anchorOrigin={{ vertical: "top", horizontal: "center" }}
//       >
//         <Alert onClose={() => setErrorOpenToast(false)} severity="error" sx={{ width: "150%" }}>
//           file size should be not more than 5 Mb.
//         </Alert>

//       </Snackbar>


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
//                     {!isMobile && <TableCell><b>Mode of salary </b></TableCell>}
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
//                         <TableRow hover sx={{ cursor: "pointer" }} onClick={() => {
//                           if (isMobile) {
//                             setExpandedRow(expandedRow === index ? null : index);
//                           }
//                         }}>
//                           <TableCell>{monthitem.Salarymonth} {monthitem.Salaryyear}</TableCell>

//                           {!isMobile && (
//                             <TableCell>
//                               <Switch
//                                 checked={isOnline}
//                                 onChange={(event) =>
//                                   setModeChecked((prev) => ({
//                                     ...prev,
//                                     [rowKey]: event.target.checked,
//                                   }))
//                                 }
//                                 color="primary"
//                                 inputProps={{ 'aria-label': 'Mode (Is online)' }}
//                               />
//                               <Typography variant="caption" sx={{ ml: 1 }}>
//                                 {isOnline ? "Online" : "Offline"}
//                               </Typography>
//                             </TableCell>
//                           )}

//                           {!isMobile && (

//                             <TableCell sx={{ verticalAlign: "top" }}>
//                               <Switch
//                                 onChange={(event) => {
//                                   const checked = event.target.checked;
//                                   setExemptionChecked((prev) => ({
//                                     ...prev,
//                                     [rowKey]: checked,
//                                   }));
//                                   if (checked) setActiveRowKey(rowKey);
//                                   setIsModalOpenInfo(checked);
//                                 }}
//                                 checked={!!exemptionChecked[rowKey]}
//                               />

//                               {exemptionChecked[rowKey] && (selectedDate[rowKey] || exemptionReason[rowKey]) && (
//                                 <Box sx={{ mt: 1, p: 1 }}>
//                                   {selectedDate[rowKey] && (
//                                     <Typography variant="body2">
//                                       <b>Selected Date:</b> {selectedDate[rowKey]}
//                                     </Typography>
//                                   )}
//                                   {exemptionReason[rowKey] && (
//                                     <Typography variant="body2" sx={{ mt: 0.5 }}>
//                                       <b>Reason:</b> {exemptionReason[rowKey]}
//                                     </Typography>
//                                   )}
//                                 </Box>
//                               )}
//                             </TableCell>

//                           )}

//                           {!isMobile && (
//                             <>
//                               {/* Salary Slip */}
//                               <TableCell>
//                                 {monthitem.EnableSalarySlipFile === 1 ? (
//                                   <>
//                                     <label
//                                       style={{
//                                         display: "flex",
//                                         flexDirection: "column",
//                                         alignItems: "center",
//                                         width: "10px",
//                                         cursor: disableBankAndSalary ? "not-allowed" : "pointer",
//                                         opacity: disableBankAndSalary ? 0.5 : 1,
//                                       }}
//                                     >
//                                       <Icon icon="line-md:upload-loop" color="gray" height={22} />
//                                       <input
//                                         type="file"
//                                         hidden
//                                         disabled={disableBankAndSalary}
//                                         onChange={(e) => handleFileChange(e, "Salary Slip")}


//                                       />
//                                     </label>
//                                     {salaryslip && (
//                                       <Tooltip
//                                         title={
//                                           typeof salaryslip === "string"
//                                             ? salaryslip.split("/").pop()
//                                             : salaryslip?.name
//                                         }
//                                         arrow
//                                         placement="top"
//                                       >
//                                         <Typography
//                                           variant="caption"
//                                           sx={{
//                                             mt: 0.5,
//                                             textAlign: "center",
//                                             maxWidth: 120,
//                                             overflow: "hidden",
//                                             whiteSpace: "nowrap",
//                                             textOverflow: "ellipsis",
//                                             display: "block",
//                                           }}
//                                         >
//                                           {typeof salaryslip === "string"
//                                             ? salaryslip.split("/").pop()
//                                             : salaryslip?.name}
//                                         </Typography>
//                                       </Tooltip>
//                                     )}
//                                   </>
//                                 ) : (
//                                   <Icon
//                                     icon="mdi:check-circle"
//                                     color="green"
//                                     height={22}
//                                     style={{ cursor: "pointer" }}
//                                     onClick={() => handleViewFile(monthitem.SalarySlipFile)}
//                                   />



//                                 )}
//                               </TableCell>



//                               {/* Bank Statement */}
//                               <TableCell>
//                                 {monthitem.EnableBankStatement === 1 ? (
//                                   <>
//                                     <label
//                                       style={{
//                                         display: "flex",
//                                         flexDirection: "column",
//                                         alignItems: "center",
//                                         width: "10px",
//                                         cursor: disableBankAndSalary ? "not-allowed" : "pointer",
//                                         opacity: disableBankAndSalary ? 0.5 : 1,
//                                       }}
//                                     >
//                                       <Icon icon="line-md:upload-loop" color="gray" height={22} />
//                                       <input
//                                         type="file"
//                                         hidden
//                                         disabled={disableBankAndSalary}
//                                         onChange={(e) => handleFileChange(e, "Bank Statement")}
//                                       />
//                                     </label>
//                                     {bankstatement && (
//                                       <Tooltip
//                                         title={
//                                           typeof bankstatement === "string"
//                                             ? bankstatement.split("/").pop()
//                                             : bankstatement?.name
//                                         }
//                                         arrow
//                                         placement="top"
//                                       >
//                                         <Typography
//                                           variant="caption"
//                                           sx={{
//                                             mt: 0.5,
//                                             textAlign: "center",
//                                             maxWidth: 120,
//                                             overflow: "hidden",
//                                             whiteSpace: "nowrap",
//                                             textOverflow: "ellipsis",
//                                             display: "block",
//                                           }}
//                                         >
//                                           {typeof bankstatement === "string"
//                                             ? bankstatement.split("/").pop()
//                                             : bankstatement?.name}
//                                         </Typography>
//                                       </Tooltip>
//                                     )}
//                                   </>
//                                 ) : (
//                                   <Icon icon="mdi:check-circle" color="green" height={22}
//                                     onClick={() => handleViewFile(monthitem.BankStatement)}
//                                   />
//                                 )}
//                               </TableCell>

//                               {/* Monthly Report */}
//                               <TableCell>
//                                 {monthitem.EnableMonthlyReport === 1 ? (
//                                   <>
//                                     <label style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "10px" }}>
//                                       <Icon icon="line-md:upload-loop" color="gray" height={22} />
//                                       <input
//                                         type="file"
//                                         hidden
//                                         onChange={(e) => handleFileChange(e, "Monthly Report")}
//                                       />
//                                     </label>
//                                     {monthlyreport && (
//                                       <Tooltip
//                                         title={
//                                           typeof monthlyreport === "string"
//                                             ? monthlyreport.split("/").pop()
//                                             : monthlyreport?.name
//                                         }
//                                         arrow
//                                         placement="top"
//                                       >
//                                         <Typography
//                                           variant="caption"
//                                           sx={{
//                                             mt: 0.5,
//                                             textAlign: "center",
//                                             maxWidth: 120,
//                                             overflow: "hidden",
//                                             whiteSpace: "nowrap",
//                                             textOverflow: "ellipsis",
//                                             display: "block",
//                                           }}
//                                         >
//                                           {typeof monthlyreport === "string"
//                                             ? monthlyreport.split("/").pop()
//                                             : monthlyreport?.name}
//                                         </Typography>
//                                       </Tooltip>
//                                     )}
//                                   </>
//                                 ) : (
//                                   <Icon icon="mdi:check-circle" color="green" height={22}
//                                     onClick={() => handleViewFile(monthitem.MonthlyReport)}
//                                   />
//                                 )}
//                               </TableCell>

//                               {/* Company Attendance */}
//                               <TableCell>
//                                 {monthitem.EnableCompanyattendanceFile === 1 ? (
//                                   <>
//                                     <label style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "10px" }}>
//                                       <Icon icon="line-md:upload-loop" color="gray" height={22} />
//                                       <input
//                                         type="file"
//                                         hidden
//                                         onChange={(e) => handleFileChange(e, "Company Attendance")}
//                                       />
//                                     </label>
//                                     {attendance && (
//                                       <Tooltip
//                                         title={
//                                           typeof attendance === "string"
//                                             ? attendance.split("/").pop()
//                                             : attendance?.name
//                                         }
//                                         arrow
//                                         placement="top"
//                                       >
//                                         <Typography
//                                           variant="caption"
//                                           sx={{
//                                             mt: 0.5,
//                                             textAlign: "center",
//                                             maxWidth: 120,
//                                             overflow: "hidden",
//                                             whiteSpace: "nowrap",
//                                             textOverflow: "ellipsis",
//                                             display: "block",
//                                           }}
//                                         >
//                                           {typeof attendance === "string"
//                                             ? attendance.split("/").pop()
//                                             : attendance?.name}
//                                         </Typography>
//                                       </Tooltip>
//                                     )}
//                                   </>
//                                 ) : (
//                                   <Icon icon="mdi:check-circle" color="green" height={22}
//                                     onClick={() => handleViewFile(monthitem.CompanyattendanceFile)}
//                                   />
//                                 )}
//                               </TableCell>

//                               {/* Supporting Document */}
//                               <TableCell>
//                                 {monthitem.EnableSalarySlipFile === 1 ? (
//                                   <>
//                                     <label
//                                       style={{
//                                         display: "flex",
//                                         flexDirection: "column",
//                                         alignItems: "center",
//                                         width: "10px",
//                                         cursor: disableSupportingDoc ? "not-allowed" : "pointer",
//                                         opacity: disableSupportingDoc ? 0.5 : 1,
//                                       }}
//                                     >
//                                       <Icon icon="line-md:upload-loop" color="gray" height={22} />
//                                       <input
//                                         type="file"
//                                         hidden
//                                         disabled={disableSupportingDoc}
//                                         onChange={(e) => handleFileChange(e, "Supporting Document")}

//                                       />
//                                     </label>
//                                     {supportdoc && (
//                                       <Typography
//                                         variant="caption"
//                                         sx={{ mt: 0.5, textAlign: "center", wordBreak: "break-word" }}
//                                       >
//                                         {typeof supportdoc === "string"
//                                           ? supportdoc.split("/").pop()
//                                           : supportdoc.name}
//                                       </Typography>
//                                     )}
//                                   </>
//                                 ) : (
//                                   <Icon icon="mdi:check-circle" color="green" height={22}
//                                     onClick={() => handleViewFile(monthitem.SalarySlipFile)}
//                                   />
//                                 )}
//                               </TableCell>

//                               {/* Stipend Amount */}
//                               <TableCell>
//                                 <TextField
//                                   value={salaryAmounts[rowKey] || ""}
//                                   onChange={(e) =>
//                                     setSalaryAmounts((prev) => ({
//                                       ...prev,
//                                       [rowKey]: e.target.value,
//                                     }))
//                                   }
//                                   sx={{ width: { xs: "100%", sm: "auto" } }}
//                                 />

//                               </TableCell>

//                               {/* Action */}
//                               <TableCell>
//                                 <Button onClick={() => handleConfirm(request, monthitem)}>Submit</Button>
//                               </TableCell>
//                             </>
//                           )}
//                         </TableRow>
//                         {/* MOBILE EXPANDED ROW */}


//                         {isMobile && expandedRow === index && (
//                           <TableRow>
//                             <TableCell colSpan={10}>
//                               <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 2 }}>
//                                 {/* Mode of Salary */}
//                                 <Box>
//                                   <Typography variant="subtitle2">Mode of Salary</Typography>
//                                   <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
//                                     <Switch
//                                       checked={isOnline}
//                                       onChange={(event) =>
//                                         setModeChecked((prev) => ({
//                                           ...prev,
//                                           [rowKey]: event.target.checked,
//                                         }))
//                                       }
//                                       color="primary"
//                                     />
//                                     <Typography variant="caption" sx={{ ml: 1 }}>
//                                       {isOnline ? "Online" : "Offline"}
//                                     </Typography>
//                                   </Box>
//                                 </Box>

//                                 {/* Exemption */}
//                                 <Box>
//                                   <Typography variant="subtitle2">Exemption</Typography>
//                                   <Switch
//                                     onChange={(event) => {
//                                       const checked = event.target.checked;
//                                       setExemptionChecked((prev) => ({
//                                         ...prev,
//                                         [rowKey]: checked,
//                                       }));
//                                       if (checked) setActiveRowKey(rowKey);
//                                       setIsModalOpenInfo(checked);
//                                     }}
//                                     checked={!!exemptionChecked[rowKey]}
//                                   />

//                                   {exemptionChecked[rowKey] && (selectedDate[rowKey] || exemptionReason[rowKey]) && (
//                                     <Box sx={{ mt: 1, p: 1 }}>
//                                       {selectedDate[rowKey] && (
//                                         <Typography variant="body2">
//                                           <b>Selected Date:</b> {selectedDate[rowKey]}
//                                         </Typography>
//                                       )}
//                                       {exemptionReason[rowKey] && (
//                                         <Typography variant="body2" sx={{ mt: 0.5 }}>
//                                           <b>Reason:</b> {exemptionReason[rowKey]}
//                                         </Typography>
//                                       )}
//                                     </Box>
//                                   )}
//                                 </Box>

//                                 {/* Salary Slip */}
//                                 <Box>
//                                   <Typography variant="subtitle2">Salary Slip</Typography>
//                                   {monthitem.EnableSalarySlipFile === 1 ? (
//                                     <>
//                                       <label
//                                         style={{
//                                           display: "flex",
//                                           flexDirection: "column",
//                                           alignItems: "center",
//                                           width: "10px",
//                                           cursor: disableBankAndSalary ? "not-allowed" : "pointer",
//                                           opacity: disableBankAndSalary ? 0.5 : 1,
//                                         }}
//                                       >
//                                         <Icon icon="line-md:upload-loop" color="gray" height={22} />
//                                         <input
//                                           type="file"
//                                           hidden
//                                           disabled={disableBankAndSalary}
//                                           onChange={(e) => handleFileChange(e, "Salary Slip")}
//                                         />
//                                       </label>
//                                       {salaryslip && (
//                                         <Tooltip
//                                           title={
//                                             typeof salaryslip === "string"
//                                               ? salaryslip.split("/").pop()
//                                               : salaryslip?.name
//                                           }
//                                           arrow
//                                           placement="top"
//                                         >
//                                           <Typography
//                                             variant="caption"
//                                             sx={{
//                                               mt: 0.5,
//                                               textAlign: "center",
//                                               maxWidth: 120,
//                                               overflow: "hidden",
//                                               whiteSpace: "nowrap",
//                                               textOverflow: "ellipsis",
//                                               display: "block",
//                                             }}
//                                           >
//                                             {typeof salaryslip === "string"
//                                               ? salaryslip.split("/").pop()
//                                               : salaryslip?.name}
//                                           </Typography>
//                                         </Tooltip>
//                                       )}
//                                     </>
//                                   ) : (
//                                     <Icon
//                                       icon="mdi:check-circle"
//                                       color="green"
//                                       height={22}
//                                       style={{ cursor: "pointer" }}
//                                       onClick={() => handleViewFile(monthitem.SalarySlipFile)}


//                                     />


//                                   )}
//                                 </Box>

//                                 {/* Bank Statement */}
//                                 <Box>
//                                   <Typography variant="subtitle2">Bank Statement</Typography>
//                                   {monthitem.EnableBankStatement === 1 ? (
//                                     <>
//                                       <label
//                                         style={{
//                                           display: "flex",
//                                           flexDirection: "column",
//                                           alignItems: "center",
//                                           width: "10px",
//                                           cursor: disableBankAndSalary ? "not-allowed" : "pointer",
//                                           opacity: disableBankAndSalary ? 0.5 : 1,
//                                         }}
//                                       >
//                                         <Icon icon="line-md:upload-loop" color="gray" height={22} />
//                                         <input
//                                           type="file"
//                                           hidden
//                                           disabled={disableBankAndSalary}
//                                           onChange={(e) => handleFileChange(e, "Bank Statement")}
//                                         />
//                                       </label>
//                                       {bankstatement && (
//                                         <Tooltip
//                                           title={
//                                             typeof bankstatement === "string"
//                                               ? bankstatement.split("/").pop()
//                                               : bankstatement?.name
//                                           }
//                                           arrow
//                                           placement="top"
//                                         >
//                                           <Typography
//                                             variant="caption"
//                                             sx={{
//                                               mt: 0.5,
//                                               textAlign: "center",
//                                               maxWidth: 120,
//                                               overflow: "hidden",
//                                               whiteSpace: "nowrap",
//                                               textOverflow: "ellipsis",
//                                               display: "block",
//                                             }}
//                                           >
//                                             {typeof bankstatement === "string"
//                                               ? bankstatement.split("/").pop()
//                                               : bankstatement?.name}
//                                           </Typography>
//                                         </Tooltip>
//                                       )}
//                                     </>
//                                   ) : (
//                                     <Icon icon="mdi:check-circle" color="green" height={22}
//                                       onClick={() => handleViewFile(monthitem.BankStatement)} />
//                                   )}
//                                 </Box>

//                                 {/* Monthly Report */}
//                                 <Box>
//                                   <Typography variant="subtitle2">Monthly Report</Typography>
//                                   {monthitem.EnableMonthlyReport === 1 ? (
//                                     <>
//                                       <label style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "10px" }}>
//                                         <Icon icon="line-md:upload-loop" color="gray" height={22} />
//                                         <input
//                                           type="file"
//                                           hidden
//                                           onChange={(e) => handleFileChange(e, "Monthly Report")}
//                                         />
//                                       </label>
//                                       {monthlyreport && (
//                                         <Tooltip
//                                           title={
//                                             typeof monthlyreport === "string"
//                                               ? monthlyreport.split("/").pop()
//                                               : monthlyreport?.name
//                                           }
//                                           arrow
//                                           placement="top"
//                                         >
//                                           <Typography
//                                             variant="caption"
//                                             sx={{
//                                               mt: 0.5,
//                                               textAlign: "center",
//                                               maxWidth: 120,
//                                               overflow: "hidden",
//                                               whiteSpace: "nowrap",
//                                               textOverflow: "ellipsis",
//                                               display: "block",
//                                             }}
//                                           >
//                                             {typeof monthlyreport === "string"
//                                               ? monthlyreport.split("/").pop()
//                                               : monthlyreport?.name}
//                                           </Typography>
//                                         </Tooltip>
//                                       )}
//                                     </>
//                                   ) : (
//                                     <Icon icon="mdi:check-circle" color="green" height={22} onClick={() => handleViewFile(monthitem.BankStatement)}
//                                     />
//                                   )}
//                                 </Box>

//                                 {/* Company Attendance */}
//                                 <Box>
//                                   <Typography variant="subtitle2">Company Attendance</Typography>
//                                   {monthitem.EnableCompanyattendanceFile === 1 ? (
//                                     <>
//                                       <label style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "10px" }}>
//                                         <Icon icon="line-md:upload-loop" color="gray" height={22} />
//                                         <input
//                                           type="file"
//                                           hidden
//                                           onChange={(e) => handleFileChange(e, "Company Attendance")}
//                                         />
//                                       </label>
//                                       {attendance && (
//                                         <Tooltip
//                                           title={
//                                             typeof attendance === "string"
//                                               ? attendance.split("/").pop()
//                                               : attendance?.name
//                                           }
//                                           arrow
//                                           placement="top"
//                                         >
//                                           <Typography
//                                             variant="caption"
//                                             sx={{
//                                               mt: 0.5,
//                                               textAlign: "center",
//                                               maxWidth: 120,
//                                               overflow: "hidden",
//                                               whiteSpace: "nowrap",
//                                               textOverflow: "ellipsis",
//                                               display: "block",
//                                             }}
//                                           >
//                                             {typeof attendance === "string"
//                                               ? attendance.split("/").pop()
//                                               : attendance?.name}
//                                           </Typography>
//                                         </Tooltip>
//                                       )}
//                                     </>
//                                   ) : (
//                                     <Icon icon="mdi:check-circle" color="green" height={22}
//                                       onClick={() => handleViewFile(monthitem.CompanyattendanceFile)} />
//                                   )}
//                                 </Box>

//                                 {/* Supporting Document */}
//                                 <Box>
//                                   <Typography variant="subtitle2">Supporting Document</Typography>
//                                   {monthitem.EnableSalarySlipFile === 1 ? (
//                                     <>
//                                       <label
//                                         style={{
//                                           display: "flex",
//                                           flexDirection: "column",
//                                           alignItems: "center",
//                                           width: "10px",
//                                           cursor: disableSupportingDoc ? "not-allowed" : "pointer",
//                                           opacity: disableSupportingDoc ? 0.5 : 1,
//                                         }}
//                                       >
//                                         <Icon icon="line-md:upload-loop" color="gray" height={22} />
//                                         <input
//                                           type="file"
//                                           hidden
//                                           disabled={disableSupportingDoc}
//                                           onChange={(e) => handleFileChange(e, "Supporting Document")}
//                                         />
//                                       </label>
//                                       {supportdoc && (
//                                         <Typography
//                                           variant="caption"
//                                           sx={{ mt: 0.5, textAlign: "center", wordBreak: "break-word" }}
//                                         >
//                                           {typeof supportdoc === "string"
//                                             ? supportdoc.split("/").pop()
//                                             : supportdoc.name}
//                                         </Typography>
//                                       )}
//                                     </>
//                                   ) : (
//                                     <Icon icon="mdi:check-circle" color="green" height={22} onClick={() => handleViewFile(monthitem.SalarySlipFile)} />
//                                   )}
//                                 </Box>

//                                 {/* Stipend Amount */}
//                                 <Box>
//                                   <Typography variant="subtitle2">Stipend Amount</Typography>
//                                   <TextField
//                                     value={salaryAmounts[rowKey] || ""}
//                                     onChange={(e) =>
//                                       setSalaryAmounts((prev) => ({
//                                         ...prev,
//                                         [rowKey]: e.target.value,
//                                       }))
//                                     }
//                                     sx={{
//                                       width: { xs: "120px", sm: "auto" },
//                                       minWidth: { xs: "120px", sm: "200px" },
//                                     }}
//                                   />

//                                 </Box>

//                                 {/* Action */}
//                                 <Box>
//                                   {/* <Typography variant="subtitle2">Action</Typography> */}
//                                   <Button onClick={() => handleConfirm(request, monthitem)}>Submit</Button>
//                                 </Box>
//                               </Box>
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
//           setDate={(date) =>
//             setSelectedDate((prev) => ({
//               ...prev,
//               [activeRowKey || ""]: date,
//             }))
//           }
//           setReason={(reason) =>
//             setExemptionReason((prev) => ({
//               ...prev,
//               [activeRowKey || ""]: reason,
//             }))
//           }
//           rowKey={activeRowKey || ""}
//         />


//       </Card>

//     </>
//   );

// };

// export default Documentdetail;
