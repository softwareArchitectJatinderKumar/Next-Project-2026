
// "use client";
// import { useState, useEffect } from "react";
// import {
//   Box,
//   Grid,
//   Typography,
//   Button,
//   TextField,
//   Checkbox,
//   FormControlLabel,
//   FormControl,
//   FormLabel,
//   MenuItem,
//   Select,
//   InputLabel,
//   Theme,
// } from "@mui/material";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { GetCheckOptedFacilitiesAction } from "@/app/actions/HostelFacilitiesCancellationAction/GetCheckOptedFacilitiesAction";
// import { GetCancelHostelFacilitiesgAction } from "@/app/actions/HostelFacilitiesCancellationAction/GetCancelHostelFacilitiesgAction";
// import { GetCheckAlreadyCancelledAction } from "@/app/actions/HostelFacilitiesCancellationAction/GetCheckAlreadyCancelledAction";

// export default function HostelPollingRefundForm() {
//   const { data: session } = useSession();
//   const [showRequestId, setShowRequestId] = useState(false);
//   const [showDOJ, setShowDOJ] = useState(false);
//   const [showOtherReason, setShowOtherReason] = useState(false);

//   // ✅ Formik setup
//   const formik = useFormik({
//     initialValues: {
//       option: "",
//       facilities: {
//         hostel: true, // always true

//       },
//       reason: "",
//       requestId: "",
//       doj: null,
//       otherReason: "",
//       remarks: "",
//     },
//     validationSchema: Yup.object().shape({
//       option: Yup.string().nullable(),
//       reason: Yup.string().required("Select reason"),
//       remarks: Yup.string().required("Enter remarks"),
//       requestId: Yup.string().when("reason", {
//         is: "InternshipOptional",
//         then: (schema) => schema.required("Request Id is required"),
//         otherwise: (schema) => schema.notRequired(),
//       }),
//       doj: Yup.date().nullable().when("reason", {
//         is: (val: string) =>
//           ["RAWE", "Exchange", "StudyAbroad", "InternshipMandatory", "CreditTransfer"].includes(val),
//         then: (schema) => schema.required("Date of Joining is required"),
//         otherwise: (schema) => schema.nullable(),
//       }),
//       otherReason: Yup.string().when("reason", {
//         is: "Other",
//         then: (schema) => schema.required("Enter other reason"),
//         otherwise: (schema) => schema.notRequired(),
//       }),
//     }),
//     onSubmit: async (values) => {
//       debugger;
//       GetCheckAlreadyCancelled();
      
    
//                 const payload = {
//                     Facilities: formik.values.facilities,
//                     Reason: formik.values.reason,
//                     RequestId: formik.values.requestId,
//                     Remarks: formik.values.remarks,
//                     OtherReason:formik.values.otherReason,
//                     Doj: formik.values.doj,
//                 };
    
//                 const token = session?.user?.token;
//                 if (!token) throw new Error('Token missing');
    
//                 const splitValue = token.split('NEXT2121ANG');
//                 const credentialsJson = JSON.stringify(payload);
//                 const { Data } = encryptData(credentialsJson, splitValue[1]);
    
//                 const response = await GetCancelHostelFacilitiesgAction(Data); 
    
//                 if (response?.status === 'success' && response.ApiData) {
//                     const splitValue2 = String(session?.user?.token).split('NEXT2121ANG');
//                     const decryptedData = decryptDataforResponse(response.ApiData, splitValue2[1]);
//                     const parsedData = JSON.parse(decryptedData);
//                     const msgObj = parsedData?.[0];
//                     const msg = msgObj?.msg;
    
    
//                 }
    
//                     // setSnackbar({
//                     //     open: true,
//                     //     message: msg || 'Meeting status updated successfully',
//                     //     severity: 'success'
//                     // });

//       console.log("Form Data Submitted:", values);
//       // TODO: Call your API endpoint here
//     },
//   });

// const GetCheckAlreadyCancelled = async () => {
//   debugger;
//     try {
//       const response = await GetCheckAlreadyCancelledAction();
//       if (response?.status === "success" && response.ApiData) {
//         const splitValue = String(session?.user?.token).split("NEXT2121ANG");
//         const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
//         // API returns an array
//         const parsedData = JSON.parse(decryptedData)[0];


//     return;

//       }
//     } catch (error) {
//       console.error("Error fetching Hostel Facilities:", error);
//     }
//   };


//   const GetCheckOptedFacilities = async () => {
//     try {
//       const response = await GetCheckOptedFacilitiesAction();
//       if (response?.status === "success" && response.ApiData) {
//         const splitValue = String(session?.user?.token).split("NEXT2121ANG");
//         const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);

//         // API returns an array
//         const parsedData = JSON.parse(decryptedData)[0];

//         // map yes/no to boolean but filter only 'yes'
//         const facilities: Record<string, boolean> = {};

//         Object.entries(parsedData).forEach(([key, value]) => {
//           if (String(value).toLowerCase() === "yes") {
//             facilities[key.toLowerCase()] = true;
//           }
//         });



//         // always include hostel
//         facilities["hostel"] = true;

//         formik.setFieldValue("facilities", facilities);
//       }
//     } catch (error) {
//       console.error("Error fetching Hostel Facilities:", error);
//     }
//   };


//   // ✅ Effect for reason-based field visibility
//   useEffect(() => {
//     GetCheckOptedFacilities();

//     const reason = formik.values.reason;
//     if (reason === "InternshipOptional") {
//       setShowRequestId(true);
//       setShowDOJ(false);
//       setShowOtherReason(false);
//     } else if (
//       ["RAWE", "Exchange", "StudyAbroad", "InternshipMandatory", "CreditTransfer"].includes(reason)
//     ) {
//       setShowRequestId(false);
//       setShowDOJ(true);
//       setShowOtherReason(false);
//     } else if (reason === "Other") {
//       setShowRequestId(false);
//       setShowDOJ(false);
//       setShowOtherReason(true);
//     } else {
//       setShowRequestId(false);
//       setShowDOJ(false);
//       setShowOtherReason(false);
//     }
//   }, [formik.values.reason]);

//   return (
//     <Box
//       sx={{
//         backgroundColor: (theme) => theme.palette.background.paper,
//         borderRadius: (theme: Theme) => theme.shape.borderRadius / 18,
//         p: "30px 25px 20px",
//         marginBottom: "30px",
//         position: "relative",
//         overflow: "hidden",
//       }}
//     >
//       <Typography variant="h5" align="center" color="error" gutterBottom>
//         CANCELLATION FORM FOR RESIDENTIAL/FOOD/LAUNDRY/GYM FACILITY
//       </Typography>
//       <Typography variant="subtitle1" align="center" gutterBottom>
//         SESSION 2025-2026
//       </Typography>

//       <form onSubmit={formik.handleSubmit}>

//         <FormControl fullWidth margin="normal">
//           <FormLabel>Hostel Facilities (Tick to cancel)</FormLabel>
//           <Grid container>
//             {Object.entries(formik.values.facilities).map(([key, checked]) => (
//               <Grid size={{ xs: 6 }} key={key}>
//                 <FormControlLabel
//                   control={
//                     <Checkbox
//                       checked={checked}

//                       onChange={(e) =>
//                         formik.setFieldValue(`facilities.${key}`, e.target.checked)
//                       }
//                     />
//                   }
//                   label={key.charAt(0).toUpperCase() + key.slice(1)}
//                 />
//               </Grid>
//             ))}
//           </Grid>
//         </FormControl>


//         {/* ✅ Reason */}
//         <FormControl fullWidth margin="normal">
//           <InputLabel>Reason</InputLabel>
//           <Select
//             name="reason"
//             value={formik.values.reason}
//             onChange={formik.handleChange}
//           >
//             <MenuItem value="">Select</MenuItem>
//             <MenuItem value="InternshipOptional">OJT/Internship (optional)</MenuItem>
//             <MenuItem value="InternshipMandatory">Internship (Mandatory)</MenuItem>
//             <MenuItem value="RAWE">RAWE</MenuItem>
//             <MenuItem value="Exchange">Semester Exchange</MenuItem>
//             <MenuItem value="StudyAbroad">Study Abroad</MenuItem>
//             <MenuItem value="CreditTransfer">Credit Transfer</MenuItem>
//             <MenuItem value="Other">Other</MenuItem>
//           </Select>
//           {formik.touched.reason && formik.errors.reason && (
//             <Typography color="error">{formik.errors.reason}</Typography>
//           )}
//         </FormControl>

//         {/* ✅ Request Id */}
//         {showRequestId && (
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Request Id"
//             name="requestId"
//             value={formik.values.requestId}
//             onChange={formik.handleChange}
//             error={formik.touched.requestId && Boolean(formik.errors.requestId)}
//             helperText={formik.touched.requestId && formik.errors.requestId}
//           />
//         )}

//         {/* ✅ Date of Joining */}
//         {showDOJ && (
//           <DatePicker
//             label="Date of Joining"
//             value={formik.values.doj}
//             onChange={(newValue) => formik.setFieldValue("doj", newValue)}
//             slotProps={{
//               textField: {
//                 fullWidth: true,
//                 margin: "normal",
//                 error: formik.touched.doj && Boolean(formik.errors.doj),
//                 helperText: formik.touched.doj && formik.errors.doj,
//               },
//             }}
//           />
//         )}

//         {/* ✅ Other Reason */}
//         {showOtherReason && (
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Other Reason"
//             name="otherReason"
//             value={formik.values.otherReason}
//             onChange={formik.handleChange}
//             error={formik.touched.otherReason && Boolean(formik.errors.otherReason)}
//             helperText={formik.touched.otherReason && formik.errors.otherReason}
//           />
//         )}

//         {/* ✅ Remarks */}
//         <TextField
//           fullWidth
//           multiline
//           rows={3}
//           margin="normal"
//           label="Remarks"
//           name="remarks"
//           value={formik.values.remarks}
//           onChange={formik.handleChange}
//           error={formik.touched.remarks && Boolean(formik.errors.remarks)}
//           helperText={formik.touched.remarks && formik.errors.remarks}
//         />

//         <Box textAlign="center" mt={3}>
//           <Button type="submit" variant="contained" color="primary">
//             Submit
//           </Button>
//           <Button
//             type="reset"
//             variant="outlined"
//             sx={{ ml: 2 }}
//             onClick={() => formik.resetForm()}
//           >
//             Reset
//           </Button>
//         </Box>
//       </form>
//     </Box>
//   );
// }


"use client";
import { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  FormControl,
  FormLabel,
  MenuItem,
  Select,
  InputLabel,
  Theme,
  Snackbar,
  Alert,
  Link,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { GetCheckOptedFacilitiesAction } from "@/app/actions/HostelFacilitiesCancellationAction/GetCheckOptedFacilitiesAction";
import { GetCancelHostelFacilitiesgAction } from "@/app/actions/HostelFacilitiesCancellationAction/GetCancelHostelFacilitiesgAction";
import { GetCheckAlreadyCancelledAction } from "@/app/actions/HostelFacilitiesCancellationAction/GetCheckAlreadyCancelledAction";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";

export default function HostelPollingRefundForm() {
  const { data: session } = useSession();
  const [showRequestId, setShowRequestId] = useState(false);
  const [showDOJ, setShowDOJ] = useState(false);
  const [showOtherReason, setShowOtherReason] = useState(false);

  // ✅ Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "info" | "warning",
  });

  const handleSnackbarClose = () =>
    setSnackbar((prev) => ({ ...prev, open: false }));

  // ✅ Formik setup
  const formik = useFormik({
    initialValues: {
      option: "",
      facilities: {
        hostel: true, // always true
      },
      reason: "",
      requestId: "",
      doj: null,
      otherReason: "",
      remarks: "",
    },
    validationSchema: Yup.object().shape({
      option: Yup.string().nullable(),
      reason: Yup.string().required("Select reason"),
      remarks: Yup.string().required("Enter remarks"),
      requestId: Yup.string().when("reason", {
        is: "InternshipOptional",
        then: (schema) => schema.required("Request Id is required"),
        otherwise: (schema) => schema.notRequired(),
      }),
      doj: Yup.date()
        .nullable()
        .when("reason", {
          is: (val: string) =>
            [
              "RAWE",
              "Exchange",
              "StudyAbroad",
              "InternshipMandatory",
              "CreditTransfer",
            ].includes(val),
          then: (schema) => schema.required("Date of Joining is required"),
          otherwise: (schema) => schema.nullable(),
        }),
      otherReason: Yup.string().when("reason", {
        is: "Other",
        then: (schema) => schema.required("Enter other reason"),
        otherwise: (schema) => schema.notRequired(),
      }),
    }),
    onSubmit: async (values) => {
      try {
        // ✅ First check if already cancelled
        debugger;
        const alreadyCancelled = await GetCheckAlreadyCancelled();
        if (alreadyCancelled?.id) {
          setSnackbar({
            open: true,
            message: alreadyCancelled.id,
            severity: "info",
          });
          return; // stop further submission
        }

        const payload = {
          Facilities: values.facilities,
          Reason: values.reason,
          RequestId: values.requestId,
          Remarks: values.remarks,
          OtherReason: values.otherReason,
          Doj: values.doj,
        };

        const token = session?.user?.token;
        if (!token) throw new Error("Token missing");

        const splitValue = token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(payload);
        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const response = await GetCancelHostelFacilitiesgAction(Data);

        if (response?.status === "success" && response.ApiData) {
          const splitValue2 = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue2[1]
          );
          const parsedData = JSON.parse(decryptedData);
          const msgObj = parsedData?.[0];
          const msg = msgObj?.msg;

          setSnackbar({
            open: true,
            message: msg || "Request submitted successfully",
            severity: "success",
          });
        } else {
          setSnackbar({
            open: true,
            message: "Something went wrong. Try again.",
            severity: "error",
          });
        }
      } catch (error) {
        console.error("Submit Error:", error);
        setSnackbar({
          open: true,
          message: "Error submitting form",
          severity: "error",
        });
      }
    },
  });

  // ✅ Check if already cancelled
  const GetCheckAlreadyCancelled = async () => {
    try {
      const response = await GetCheckAlreadyCancelledAction();
      if (response?.status === "success" && response.ApiData) {
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData)[0];
        return parsedData;
      }
    } catch (error) {
      console.error("Error fetching Hostel Facilities:", error);
    }
    return null;
  };

  // ✅ Get opted facilities
  const GetCheckOptedFacilities = async () => {
    try {
      const response = await GetCheckOptedFacilitiesAction();
      if (response?.status === "success" && response.ApiData) {
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );

        const parsedData = JSON.parse(decryptedData)[0];

        const facilities: Record<string, boolean> = {};

        Object.entries(parsedData).forEach(([key, value]) => {
          if (String(value).toLowerCase() === "yes") {
            facilities[key.toLowerCase()] = true;
          }
        });

        facilities["hostel"] = true; // always include hostel
        formik.setFieldValue("facilities", facilities);
      }
    } catch (error) {
      console.error("Error fetching Hostel Facilities:", error);
    }
  };

  // ✅ Effect for reason-based field visibility
  useEffect(() => {
    GetCheckOptedFacilities();

    const reason = formik.values.reason;
    if (reason === "InternshipOptional") {
      setShowRequestId(true);
      setShowDOJ(false);
      setShowOtherReason(false);
    } else if (
      ["RAWE", "Exchange", "StudyAbroad", "InternshipMandatory", "CreditTransfer"].includes(
        reason
      )
    ) {
      setShowRequestId(false);
      setShowDOJ(true);
      setShowOtherReason(false);
    } else if (reason === "Other") {
      setShowRequestId(false);
      setShowDOJ(false);
      setShowOtherReason(true);
    } else {
      setShowRequestId(false);
      setShowDOJ(false);
      setShowOtherReason(false);
    }
  }, [formik.values.reason]);

  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme: Theme) => Number(theme.shape.borderRadius) / 18,
        p: "30px 25px 20px",
        marginBottom: "30px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Typography variant="h5" align="center" color="error" gutterBottom>
        CANCELLATION FORM FOR RESIDENTIAL/FOOD/LAUNDRY/GYM FACILITY
      </Typography>
      <Typography variant="subtitle1" align="center" gutterBottom>
        SESSION 2025-2026
      </Typography>
       <Box textAlign="right">
 <Link
      href="/Static Information/HostelBookingFiles/Refund Policy 2024-2025.pdf"
      target="_blank"
      underline="none"
    >
      <Button
        variant="outlined"
        startIcon={<PictureAsPdfIcon />}
        sx={{
          fontWeight: 500,
          fontSize: "small",
          textTransform: "none",
        }}
      >
        Refund Guidelines
      </Button>
    </Link>
    </Box>
      <form onSubmit={formik.handleSubmit}>
        {/* ✅ Facilities */}
        <FormControl fullWidth margin="normal">
          <FormLabel>Hostel Facilities (Tick to cancel)</FormLabel>
          <Grid container>
            {Object.entries(formik.values.facilities).map(([key, checked]) => (
              <Grid size={{xs:6}} key={key}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={checked}
                      onChange={(e) =>
                        formik.setFieldValue(`facilities.${key}`, e.target.checked)
                      }
                    />
                  }
                  label={key.charAt(0).toUpperCase() + key.slice(1)}
                />
              </Grid>
            ))}
          </Grid>
        </FormControl>

        {/* ✅ Reason */}
        <FormControl fullWidth margin="normal">
          <InputLabel>Reason</InputLabel>
          <Select
            name="reason"
            value={formik.values.reason}
            onChange={formik.handleChange}
          >
            <MenuItem value="">Select</MenuItem>
            <MenuItem value="InternshipOptional">OJT/Internship (optional)</MenuItem>
            <MenuItem value="InternshipMandatory">Internship (Mandatory)</MenuItem>
            <MenuItem value="RAWE">RAWE</MenuItem>
            <MenuItem value="Exchange">Semester Exchange</MenuItem>
            <MenuItem value="StudyAbroad">Study Abroad</MenuItem>
            <MenuItem value="CreditTransfer">Credit Transfer</MenuItem>
            <MenuItem value="Other">Other</MenuItem>
          </Select>
          {formik.touched.reason && formik.errors.reason && (
            <Typography color="error">{formik.errors.reason}</Typography>
          )}
        </FormControl>

        {/* ✅ Request Id */}
        {showRequestId && (
          <TextField
            fullWidth
            margin="normal"
            label="Request Id"
            name="requestId"
            value={formik.values.requestId}
            onChange={formik.handleChange}
            error={formik.touched.requestId && Boolean(formik.errors.requestId)}
            helperText={formik.touched.requestId && formik.errors.requestId}
          />
        )}

        {/* ✅ Date of Joining */}
        {showDOJ && (
          <DatePicker
            label="Date of Joining"
            value={formik.values.doj}
            onChange={(newValue) => formik.setFieldValue("doj", newValue)}
            slotProps={{
              textField: {
                fullWidth: true,
                margin: "normal",
                error: formik.touched.doj && Boolean(formik.errors.doj),
                helperText: formik.touched.doj && formik.errors.doj,
              },
            }}
          />
        )}

        {/* ✅ Other Reason */}
        {showOtherReason && (
          <TextField
            fullWidth
            margin="normal"
            label="Other Reason"
            name="otherReason"
            value={formik.values.otherReason}
            onChange={formik.handleChange}
            error={formik.touched.otherReason && Boolean(formik.errors.otherReason)}
            helperText={formik.touched.otherReason && formik.errors.otherReason}
          />
        )}

        {/* ✅ Remarks */}
        <TextField
          fullWidth
          multiline
          rows={3}
          margin="normal"
          label="Remarks"
          name="remarks"
          value={formik.values.remarks}
          onChange={formik.handleChange}
          error={formik.touched.remarks && Boolean(formik.errors.remarks)}
          helperText={formik.touched.remarks && formik.errors.remarks}
        />

        <Box textAlign="center" mt={3}>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
          <Button
            type="reset"
            variant="outlined"
            sx={{ ml: 2 }}
            onClick={() => formik.resetForm()}
          >
            Reset
          </Button>
        </Box>
      </form>

      {/* ✅ Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
