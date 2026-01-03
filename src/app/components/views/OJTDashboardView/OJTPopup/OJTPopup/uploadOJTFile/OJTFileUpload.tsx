// import React, { useEffect, useState } from "react";
// import {
//     Box,
//     Button,
//     Divider,
//     FormControl,
//     FormControlLabel,
//     Grid,
//     Radio,
//     RadioGroup,
//     Switch,
//     TextField,
//     Typography,
// } from "@mui/material";
// import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
// import DocumentScannerOutlinedIcon from '@mui/icons-material/DocumentScannerOutlined';
// import ReceiptIcon from "@mui/icons-material/Receipt";
// import BusinessIcon from "@mui/icons-material/Business";
// import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
// import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
// import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
// import * as Yup from "yup";
// import { Formik, useFormik } from 'formik';
// import { useSession } from "next-auth/react";
// import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { uploadDocument } from "@/app/actions/OJTDashboard/OJTUploadDocument";





// interface OJTFileUploadProps {
//     Details: {
//         EnableSalarySlipFile: number;
//         EnableMonthlyReport: number;
//         EnableCompanyattendanceFile: number;
//         EnableBankStatement: number;
//         SalarySlipFile: any;
//         BankStatement: any;
//         MonthlyReport: any;
//         CompanyattendanceFile: any
//     };
//      request: any;
//      data:any

// }


// const OJTFileUpload: React.FC<OJTFileUploadProps> = ({ Details,request,data }) => {
//     const [documents, setDocuments] = React.useState<{ [key: string]: string | null }>({
//         "Salary Slip": null,
//         "Bank Statement": null,

//     });


//     const [salaryMode, setSalaryMode] = useState<string>("Online");
//     const handleSalaryModeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//         setSalaryMode(event.target.value);
//     };
//     const [exemption, setExemption] = useState(false);
//       const { data: session } = useSession();



//     const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, title: string) => {
//         if (e.target.files && e.target.files[0]) {
//             const fileURL = URL.createObjectURL(e.target.files[0]);
//             setDocuments((prev) => ({ ...prev, [title]: fileURL }));
//         }
//     };


//     const handleViewFile = (title: string) => {
//         const fileURL = documents[title];
//         if (fileURL) {
//             // Open the file URL directly in a new tab
//             window.open(fileURL, "_blank");
//         }
//     };






// //   const handleConfirm = async (request:any,data:any) => {

// //   // console.log("file",uploadedFile?.name);
// //     const formfields = {
// //         ID:data.id,
// //     ApplicationId:request.toString(),
// //     SalaryMonth:data.MthNo,
// //     Stipend:
// //     Exemption:
// //     SalarySlipYear:
// //     LoginName:
// //     ExemptionReason:
// //     ExemptLastDate:
// //     SalaryMode:salaryMode
// //     ActionReq:data.ActionRequired


// //     };

// //     // console.log("cancle data on submit :-> ", formfields);

// //     if (!session || !session.user || !session.user.token) {
// //       throw new Error("Session or token is missing");
// //     }
// // //     if (!uploadedFile) {
// // //   throw new Error("File is required");
// // // }

// //     let splitValue = session.user.token.split("NEXT2121ANG");
// //     const credentialsJson = JSON.stringify(formfields);
// //     console.log("file upload ", credentialsJson);

// //     const { Data } = encryptData(credentialsJson, splitValue[1]);
// //     const response1 = await uploadDocument(Data,);
// //      console.log("error",response1)



// //   };





//     useEffect(() => {
//         if (Details.EnableSalarySlipFile === 0 && Details.SalarySlipFile) {
//             setDocuments((prev) => ({
//                 ...prev,
//                 "Salary Slip": Details.SalarySlipFile,
//                 "Supporting Document": Details.SalarySlipFile
//             }));
//         }
//         if (Details.EnableBankStatement === 0 && Details.BankStatement) {
//             setDocuments((prev) => ({
//                 ...prev,
//                 "Bank Statement": Details.BankStatement,
//                 "Supporting Document": Details.BankStatement
//             }));
//         }
//         if (Details.EnableMonthlyReport === 0 && Details.MonthlyReport) {
//             setDocuments((prev) => ({
//                 ...prev,
//                 "Monthly Report": Details.MonthlyReport
//             }));
//         }
//         if (Details.EnableCompanyattendanceFile === 0 && Details.CompanyattendanceFile) {
//             setDocuments((prev) => ({
//                 ...prev,
//                 "Company Attendance": Details.CompanyattendanceFile
//             }));
//         }


//     }, [Details]);



//     return (
//         <>
//             <Box>

//                 {/* code for mode of salary */}
//                 <Box
//                     sx={{
//                         color: (theme) =>
//                             theme.palette.mode === "dark" ? "#fff" : "#000",
//                         fontWeight: "bold",
//                         textAlign: { xs: "center", sm: "center" },
//                         display: "flex",
//                         alignItems: "center",
//                         gap: 2,
//                         flexWrap: "wrap",
//                         justifyContent: "center",
//                     }}
//                 >
//                     <Typography
//                         sx={{
//                             fontWeight: "bold",
//                             display: "inline-flex",
//                             alignItems: "center",
//                         }}
//                     >
//                         <CurrencyExchangeIcon
//                             sx={{ marginRight: 1, color: "goldenrod" }}
//                         />{" "}
//                         Mode of Salary:
//                     </Typography>

//                     <FormControl>
//                         <RadioGroup
//                             row
//                             aria-labelledby="demo-row-radio-buttons-group-label"
//                             name="row-radio-buttons-group"
//                             value={salaryMode}
//                             onChange={handleSalaryModeChange}
//                         >
//                             <FormControlLabel
//                                 value="Online"
//                                 control={<Radio />}
//                                 label="Online"
//                             />
//                             <FormControlLabel
//                                 value="Offline"
//                                 control={<Radio />}
//                                 label="Offline"
//                             />
//                         </RadioGroup>
//                     </FormControl>
//                 </Box>

//                 {/* code for upload all documents */}
//                 <Box sx={{ display: "flex", flexDirection: "column", gap: 2, m: "50px" }}>
//                     {/* When exemption is ON */}
//                     {exemption && (
//                         <>
//                             <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                     <ReceiptIcon
//                                         sx={{
//                                             color: "white",
//                                             bgcolor: "#FFC107",
//                                             borderRadius: "50%",
//                                             padding: "4px",
//                                             height: "40px",
//                                             width: "40px",
//                                         }}
//                                     />
//                                     <Typography>Monthly Report</Typography>
//                                 </Box>
//                                 <Box sx={{ display: "flex", gap: 1 }}>

//                                     {Details.EnableMonthlyReport === 1 && (
//                                         <Button variant="contained" component="label">
//                                             Choose File
//                                             <input
//                                                 type="file"
//                                                 hidden
//                                                 onChange={(e) => handleFileChange(e, "Monthly Report")}
//                                             />
//                                         </Button>
//                                     )}


//                                     {Details.EnableMonthlyReport === 0 && documents["Monthly Report"] && (
//                                         <Button
//                                             variant="outlined"
//                                             color="primary"
//                                             size="small"
//                                             onClick={() => handleViewFile("Monthly Report")}
//                                         >
//                                             View
//                                         </Button>
//                                     )}
//                                 </Box>
//                             </Box>


//                             <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                     <BusinessIcon
//                                         sx={{
//                                             color: "white",
//                                             bgcolor: "#FF6B6B",
//                                             borderRadius: "50%",
//                                             padding: "4px",
//                                             height: "40px",
//                                             width: "40px",
//                                         }}
//                                     />
//                                     <Typography>Company Attendance</Typography>
//                                 </Box>

//                                 <Box sx={{ display: "flex", gap: 1 }}>

//                                     {Details.EnableCompanyattendanceFile === 1 && (
//                                         <Button variant="contained" component="label">
//                                             Choose File
//                                             <input
//                                                 type="file"
//                                                 hidden
//                                                 onChange={(e) => handleFileChange(e, "Company Attendance")}
//                                             />
//                                         </Button>
//                                     )}


//                                     {Details.EnableCompanyattendanceFile === 0 && documents["Company Attendance"] && (
//                                         <Button
//                                             variant="outlined"
//                                             color="primary"
//                                             size="small"
//                                             onClick={() => handleViewFile("Company Attendance")}
//                                         >
//                                             View
//                                         </Button>
//                                     )}
//                                 </Box>
//                             </Box>

//                         </>
//                     )}

//                     {/* When exemption is OFF */}
//                     {!exemption && (
//                         <>
//                             {salaryMode === "Offline" && (
//                                 <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                     <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                         <DocumentScannerOutlinedIcon
//                                             sx={{
//                                                 color: "white",
//                                                 bgcolor: "#007BFF",
//                                                 borderRadius: "50%",
//                                                 padding: "4px",
//                                                 height: "40px",
//                                                 width: "40px",
//                                             }}
//                                         />
//                                         <Typography>Supporting Document</Typography>
//                                     </Box>
//                                     <Box sx={{ display: "flex", gap: 1 }}>

//                                         {Details.EnableSalarySlipFile === 1 && (
//                                             <Button variant="contained" component="label">
//                                                 Choose File
//                                                 <input
//                                                     type="file"
//                                                     hidden
//                                                     onChange={(e) => handleFileChange(e, "Supporting Document")}
//                                                 />
//                                             </Button>
//                                         )}


//                                         {Details.EnableSalarySlipFile === 0 && documents["Supporting Document"] && (
//                                             <Button
//                                                 variant="outlined"
//                                                 color="primary"
//                                                 size="small"
//                                                 onClick={() => handleViewFile("Supporting Document")}
//                                             >
//                                                 View
//                                             </Button>
//                                         )}
//                                     </Box>
//                                 </Box>
//                             )}

//                             {salaryMode === "Online" && (
//                                 <>
//                                     <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                             <AttachMoneyIcon
//                                                 sx={{
//                                                     color: "white",
//                                                     bgcolor: "#007BFF",
//                                                     borderRadius: "50%",
//                                                     padding: "4px",
//                                                     height: "40px",
//                                                     width: "40px",
//                                                 }}
//                                             />
//                                             <Typography>Salary Slip</Typography>
//                                         </Box>

//                                         <Box sx={{ display: "flex", gap: 1 }}>

//                                             {Details.EnableSalarySlipFile === 1 && (
//                                                 <Button variant="contained" component="label">
//                                                     Choose File
//                                                     <input
//                                                         type="file"
//                                                         hidden
//                                                         onChange={(e) => handleFileChange(e, "Salary Slip")}
//                                                     />
//                                                 </Button>
//                                             )}


//                                             {Details.EnableSalarySlipFile === 0 && documents["Salary Slip"] && (
//                                                 <Button
//                                                     variant="outlined"
//                                                     color="primary"
//                                                     size="small"
//                                                     onClick={() => handleViewFile("Salary Slip")}
//                                                 >
//                                                     View
//                                                 </Button>
//                                             )}
//                                         </Box>
//                                     </Box>

//                                     <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                             <AccountBalanceIcon
//                                                 sx={{
//                                                     color: "white",
//                                                     bgcolor: "#6C757D",
//                                                     borderRadius: "50%",
//                                                     padding: "4px",
//                                                     height: "40px",
//                                                     width: "40px",
//                                                 }}
//                                             />
//                                             <Typography>Bank Statement</Typography>
//                                         </Box>
//                                         <Box sx={{ display: "flex", gap: 1 }}>

//                                             {Details.EnableBankStatement === 1 && (
//                                                 <Button variant="contained" component="label">
//                                                     Choose File
//                                                     <input
//                                                         type="file"
//                                                         hidden
//                                                         onChange={(e) => handleFileChange(e, "Bank Statement")}
//                                                     />
//                                                 </Button>
//                                             )}


//                                             {Details.EnableBankStatement === 0 && documents["Bank Statement"] && (
//                                                 <Button
//                                                     variant="outlined"
//                                                     color="primary"
//                                                     size="small"
//                                                     onClick={() => handleViewFile("Bank Statement")}
//                                                 >
//                                                     View
//                                                 </Button>
//                                             )}
//                                         </Box>
//                                     </Box>
//                                 </>
//                             )}

//                             {/* Common for both */}
//                             <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                     <ReceiptIcon
//                                         sx={{
//                                             color: "white",
//                                             bgcolor: "#FFC107",
//                                             borderRadius: "50%",
//                                             padding: "4px",
//                                             height: "40px",
//                                             width: "40px",
//                                         }}
//                                     />
//                                     <Typography>Monthly Report</Typography>
//                                 </Box>
//                                 <Box sx={{ display: "flex", gap: 1 }}>

//                                     {Details.EnableMonthlyReport === 1 && (
//                                         <Button variant="contained" component="label">
//                                             Choose File
//                                             <input
//                                                 type="file"
//                                                 hidden
//                                                 onChange={(e) => handleFileChange(e, "Monthly Report")}
//                                             />
//                                         </Button>
//                                     )}


//                                     {Details.EnableMonthlyReport === 0 && documents["Monthly Report"] && (
//                                         <Button
//                                             variant="outlined"
//                                             color="primary"
//                                             size="small"
//                                             onClick={() => handleViewFile("Monthly Report")}
//                                         >
//                                             View
//                                         </Button>
//                                     )}
//                                 </Box>
//                             </Box>

//                             <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                     <BusinessIcon
//                                         sx={{
//                                             color: "white",
//                                             bgcolor: "#FF6B6B",
//                                             borderRadius: "50%",
//                                             padding: "4px",
//                                             height: "40px",
//                                             width: "40px",
//                                         }}
//                                     />
//                                     <Typography>Company Attendance</Typography>
//                                 </Box>

//                                 <Box sx={{ display: "flex", gap: 1 }}>

//                                     {Details.EnableCompanyattendanceFile === 1 && (
//                                         <Button variant="contained" component="label">
//                                             Choose File
//                                             <input
//                                                 type="file"
//                                                 hidden
//                                                 onChange={(e) => handleFileChange(e, "Company Attendance")}
//                                             />
//                                         </Button>
//                                     )}


//                                     {Details.EnableCompanyattendanceFile === 0 && documents["Company Attendance"] && (
//                                         <Button
//                                             variant="outlined"
//                                             color="primary"
//                                             size="small"
//                                             onClick={() => handleViewFile("Company Attendance")}
//                                         >
//                                             View
//                                         </Button>
//                                     )}
//                                 </Box>
//                             </Box>

//                         </>
//                     )}
//                 </Box>

//                 {/* salary amount code  */}
//                 <Box
//                     sx={{
//                         display: "flex",
//                         alignItems: "center",
//                         gap: 1,
//                         mt: 2,
//                         justifyContent: "center",
//                         width: "90%",
//                         margin: "0 auto",
//                         flexDirection: { xs: "column", sm: "row" },
//                     }}
//                 >
//                     <Box
//                         sx={{
//                             backgroundColor: "#007BFF",
//                             borderRadius: "50%",
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "center",
//                             width: { xs: 30, sm: 40 },
//                             height: { xs: 30, sm: 40 },
//                         }}
//                     >
//                         <CurrencyRupeeIcon
//                             sx={{ color: "white", fontSize: { xs: 20, sm: 24 } }}
//                         />
//                     </Box>

//                     <Typography
//                         sx={{
//                             color: (theme) =>
//                                 theme.palette.mode === "dark" ? "#fff" : "#000",
//                             fontWeight: "bold",
//                             textAlign: { xs: "center", sm: "left" }, // Center text on mobile
//                         }}
//                     >
//                         Stipend/Salary Amount:
//                     </Typography>
//                     <TextField
//                         label="Salary Amount"
//                         variant="outlined"
//                         name="salaryAmount"

//                         sx={{
//                             width: { xs: "100%", sm: "auto" }, // Full width on mobile
//                         }}
//                     />
//                 </Box>



//                 <Divider sx={{ mt: 2 }} />

//                 {/* exemption code  */}
//                 <Box
//                     sx={{
//                         mt: 2,
//                         display: "flex",
//                         alignItems: "center",
//                         gap: 2,
//                         flexDirection: { xs: "column", sm: "row" },
//                     }}
//                 >
//                     <Typography
//                         sx={{
//                             display: "flex",
//                             alignItems: "center",
//                             gap: 1,
//                             color: (theme) =>
//                                 theme.palette.mode === "dark" ? "#fff" : "#000",
//                             textAlign: { xs: "center", sm: "left" },
//                         }}
//                     >
//                         Exemption
//                         <FormControlLabel
//                             control={
//                                 <Switch
//                                     onChange={(e) => setExemption(e.target.checked)}
//                                 />
//                             }
//                             label=""
//                         />
//                     </Typography>


//                     <TextField
//                         fullWidth
//                         label="Reason for exemption"
//                         variant="outlined"
//                         name="LeaveReason"
//                         sx={{
//                             width: { xs: "100%", sm: "100%" },
//                         }}
//                     //   onChange={(e) => setExemptionReason(e.target.value)}
//                     />
//                 </Box>
//                 {/* Submit Button */}
//                 <Button

//                     //   onClick={handleSubmit}
//                     sx={{
//                         display: "block",
//                         margin: "0 auto",
//                         borderRadius: 0,
//                         backgroundColor: "#007BFF",
//                         color: "white",
//                         width: "30%",
//                         mt: 3,
//                     }}
//                 >
//                     Submit
//                 </Button>


//             </Box>
//         </>

//     );
// };

// export default OJTFileUpload;




// import React, { useEffect, useState } from "react";
// import {
//     Box,
//     Button,
//     Divider,
//     FormControl,
//     FormControlLabel,
//     Grid,
//     Radio,
//     RadioGroup,
//     Switch,
//     TextField,
//     Typography,
// } from "@mui/material";
// import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
// import DocumentScannerOutlinedIcon from '@mui/icons-material/DocumentScannerOutlined';
// import ReceiptIcon from "@mui/icons-material/Receipt";
// import BusinessIcon from "@mui/icons-material/Business";
// import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
// import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
// import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
// import * as Yup from "yup";
// import { Formik, useFormik } from 'formik';
// import { useSession } from "next-auth/react";
// import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { uploadDocument } from "@/app/actions/OJTDashboard/OJTUploadDocument";
// import { useSelector } from "@/store/hooks";
// import { ProfileState } from "@/store/store";





// interface OJTFileUploadProps {
//     Details: {
//         EnableSalarySlipFile: number;
//         EnableMonthlyReport: number;
//         EnableCompanyattendanceFile: number;
//         EnableBankStatement: number;
//         SalarySlipFile: any;
//         BankStatement: any;
//         MonthlyReport: any;
//         CompanyattendanceFile: any
//     };
//      request: any;
//      data:any

// }


// const OJTFileUpload: React.FC<OJTFileUploadProps> = ({ Details,request,data }) => {
//     const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: {  name: string, }[] };

// //     const [documents, setDocuments] = useState<{ [key: string]: File | null }>({
// //   "SalarySlip": null,
// //   "Bank Statement": null,
// //   "Monthly Report": null,
// //   "Company Attendance": null,
// //   "Supporting Document": null,
// // });

// const [salarySlip, setSalarySlip] = useState<File | null>(null);
// const [bankStatement, setBankStatement] = useState<File | null>(null);
// const [monthlyReport, setMonthlyReport] = useState<File | null>(null);
// const [companyAttendance, setCompanyAttendance] = useState<File | null>(null);
// const [supportingDocument, setSupportingDocument] = useState<File | null>(null);

// // console.log("saloni",documents.key)


//     const [salaryMode, setSalaryMode] = useState<string>("Online");
//      const [salaryamount, setsalaryamount] = useState("");
//     const [exemptionreason, setexemptionreason] = useState("");
//      const [fromDate, setFromDate] = useState("");
//     const handleSalaryModeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//         setSalaryMode(event.target.value);
//     };
//     const [exemption, setExemption] = useState(false);
//     const [toDate, setToDate] = useState("");
//     console.log("exemption",exemption)
//       const { data: session } = useSession();




//     const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, title: string) => {
//   if (e.target.files && e.target.files[0]) {
//     const file = e.target.files[0];
//     setDocuments((prev) => ({ ...prev, [title]: file }));
//   }
// };



//    const handleViewFile = (title: string) => {
//   const file = documents[title];
//   if (file) {
//     const fileURL = URL.createObjectURL(file); // convert File to object URL
//     window.open(fileURL, "_blank");
//   }
// };






//   const handleConfirm = async (request:any,data:any) => {

//   // console.log("file",uploadedFile?.name);
//     const formfields = {
//     ...(data.ActionRequired === "Updation" && { ID: data.id }),
//     ApplicationId:request.toString(),
//     SalaryMonth:data.MthNo ,
//     Stipend:salaryamount,
//     SalaryMode:salaryMode,
//     // ActionReq:data.ActionRequired,
//     Exemption:exemption==true?1:0,
//     SalarySlipYear:request.Salaryyear,
//     LoginName:  profilee.profileData[0]?.name,
//     ExemptionReason:exemptionreason || "",
//     ExemptLastDate:toDate || ""


//     };
//     console.log("MV",formfields)

//     // console.log("cancle data on submit :-> ", formfields);

//     if (!session || !session.user || !session.user.token) {
//       throw new Error("Session or token is missing");
//     }


//     let splitValue = session.user.token.split("NEXT2121ANG");
//     const credentialsJson = JSON.stringify(formfields);
//     console.log("file upload ", credentialsJson);

//     const { Data } = encryptData(credentialsJson, splitValue[1]);
//     const response1 = await uploadDocument(Data,documents);
//      console.log("error",response1)



//   };





//     useEffect(() => {
//         if (Details.EnableSalarySlipFile === 0 && Details.SalarySlipFile) {
//             setDocuments((prev) => ({
//                 ...prev,
//                 "Salary Slip": Details.SalarySlipFile,
//                 "Supporting Document": Details.SalarySlipFile
//             }));
//         }
//         if (Details.EnableBankStatement === 0 && Details.BankStatement) {
//             setDocuments((prev) => ({
//                 ...prev,
//                 "Bank Statement": Details.BankStatement,
//                 "Supporting Document": Details.BankStatement
//             }));
//         }
//         if (Details.EnableMonthlyReport === 0 && Details.MonthlyReport) {
//             setDocuments((prev) => ({
//                 ...prev,
//                 "Monthly Report": Details.MonthlyReport
//             }));
//         }
//         if (Details.EnableCompanyattendanceFile === 0 && Details.CompanyattendanceFile) {
//             setDocuments((prev) => ({
//                 ...prev,
//                 "Company Attendance": Details.CompanyattendanceFile
//             }));
//         }


//     }, [Details]);



//     return (
//         <>
//             <Box>

//                 {/* code for mode of salary */}
//                 <Box
//                     sx={{
//                         color: (theme) =>
//                             theme.palette.mode === "dark" ? "#fff" : "#000",
//                         fontWeight: "bold",
//                         textAlign: { xs: "center", sm: "center" },
//                         display: "flex",
//                         alignItems: "center",
//                         gap: 2,
//                         flexWrap: "wrap",
//                         justifyContent: "center",
//                     }}
//                 >
//                     <Typography
//                         sx={{
//                             fontWeight: "bold",
//                             display: "inline-flex",
//                             alignItems: "center",
//                         }}
//                     >
//                         <CurrencyExchangeIcon
//                             sx={{ marginRight: 1, color: "goldenrod" }}
//                         />{" "}
//                         Mode of Salary:
//                     </Typography>

//                     <FormControl>
//                         <RadioGroup
//                             row
//                             aria-labelledby="demo-row-radio-buttons-group-label"
//                             name="row-radio-buttons-group"
//                             value={salaryMode}
//                             onChange={handleSalaryModeChange}
//                         >
//                             <FormControlLabel
//                                 value="Online"
//                                 control={<Radio />}
//                                 label="Online"
//                             />
//                             <FormControlLabel
//                                 value="Offline"
//                                 control={<Radio />}
//                                 label="Offline"
//                             />
//                         </RadioGroup>
//                     </FormControl>
//                 </Box>

//                 {/* code for upload all documents */}
//                 <Box sx={{ display: "flex", flexDirection: "column", gap: 2, m: "50px" }}>
//                     {/* When exemption is ON */}
//                     {exemption && (
//                         <>
//                             <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                     <ReceiptIcon
//                                         sx={{
//                                             color: "white",
//                                             bgcolor: "#FFC107",
//                                             borderRadius: "50%",
//                                             padding: "4px",
//                                             height: "40px",
//                                             width: "40px",
//                                         }}
//                                     />
//                                     <Typography>Monthly Report</Typography>
//                                 </Box>
//                                 <Box sx={{ display: "flex", gap: 1 }}>

//                                     {Details.EnableMonthlyReport === 1 && (
//                                         <Button variant="contained" component="label">
//                                             Choose File
//                                             <input
//                                                 type="file"
//                                                 hidden
//                                                 onChange={(e) => handleFileChange(e, "Monthly Report")}
//                                             />
//                                         </Button>
//                                     )}


//                                     {Details.EnableMonthlyReport === 0 && documents["Monthly Report"] && (
//                                         <Button
//                                             variant="outlined"
//                                             color="primary"
//                                             size="small"
//                                             onClick={() => handleViewFile("Monthly Report")}
//                                         >
//                                             View
//                                         </Button>
//                                     )}
//                                 </Box>
//                             </Box>


//                             <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                     <BusinessIcon
//                                         sx={{
//                                             color: "white",
//                                             bgcolor: "#FF6B6B",
//                                             borderRadius: "50%",
//                                             padding: "4px",
//                                             height: "40px",
//                                             width: "40px",
//                                         }}
//                                     />
//                                     <Typography>Company Attendance</Typography>
//                                 </Box>

//                                 <Box sx={{ display: "flex", gap: 1 }}>

//                                     {Details.EnableCompanyattendanceFile === 1 && (
//                                         <Button variant="contained" component="label">
//                                             Choose File
//                                             <input
//                                                 type="file"
//                                                 hidden
//                                                 onChange={(e) => handleFileChange(e, "Company Attendance")}
//                                             />
//                                         </Button>
//                                     )}


//                                     {Details.EnableCompanyattendanceFile === 0 && documents["Company Attendance"] && (
//                                         <Button
//                                             variant="outlined"
//                                             color="primary"
//                                             size="small"
//                                             onClick={() => handleViewFile("Company Attendance")}
//                                         >
//                                             View
//                                         </Button>
//                                     )}
//                                 </Box>
//                             </Box>

//                         </>
//                     )}

//                     {/* When exemption is OFF */}
//                     {!exemption && (
//                         <>
//                             {salaryMode === "Offline" && (
//                                 <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                     <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                         <DocumentScannerOutlinedIcon
//                                             sx={{
//                                                 color: "white",
//                                                 bgcolor: "#007BFF",
//                                                 borderRadius: "50%",
//                                                 padding: "4px",
//                                                 height: "40px",
//                                                 width: "40px",
//                                             }}
//                                         />
//                                         <Typography>Supporting Document</Typography>
//                                     </Box>
//                                     <Box sx={{ display: "flex", gap: 1 }}>

//                                         {Details.EnableSalarySlipFile === 1 && (
//                                             <Button variant="contained" component="label">
//                                                 Choose File
//                                                 <input
//                                                     type="file"
//                                                     hidden
//                                                     onChange={(e) => handleFileChange(e, "Supporting Document")}
//                                                 />
//                                             </Button>
//                                         )}


//                                         {Details.EnableSalarySlipFile === 0 && documents["Supporting Document"] && (
//                                             <Button
//                                                 variant="outlined"
//                                                 color="primary"
//                                                 size="small"
//                                                 onClick={() => handleViewFile("Supporting Document")}
//                                             >
//                                                 View
//                                             </Button>
//                                         )}
//                                     </Box>
//                                 </Box>
//                             )}

//                             {salaryMode === "Online" && (
//                                 <>
//                                     <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                             <AttachMoneyIcon
//                                                 sx={{
//                                                     color: "white",
//                                                     bgcolor: "#007BFF",
//                                                     borderRadius: "50%",
//                                                     padding: "4px",
//                                                     height: "40px",
//                                                     width: "40px",
//                                                 }}
//                                             />
//                                             <Typography>Salary Slip</Typography>
//                                         </Box>

//                                         <Box sx={{ display: "flex", gap: 1 }}>

//                                             {Details.EnableSalarySlipFile === 1 && (
//                                                 <Button variant="contained" component="label">
//                                                     Choose File
//                                                     <input
//                                                         type="file"
//                                                         hidden
//                                                         onChange={(e) => handleFileChange(e, "Salary Slip")}
//                                                     />
//                                                 </Button>
//                                             )}


//                                             {Details.EnableSalarySlipFile === 0 && documents["Salary Slip"] && (
//                                                 <Button
//                                                     variant="outlined"
//                                                     color="primary"
//                                                     size="small"
//                                                     onClick={() => handleViewFile("Salary Slip")}
//                                                 >
//                                                     View
//                                                 </Button>
//                                             )}
//                                         </Box>
//                                     </Box>

//                                     <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                         <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                             <AccountBalanceIcon
//                                                 sx={{
//                                                     color: "white",
//                                                     bgcolor: "#6C757D",
//                                                     borderRadius: "50%",
//                                                     padding: "4px",
//                                                     height: "40px",
//                                                     width: "40px",
//                                                 }}
//                                             />
//                                             <Typography>Bank Statement</Typography>
//                                         </Box>
//                                         <Box sx={{ display: "flex", gap: 1 }}>

//                                             {Details.EnableBankStatement === 1 && (
//                                                 <Button variant="contained" component="label">
//                                                     Choose File
//                                                     <input
//                                                         type="file"
//                                                         hidden
//                                                         onChange={(e) => handleFileChange(e, "Bank Statement")}
//                                                     />
//                                                 </Button>
//                                             )}


//                                             {Details.EnableBankStatement === 0 && documents["Bank Statement"] && (
//                                                 <Button
//                                                     variant="outlined"
//                                                     color="primary"
//                                                     size="small"
//                                                     onClick={() => handleViewFile("Bank Statement")}
//                                                 >
//                                                     View
//                                                 </Button>
//                                             )}
//                                         </Box>
//                                     </Box>
//                                 </>
//                             )}

//                             {/* Common for both */}
//                             <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                     <ReceiptIcon
//                                         sx={{
//                                             color: "white",
//                                             bgcolor: "#FFC107",
//                                             borderRadius: "50%",
//                                             padding: "4px",
//                                             height: "40px",
//                                             width: "40px",
//                                         }}
//                                     />
//                                     <Typography>Monthly Report</Typography>
//                                 </Box>
//                                 <Box sx={{ display: "flex", gap: 1 }}>

//                                     {Details.EnableMonthlyReport === 1 && (
//                                         <Button variant="contained" component="label">
//                                             Choose File
//                                             <input
//                                                 type="file"
//                                                 hidden
//                                                 onChange={(e) => handleFileChange(e, "Monthly Report")}
//                                             />
//                                         </Button>
//                                     )}


//                                     {Details.EnableMonthlyReport === 0 && documents["Monthly Report"] && (
//                                         <Button
//                                             variant="outlined"
//                                             color="primary"
//                                             size="small"
//                                             onClick={() => handleViewFile("Monthly Report")}
//                                         >
//                                             View
//                                         </Button>
//                                     )}
//                                 </Box>
//                             </Box>

//                             <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
//                                 <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                                     <BusinessIcon
//                                         sx={{
//                                             color: "white",
//                                             bgcolor: "#FF6B6B",
//                                             borderRadius: "50%",
//                                             padding: "4px",
//                                             height: "40px",
//                                             width: "40px",
//                                         }}
//                                     />
//                                     <Typography>Company Attendance</Typography>
//                                 </Box>

//                                 <Box sx={{ display: "flex", gap: 1 }}>

//                                     {Details.EnableCompanyattendanceFile === 1 && (
//                                         <Button variant="contained" component="label">
//                                             Choose File
//                                             <input
//                                                 type="file"
//                                                 hidden
//                                                 onChange={(e) => handleFileChange(e, "Company Attendance")}
//                                             />
//                                         </Button>
//                                     )}


//                                     {Details.EnableCompanyattendanceFile === 0 && documents["Company Attendance"] && (
//                                         <Button
//                                             variant="outlined"
//                                             color="primary"
//                                             size="small"
//                                             onClick={() => handleViewFile("Company Attendance")}
//                                         >
//                                             View
//                                         </Button>
//                                     )}
//                                 </Box>
//                             </Box>

//                         </>
//                     )}
//                 </Box>

//                 {/* salary amount code  */}
//                 <Box
//                     sx={{
//                         display: "flex",
//                         alignItems: "center",
//                         gap: 1,
//                         mt: 2,
//                         justifyContent: "center",
//                         width: "90%",
//                         margin: "0 auto",
//                         flexDirection: { xs: "column", sm: "row" },
//                     }}
//                 >
//                     <Box
//                         sx={{
//                             backgroundColor: "#007BFF",
//                             borderRadius: "50%",
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "center",
//                             width: { xs: 30, sm: 40 },
//                             height: { xs: 30, sm: 40 },
//                         }}
//                     >
//                         <CurrencyRupeeIcon
//                             sx={{ color: "white", fontSize: { xs: 20, sm: 24 } }}
//                         />
//                     </Box>

//                     <Typography
//                         sx={{
//                             color: (theme) =>
//                                 theme.palette.mode === "dark" ? "#fff" : "#000",
//                             fontWeight: "bold",
//                             textAlign: { xs: "center", sm: "left" }, // Center text on mobile
//                         }}
//                     >
//                         Stipend/Salary Amount:
//                     </Typography>
//                     <TextField
//                         label="Salary Amount"
//                         variant="outlined"
//                         name="salaryAmount"
//                         value={salaryamount

//                         }

//                         sx={{
//                             width: { xs: "100%", sm: "auto" }, // Full width on mobile
//                         }}
//                     />
//                 </Box>



//                 <Divider sx={{ mt: 2 }} />

//         <Box
//   sx={{
//     mt: 2,
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     gap: 2,
//   }}
// >
//   {/* Centered Switch */}
//   <Box
//     sx={{
//       display: "flex",
//       alignItems: "center",
//       gap: 1,
//     }}
//   >
//     <Typography
//       sx={{
//         color: (theme) => (theme.palette.mode === "dark" ? "#fff" : "#000"),
//         fontWeight: 500,
//       }}
//     >
//       Exemption
//     </Typography>
//     <FormControlLabel
//       control={
//         <Switch
//           checked={exemption}
//           onChange={(e) => setExemption(e.target.checked)}
//         />
//       }
//       label=""
//     />
//   </Box>

//   {/* Conditionally rendered fields */}
//   {exemption && (
//     <Box
//       sx={{
//         display: "flex",
//         flexDirection: { xs: "column", sm: "row" },
//         gap: 2,
//         alignItems: { xs: "stretch", sm: "center" },
//         width: "100%",
//         justifyContent: "center",
//       }}
//     >
//       <TextField
//         fullWidth
//         label="Reason for exemption"
//         variant="outlined"
//         name="LeaveReason"
//         value={exemptionreason}
//         onChange={(e) =>setexemptionreason(e.target.value)}
//       />
//       <TextField
//         variant="outlined"
//         size="small"
//         type="date"
//         onChange={(e) => setToDate(e.target.value)}
//         sx={{
//           width: "150px",
//           "& .MuiInputBase-root": {
//             fontSize: "13px",
//             height: "35px",
//           },
//         }}
//         InputLabelProps={{ shrink: true }}
//       />
//     </Box>
//   )}
// </Box>                {/* exemption code  */}


//                 {/* Submit Button */}
//                 <Button
//                  onClick={() => handleConfirm(request, data)}

//                 //   disabled={!isFormComplete()}

//                     sx={{
//                         display: "block",
//                         margin: "0 auto",
//                         borderRadius: 0,
//                         backgroundColor: "#007BFF",
//                         color: "white",
//                         width: "30%",
//                         mt: 3,
//                     }}
//                 >
//                     Submit
//                 </Button>


//             </Box>
//         </>

//     );
// };



// export default OJTFileUpload;



import React, { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Snackbar,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import DocumentScannerOutlinedIcon from '@mui/icons-material/DocumentScannerOutlined';
import ReceiptIcon from "@mui/icons-material/Receipt";
import BusinessIcon from "@mui/icons-material/Business";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { uploadDocument } from "@/app/actions/OJTDashboard/OJTUploadDocument";
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import MuiAlert from "@mui/material/Alert";
import { Icon } from "@iconify/react";


import Uploaddocuments from "./Documentdetail";
import { useRouter } from 'next/navigation';


interface OJTFileUploadProps {
  Details: {
    EnableSalarySlipFile: number;
    EnableMonthlyReport: number;
    EnableCompanyattendanceFile: number;
    EnableBankStatement: number;
    SalarySlipFile: any;
    BankStatement: any;
    MonthlyReport: any;
    CompanyattendanceFile: any;
    Salarymonth: string;
    Salaryyear: string;
  };
  request: any;
  data: any;
    onFilterMonthChange?: (month: number, year: number) => void;
     onUploadSuccess:any
     onBack?: () => void;
    


}




const OJTFileUpload: React.FC<OJTFileUploadProps> = ({ Details, request, data , onUploadSuccess,onBack}) => {
  const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, }[] };
  const router = useRouter();

  const [salaryslip, setSalarySlip] = useState<File | any>(null);
  const [bankstatement, setBankStatement] = useState<File | any>(null);
  const [monthlyreport, setMonthlyReport] = useState<File | any>(null);
  const [attendance, setCompanyAttendance] = useState<File | any>(null);
  const [supportdoc, setSupportingDocument] = useState<File | any>(null);
  const [ErroropenToast, setErrorOpenToast] = useState(false);
  const [filesizeopenToast, setfilesizeOpenToast] = useState(false);


  // const [salaryMode, setSalaryMode] = useState<string>("Online"); 
 const [salaryMode, setSalaryMode] = useState(data.SalaryMode ||"Online");
 // const [SelsalaryMode, setSelectedSalMode] = useState("");
  const [salaryamount, setsalaryamount] = useState("");
  const [exemptionreason, setexemptionreason] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [openToast, setOpenToast] = useState(false);
  // const handleSalaryModeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //     setSalaryMode(event.target.value);
  // };
  const [exemption, setExemption] = useState(data.IsExemption==="Yes" && data.ActionRequired === "Updation"|| false);
  // const [exemption, setExemption] = useState(data?.IsExemption === "Yes");
  const [toDate, setToDate] = useState("");
  const [Message, setMessage] = useState<any>("");
  const { data: session } = useSession();

  // const [salaryMode, setSalaryMode] = useState(data.SalaryMode || "");

  const handleSalaryModeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSalaryMode(event.target.value);
   
  };


  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    title: string
  ) => {
    const file = e.target.files?.[0] || null;

  
if (file) {
  if (file.type !== "application/pdf") {
    setErrorOpenToast(true); // Invalid file type
    return;
  }

  const fileSizeInMB = file.size / (1024 * 1024); // Convert from bytes to MB
  if (fileSizeInMB > 5) {
   setfilesizeOpenToast(true); // File too large
    return;
  }
}


    // Proceed if valid PDF
    switch (title) {
      case "Salary Slip":
        setSalarySlip(file);
        break;
      case "Bank Statement":
        setBankStatement(file);
        break;
      case "Monthly Report":
        setMonthlyReport(file);
        break;
      case "Company Attendance":
        setCompanyAttendance(file);
        break;
      case "Supporting Document":
        setSupportingDocument(file);
        break;
    }
  };



const handleViewFile = (title: string) => {
  let file: File | string | null = null;

  switch (title) {
    case "Salary Slip":
      file = salaryslip;
      break;
    case "Bank Statement":
      file = bankstatement;
      break;
    case "Monthly Report":
      file = monthlyreport;
      break;
    case "Company Attendance":
      file = attendance;
      break;
    case "Supporting Document":
      file = supportdoc;
      break;
  }

  if (!file) return;

  if (typeof file === "string") {
    // It's a previously uploaded file (likely a URL or file path)
    const url = file.startsWith("http") ? file : `${process.env.NEXT_PUBLIC_BASE_URL}/${file}`;
    window.open(url, "_blank");
  } else {
    // It's a newly selected File object
    const fileURL = URL.createObjectURL(file);
    window.open(fileURL, "_blank");
    setTimeout(() => URL.revokeObjectURL(fileURL), 100);
  }
};





  const handleConfirm = async (request: any, data: any) => {

    
    const formfields = {
      ...(data.ActionRequired === "Updation" && { ID: data.id.toString() }),
      // ID:"",
      ApplicationId: request.toString(),
      SalaryMonth: data.MthNo.toString(),
      Stipend: salaryamount.toString(),
      SalaryMode: salaryMode.toString(),
      ActionReq: data.ActionRequired.toString(),
      Exemption: exemption == true ? "1" : "0",
      SalarySlipYear: data.Salaryyear.toString(),
      LoginName: profilee.profileData[0]?.registerationNumber.toString(),
      ExemptionReason: exemptionreason.toString() || "",
      ExemptLastDate: toDate.toString() || ""





    };
   


    if (!session || !session.user || !session.user.token) {
      throw new Error("Session or token is missing");
    }





    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
 

    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response1 = await uploadDocument(Data, salaryslip, bankstatement, monthlyreport, attendance, supportdoc);

  
    
       const decryptedData = decryptDataforResponse(response1.apiResponse.data, splitValue[1]);
      
         const parsedData = JSON.parse(decryptedData);

          
      
          if (Array.isArray(parsedData) && parsedData[0]?.msg) {
            setMessage(parsedData[0].msg);
          } else if (parsedData.msg) {
            setMessage(parsedData.msg);
          } else {
            setMessage("Unexpected response");
          }

          setOpenToast(true);
          
            setTimeout(() => {
        if (onUploadSuccess) {
          onUploadSuccess(); // trigger parent to close modal
        }
      }, 2000);

          
        
  };


// useEffect(() => {
//   if (data) {
//     setexemptionreason(data.ExemptionReason || "");

//     // Extract only the date portion (YYYY-MM-DD)
//     const formattedDate = data.ExemptionLastDate
//       ? data.ExemptionLastDate.split("T")[0]
//       : "";

//     setToDate(formattedDate);
//   }
// }, [data]);


useEffect(() => {
  if (data) {
    setexemptionreason(data.ExemptionReason || "");

    const formattedDate = data.ExemptionLastDate
      ? data.ExemptionLastDate.split("T")[0]
      : "";

    setToDate(formattedDate);

    // Prefill salary amount if Stipend exists
    if (data.Stipend) {
      setsalaryamount(data.Stipend.toString());
    }
  }
}, [data]);





  useEffect(() => {
    if (Details.EnableSalarySlipFile === 0 && Details.SalarySlipFile) {
      setSalarySlip(Details.SalarySlipFile);
      setSupportingDocument(Details.SalarySlipFile);
    }
    if (Details.EnableBankStatement === 0 && Details.BankStatement) {
      setBankStatement(Details.BankStatement);
      setSupportingDocument(Details.BankStatement);
    }
    if (Details.EnableMonthlyReport === 0 && Details.MonthlyReport) {
      setMonthlyReport(Details.MonthlyReport);
    }
    if (Details.EnableCompanyattendanceFile === 0 && Details.CompanyattendanceFile) {
      setCompanyAttendance(Details.CompanyattendanceFile);
    }
  }, [Details]);


const isFormComplete = () => {
  if (exemption) {
    return (
      monthlyreport &&
      attendance &&
      exemptionreason.trim() !== "" &&
      toDate !== "" &&
      salaryamount.trim() !== ""
    );
  } else {
    if (salaryMode === "Online") {
      return (
        salaryslip &&
        bankstatement &&
        monthlyreport &&
        attendance &&
        salaryamount.trim() !== ""
      );
    } else if (salaryMode === "Offline") {
      return (
        supportdoc &&
        monthlyreport &&
        attendance &&
        salaryamount.trim() !== ""
      );
    }
  }
  return false;
};

const shouldHideStipendAndExemption =
  Details?.BankStatement &&
  Details?.CompanyattendanceFile &&
  Details?.MonthlyReport &&
  Details?.SalarySlipFile;


  return (
    <>
      <Snackbar
        open={ErroropenToast}
        autoHideDuration={3000}
        onClose={() => setErrorOpenToast(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setErrorOpenToast(false)} severity="error" sx={{ width: "150%" }}>
          Please choose a PDF file only.
        </Alert>

      </Snackbar>
      <Snackbar
        open={filesizeopenToast}
        autoHideDuration={3000}
        onClose={() =>  setfilesizeOpenToast(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setErrorOpenToast(false)} severity="error" sx={{ width: "150%" }}>
          file size should be not more than 5 Mb.
        </Alert>

      </Snackbar>
       <Snackbar
              open={openToast}
              autoHideDuration={8000}
              onClose={() => setOpenToast(false)}
              anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
              <MuiAlert
                onClose={() => setOpenToast(false)}
                severity="success"
                sx={{ width: "100%" }}
              >
                {Message}
              </MuiAlert>
            </Snackbar>
      <Box>
     <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center",p:"10px" }}>
  <Icon
    icon="ion:arrow-back-circle-outline"
    height={28}
    style={{
     
      cursor: "pointer", 
    }}
  onClick={onBack} 
  />
</Box>

     {/* <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center",p:"10px" }}>
 <button onClick={() => router.back()}>
      Back
    </button>
</Box> */}

      
        {/* code for mode of salary */}
   
                {!exemption && (
        <Box
          sx={{
            color: (theme) =>
              theme.palette.mode === "dark" ? "#fff" : "#000",
            fontWeight: "bold",
            textAlign: { xs: "center", sm: "center" },
            display: "flex",
            alignItems: "center",
            gap: 2,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <Typography
            sx={{
              fontWeight: "bold",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            <CurrencyExchangeIcon
              sx={{ marginRight: 1, color: "goldenrod" }}
            />
            Mode of Salary:
          </Typography>

        
          <FormControl>
  <RadioGroup
    row
    aria-labelledby="demo-row-radio-buttons-group-label"
    name="row-radio-buttons-group"
    value={salaryMode}
    onChange={handleSalaryModeChange}
  >
    <FormControlLabel
      value="Online"
      control={<Radio />}
      label="Online"
      disabled={
       data.IsExemption==="No" && data.salaryMode !==null
      }
    />
    <FormControlLabel
      value="Offline"
      control={<Radio />}
      label="Offline"
      disabled={
     data.IsExemption==="No" && data.salaryMode !==null
      }
    />
  </RadioGroup>


</FormControl>

        </Box>
)}
        {/* code for upload all documents */}
        <Box 
        sx={{
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent:"space-evenly",
    
 
    padding: 4,               
    backgroundColor: "#fff", 
    gap: 3,
    mt:"15px",
    m: { xs: "24px", sm: "40px", md: "12px" },
 
  }}

  >
    
          {/* When exemption is ON */}
          {exemption && (
            <>

              <Box 
              sx={{ display: "flex", flexDirection: "column", gap: 1.2, mb: 3 }}
              >
                <Box sx={{  display: "flex", alignItems: "center", gap: 1.5  }}>
                  <ReceiptIcon
                    sx={{
                      color: "white",
                      bgcolor: "#FFC107",
                      borderRadius: "50%",
                      padding: "4px",
                      height: "30px",
                      width: "30px",
                    }}
                  />
                   <Typography variant="body2">Monthly Report</Typography>
                </Box>

                <Box sx={{  display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                  {Details.EnableMonthlyReport === 1 && (
                    <>
                          <Box

>
                      <Button variant="contained" component="label"  disabled={
        data.EnableRow === 1
      }>
                       <Icon icon="ep:upload-filled" height={20}/>
                        <input
                          type="file"
                          hidden
                          onChange={(e) => handleFileChange(e, "Monthly Report")}
  
                        />
                      </Button>

                      {monthlyreport && (
                        <Typography
                          variant="body2"
                          sx={{ maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flexDirection: { xs: "row", sm: "row" }, textAlign:"center" }}
                        >
                          {monthlyreport.name}
                        </Typography>
                      )}
                      </Box>
                    </>
                  )}

                  {Details.EnableMonthlyReport === 0 && monthlyreport && (
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleViewFile("Monthly Report")}
                     sx={{ mt: "10px", ml: 1 }}
                    >
                      View
                    </Button>
                  )}
                </Box>
              </Box>
 




              <Box sx={{display: "flex", flexDirection: "column", gap: 1, mb: 2}}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <BusinessIcon
                    sx={{
                      color: "white",
                      bgcolor: "#FF6B6B",
                      borderRadius: "50%",
                      padding: "4px",
                      height: "30px",
                      width: "30px",
                    }}
                  />
                  <Typography>Company Attendance</Typography>
                </Box>

                <Box sx={{  display: "flex", flexDirection: "column", alignItems: "center", gap: 1  }}>

                  {Details.EnableCompanyattendanceFile === 1 && (
                    <>
                    <Box>
                      <Button variant="contained" component="label"  disabled={
        data.EnableRow === 1
      }>
                       <Icon icon="ep:upload-filled" height={20}/>
                        <input
                          type="file"
                          hidden
                          onChange={(e) => handleFileChange(e, "Company Attendance")}
      
                        />
                      </Button>
                      {attendance && (
                        <Typography
                          variant="body2"
                          sx={{ maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flexDirection: { xs: "row", sm: "row" },textAlign:"center"   }}
                        >
                          {attendance.name}
                        </Typography>
                      )}
                      </Box>
                    </>
                  )}


                  {Details.EnableCompanyattendanceFile === 0 && attendance && (
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleViewFile("Company Attendance")}
                          sx={{ mt: "10px", ml: 1 }}
                    >
                      View
                    </Button>
                  )}
                </Box>
              </Box>

            </>
          )}

          {/* When exemption is OFF */}
          {!exemption && (
            <>
              {salaryMode === "Offline" && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <DocumentScannerOutlinedIcon
                      sx={{
                        color: "white",
                        bgcolor: "#007BFF",
                        borderRadius: "50%",
                        padding: "4px",
                        height: "30px",
                        width: "30px",
                      }}
                    />
                    <Typography>Supporting Document</Typography>
                  </Box>
                  <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1  }}>

                    {Details.EnableSalarySlipFile === 1 && (
                      <>
                      <Box>
                        <Button variant="contained" component="label"  disabled={
        data.EnableRow === 1
      }>
                         <Icon icon="ep:upload-filled" height={20}/>
                          <input
                            type="file"
                            hidden
                            onChange={(e) => handleFileChange(e, "Supporting Document")}
                             
                          />
                        </Button>
                        {supportdoc && (
                          <Typography
                            variant="body2"
                            sx={{ maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flexDirection: { xs: "row", sm: "row" }, textAlign:"center"  }}
                          >
                            {supportdoc.name}
                          </Typography>
                        )}
                        </Box>
                      </>
                    )}


                    {Details.EnableSalarySlipFile === 0 && salaryslip && (
                      <Button
                        variant="outlined"
                        color="primary"
                        size="small"
                        onClick={() => handleViewFile("Supporting Document")}
                            sx={{ mt: "10px", ml: 1 }}
                      >
                        View
                      </Button>
                    )}
                  </Box>
                </Box>
              )}

              {/* {salaryMode === "Online" && ( */}

            {salaryMode === "Online" && (
                <>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2}}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CurrencyRupeeIcon
                        sx={{
                          color: "white",
                          bgcolor: "#007BFF",
                          borderRadius: "50%",
                          padding: "4px",
                          height: "30px",
                          width: "30px",
                        }}
                      />
                      <Typography>Salary Slip</Typography>
                    </Box>

                    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>

                      {Details.EnableSalarySlipFile === 1 && (
                        <>
                        <Box>
                          <Button variant="contained" component="label"  disabled={
        data.EnableRow === 1
      }>
                           <Icon icon="ep:upload-filled" height={20}/>
                            <input
                              type="file"
                              hidden
                              onChange={(e) => handleFileChange(e, "Salary Slip")}
                              
                            />
                          </Button>
                          {salaryslip && (
                            <Typography
                              variant="body2"
                              sx={{ maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flexDirection: { xs: "row", sm: "row" },textAlign:"center"   }}
                            >
                              {salaryslip.name}
                            </Typography>
                          )}
                          </Box>
                        </>
                      )}


                      {Details.EnableSalarySlipFile === 0 && salaryslip && (
                        <Button
                          variant="outlined"
                          color="primary"
                          size="small"
                          onClick={() => handleViewFile("Salary Slip")}
                              sx={{ mt: "10px", ml: 1 }}
                        >
                          View
                        </Button>
                      )}
                    </Box>
                  </Box>

                  <Box sx={{display: "flex", flexDirection: "column", gap: 1, mb: 2}}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <AccountBalanceIcon
                        sx={{
                          color: "white",
                          bgcolor: "#6C757D",
                          borderRadius: "50%",
                          padding: "4px",
                          height: "30px",
                          width: "30px",
                        }}
                      />
                      <Typography>Bank Statement</Typography>
                    </Box>
                    <Box sx={{  display: "flex", flexDirection: "column", alignItems: "center", gap: 1  }}>

                      {Details.EnableBankStatement === 1 && (
                        <>
                        <Box>
                          <Button variant="contained" component="label"  disabled={
        data.EnableRow === 1
      }>
                            <Icon icon="ep:upload-filled" height={20}/>
                            <input
                              type="file"
                              hidden
                              onChange={(e) => handleFileChange(e, "Bank Statement")}
                                
                            />
                          </Button>
                          {bankstatement && (
                            <Typography
                              variant="body2"
                              sx={{ maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flexDirection: { xs: "row", sm: "row" }, textAlign:"center"  }}
                            >
                              {bankstatement.name}
                            </Typography>
                          )}
                          </Box>
                        </>
                      )}


                      {Details.EnableBankStatement === 0 && bankstatement && (
                        <Button
                          variant="outlined"
                          color="primary"
                          size="small"
                          onClick={() => handleViewFile("Bank Statement")}
                              sx={{ mt: "10px", ml: 1 }}
                        >
                          View
                        </Button>
                      )}
                    </Box>
                  </Box>
                </>
              )}  

              {/* Common for both */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2 }}>
  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
    <ReceiptIcon
      sx={{
        color: "white",
        bgcolor: "#FFC107",
        borderRadius: "50%",
        padding: "4px",
        height: "30px",
        width: "30px",
      }}
    />
    <Typography>Monthly Report</Typography>
  </Box>

  {/* Wrapper Box for Upload/View Section */}
  <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
    {Details.EnableMonthlyReport === 1 && (
      <>
        <Button
          variant="contained"
          component="label"
          disabled={data.EnableRow === 1}
        >
          <Icon icon="ep:upload-filled" height={20} />
          <input
            type="file"
            hidden
            onChange={(e) => handleFileChange(e, "Monthly Report")}
          />
        </Button>

        {monthlyreport && (
          <Typography
            variant="body2"
            sx={{
              maxWidth: 200,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              textAlign: "center",
            }}
          >
            {monthlyreport.name}
          </Typography>
        )}
      </>
    )}

    {Details.EnableMonthlyReport === 0 && monthlyreport && (
      <Button
        variant="outlined"
        color="primary"
        size="small"
        onClick={() => handleViewFile("Monthly Report")}
        sx={{ mt: "10px" }}
      >
        View
      </Button>
    )}
  </Box>
</Box>


              <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <BusinessIcon
                    sx={{
                      color: "white",
                      bgcolor: "#FF6B6B",
                      borderRadius: "50%",
                      padding: "4px",
                      height: "30px",
                      width: "30px",
                    }}
                  />
                  <Typography>Company Attendance</Typography>
                </Box>

                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1  }}>

                  {Details.EnableCompanyattendanceFile === 1 && (
                    <>
                    <Box>
                      <Button variant="contained" component="label"   disabled={
        data.EnableRow === 1
      }>
                        <Icon icon="ep:upload-filled" height={20}/>
                        <input
                          type="file"
                          hidden
                          onChange={(e) => handleFileChange(e, "Company Attendance")}
                          
                        />
                      </Button>
                      {attendance && (
                        <Typography
                          variant="body2"
                          sx={{ maxWidth: 200, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flexDirection: { xs: "row", sm: "row" }, textAlign:"center"  }}
                        >
                          {attendance.name}
                        </Typography>
                      )}
</Box>
                    </>
                  )}


                  {Details.EnableCompanyattendanceFile === 0 && attendance && (
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      onClick={() => handleViewFile("Company Attendance")}
                          sx={{ mt: "10px", ml: 1 }}
                    >
                      View
                    </Button>
                  )}
                </Box>
              </Box>

            </>
          )}
        </Box>

        <Divider sx={{ mt: 1 }} />
        {/* salary amount code  */}
        {data.EnableUpload === 1 && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
         mt:"10px",
            justifyContent: "center",
            width: "90%",
            margin: "0 auto",
            flexDirection: { xs: "column", sm: "row" },
          }}
        >
          <Box
            sx={{
              backgroundColor: "#007BFF",
              borderRadius: "50%",
              display: "flex",
              mt:"6px",
              alignItems: "center",
              justifyContent: "center",
              width: { xs: 20, sm: 30 },
              height: { xs: 20, sm: 30 },
            }}
          >
            <CurrencyRupeeIcon
              sx={{ color: "white", fontSize: { xs: 20, sm: 24 } }}
            />
          </Box>

          <Typography
            sx={{
              color: (theme) =>
                theme.palette.mode === "dark" ? "#fff" : "#000",
              fontWeight: "bold",
              textAlign: { xs: "center", sm: "left" }, 
              // mt:"5px",
            }}
          >
            Stipend Amount:
          </Typography>
          {/* <TextField
            label="Salary Amount"
            variant="outlined"
            name="salaryAmount"
            value={salaryamount

            }
            onChange={(e) => setsalaryamount(e.target.value)}
             disabled={
        data.EnableRow === 1
      }

            sx={{
              width: { xs: "100%", sm: "auto", },mt:"12px" // Full width on mobile
            }}
          /> */}
          <TextField
  label="Salary Amount"
  variant="outlined"
  name="salaryAmount"
  value={salaryamount}
  
  onChange={(e) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) { // Allows only numbers
      setsalaryamount(value);
    }
  }}
  disabled={
        data?.EnableRow === 1 ||
        ( data.ActionRequired === "Updation")
      }
  sx={{
    width: { xs: "100%", sm: "auto" },
    mt: "12px"
  }}
/>

        </Box>
        )}


       
{data.EnableUpload === 1 && (
        <Box
          sx={{
            mt: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
          }}
        >
          {/* Centered Switch */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Typography
              sx={{
                color: (theme) => (theme.palette.mode === "dark" ? "#fff" : "#000"),
                fontWeight: 500,
              }}
            >
              Exemption
            </Typography>
            <FormControlLabel
              control={
                <Switch
                  checked={exemption}
                  onChange={(e) => setExemption(e.target.checked)}
      //              
//          disabled={
//         data?.EnableRow === 1 ||
//         (data?.ActionRequired === "Updation" && data?.
// IsExemption
//  === "Yes" )
//       }
      disabled={
        data?.EnableRow === 1 ||
        ( data.ActionRequired === "Updation")
      }
         
                />
              }
              label=""
            />
          </Box>

          {/* Conditionally rendered fields */}
          {exemption && (
            <Box
  sx={{
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    gap: 2,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  }}
>
  <TextField
    sx={{ width: { xs: "100%", sm: "250px" } }} 
    label="Reason for exemption"
    variant="outlined"
    name="LeaveReason"
    value={exemptionreason}
    onChange={(e) => setexemptionreason(e.target.value)}
    disabled ={data.ExemptionReason !== null}
  />
  <TextField
    variant="outlined"
    size="small"
    type="date"
    value={toDate}
    onChange={(e) => setToDate(e.target.value)}
     disabled ={data.ExemptionLastDate !== null}
    sx={{
      width: "150px",
      "& .MuiInputBase-root": {
        fontSize: "13px",
        height: "35px",
      },
    }}
    InputLabelProps={{ shrink: true }}
  />
</Box>

          )}
        </Box>              
)}

        {/* Submit Button */}
        {data.EnableUpload === 1 && (
        <Button
          onClick={() => handleConfirm(request, data)}

          disabled={!isFormComplete()}

          sx={{
            display: "block",
            margin: "0 auto",
            borderRadius: 0,
            backgroundColor: "#007BFF",
            color: "white",
            width: "30%",
            mt: 3,
          }}
        >
          Submit
        </Button>

)}
      </Box>
    </>

  );
};



export default OJTFileUpload;




