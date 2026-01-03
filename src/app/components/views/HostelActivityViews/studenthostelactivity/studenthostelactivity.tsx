

"use client";
import React, { useState, useEffect } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  Box,
  TextField,
  FormControlLabel,
  FormGroup,
  Checkbox,
  Paper,
  Snackbar,
  Alert
} from "@mui/material";
import ChildCard from "@/app/components/shared/ChildCard";
import { ProfileState } from "@/store/store";
import { useSelector } from "@/store/hooks";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format, parse } from "date-fns";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import DynamicFormIcon from '@mui/icons-material/DynamicForm';
import { gethostelactivityAction } from "@/app/actions/hostelactivityAction/hostelactivity";
import { savehostelactivityAction } from "@/app/actions/hostelactivityAction/savehostelactivityAction";



const BCrumb = [
  { to: "/dashboard", title: "Home", icon: "ic:baseline-home" },
  { title: "Student Hostel Activity" },
];

// ✅ Define two categorized arrays
const financialReasons = ["Financial issue", "Education loan"];

const attendanceReasons = [
  "Medical issue",
  "Family/ Personal issue",
  "Pending duty leaves",
  "OJT/ Internship/ Placement",
  "Term off",
  "Indiscipline Case",
  "Any other",
];

type FormData = {
  name: string;
  registrationNo: string;
  currentAttendance: string;
  pendingFee: string;
  reasons: string;
  otherReason: string;
  feePaymentDate: string;
  attendanceAssuranceDate: string;
};

const StudentHostelActivityForm = ({ onDataFetched }: any) => {
  const [activeStep, setActiveStep] = useState(0);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [fee, setFee] = useState(false);
  const { data: session } = useSession();
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState<string | null>(null);
  const isDataFetched = React.useRef(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [details, setdetails] = useState<any[]>([]);




 
    const fetchData = async () => {
      if (isDataFetched.current) return;
      setLoading(true);
      try {
        const response = await gethostelactivityAction();

        let splitValue = String(session?.user?.token).split("NEXT2121ANG");

        if (response.status === "success") {
          const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
          const parsed = JSON.parse(decryptedData);
          // console.log("course", parsed);
          setdetails(parsed);
          onDataFetched(parsed);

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

  useEffect(() => {
    fetchData();
  }, [onDataFetched, session]);
  // Get data from Redux
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      registerationNumber: number;
      aggrAttendance: number;
      name: string;
      pendingFee: number;
    }[];
  };

  const firstProfile = profilee?.profileData?.[0] || {
    registerationNumber: "",
    name: "",
    aggrAttendance: "",
    pendingFee: "",
  };

  const [formData, setFormData] = useState<FormData>({
    name: "",
    registrationNo: "",
    currentAttendance: "",
    pendingFee: "",
    reasons: "",
    otherReason: "",
    feePaymentDate: "",
    attendanceAssuranceDate: "",
  });

  // Auto-fill from profile
  useEffect(() => {
    setFormData((prev) => {
      const updated = {
        ...prev,
        name: firstProfile.name || "",
        registrationNo: firstProfile.registerationNumber?.toString() || "",
        currentAttendance: firstProfile.aggrAttendance?.toString() || "",
        pendingFee: firstProfile.pendingFee?.toString() || "",
      };
      return JSON.stringify(prev) === JSON.stringify(updated) ? prev : updated;
    });
  }, [
    firstProfile.name,
    firstProfile.registerationNumber,
    firstProfile.aggrAttendance,
    firstProfile.pendingFee,
  ]);




  useEffect(() => {
    // console.log("formacess", details[0]?.isActiveForStudent?.toLowerCase())
    // console.log("formfee", details[0]?.isFeeUnderTaking?.toLowerCase())
    setVisible(details[0]?.isActiveForStudent?.toLowerCase() === "yes");
    setFee(details[0]?.isFeeUnderTaking?.toLowerCase() === "yes");
    // setVisible("yes" === "yes")
    // setFee("yes"==="yes")

  }, [details]);

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleReasonChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;

    setFormData((prev) => {
      if (checked) {
        return {
          ...prev,
          reasons: value,
          otherReason: value === "Any other" ? "" : "",
        };
      } else {
        return { ...prev, reasons: "", otherReason: "" };
      }
    });
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const reasonValue =
      formData.reasons === "Any other" && formData.otherReason
        ? `${formData.reasons}::${formData.otherReason}`
        : formData.reasons;

    const submitdata = {

      User: "",
      ID: details[0].id,
      StudentRemarks: remarks,
      StudentReason: reasonValue,
      DateByStudent: fee ? formData.feePaymentDate : formData.attendanceAssuranceDate,

    };

    if (!session || !session.user || !session.user.token) {
      throw new Error("Session or token is missing");
    }
    // console.log("submitdata", submitdata);
    const splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(submitdata);
    const { Data } = encryptData(credentialsJson, splitValue[1]);

    // console.log("JSON Data:", credentialsJson);
    // console.log("Encrypted Data:", Data);  
         const response = await savehostelactivityAction(Data);
        // console.log("Encrypted Datareposnse:", response);
        const token = String(session?.user?.token).split("NEXT2121ANG")[1];
        const decrypted = decryptDataforResponse(response.ApiData, token);
        const parsed = JSON.parse(decrypted);
        // console.log("save data response", parsed);
            isDataFetched.current = false;
          await fetchData();
       setSnackbarOpen(true);
  };

  const steps = [
    "Student Declaration",
    "Reasons for Low Attendance/Pending Fee",
    "Additional Details",
    "Review and Submit",
  ];

  // ✅ Step rendering
  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Student Declaration
            </Typography>
            <TextField
              label="Name"
              name="name"
              value={formData.name}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Registration Number"
              name="registrationNo"
              value={formData.registrationNo}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Current Attendance (%)"
              name="currentAttendance"
              value={formData.currentAttendance}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Pending Fee (Rs.)"
              name="pendingFee"
              value={formData.pendingFee}
              fullWidth
              margin="normal"
              InputProps={{ readOnly: true }}
            />
          </Box>
        );

      case 1:
        return (
          <Box sx={{ p: 3 }}>
            {fee ? (<Typography variant="h6" gutterBottom>
              Reasons for Pending Fee
            </Typography>) : (<Typography variant="h6" gutterBottom>
              Reasons for Low Attendance
            </Typography>)}

            {/* ✅ Dynamically use correct reason array */}
            <FormGroup>
              {(fee ? financialReasons : attendanceReasons).map((reason) => (
                <FormControlLabel
                  key={reason}
                  control={
                    <Checkbox
                      checked={formData.reasons === reason}
                      onChange={handleReasonChange}
                      value={reason}
                    />
                  }
                  label={reason}
                />
              ))}
            </FormGroup>

            {formData.reasons === "Any other" && (
              <TextField
                label="Please specify other reason"
                name="otherReason"
                value={formData.otherReason}
                onChange={handleInputChange}
                fullWidth
                margin="normal"
                multiline
                rows={2}
              />
            )}
          </Box>
        );

      case 2:
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Additional Details
            </Typography>

            {/* ✅ Fee Assurance */}
            {financialReasons.includes(formData.reasons) && (
              <>
                <Typography variant="subtitle1" gutterBottom>
                  Fee Payment Assurance
                </Typography>
                <DatePicker
                  label="I will deposit my total outstanding dues by"
                  value={
                    formData.feePaymentDate
                      ? parse(formData.feePaymentDate, "dd-MM-yyyy", new Date())
                      : null
                  }
                  onChange={(newValue: Date | null) => {
                    setFormData((prev) => ({
                      ...prev,
                      feePaymentDate: newValue
                        ? format(newValue, "dd-MM-yyyy")
                        : "",
                    }));
                  }}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      margin: "normal",
                      placeholder: "DD-MM-YYYY",
                    },
                  }}
                />
              </>
            )}

            {/* ✅ Attendance Assurance */}
            {attendanceReasons.includes(formData.reasons) && (
              <>
                <Typography variant="subtitle1" gutterBottom>
                  Attendance Assurance
                </Typography>
                <DatePicker
                  disablePast
                  label="I will attend classes regularly from"
                  value={
                    formData.attendanceAssuranceDate
                      ? parse(
                        formData.attendanceAssuranceDate,
                        "dd-MM-yyyy",
                        new Date()
                      )
                      : null
                  }
                  onChange={(newValue: Date | null) => {
                    setFormData((prev) => ({
                      ...prev,
                      attendanceAssuranceDate: newValue
                        ? format(newValue, "dd-MM-yyyy")
                        : "",
                    }));
                  }}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      margin: "normal",
                      placeholder: "DD-MM-YYYY",
                    },
                  }}
                />
              </>
            )}

            <TextField
              fullWidth
              label="Remarks "
              name="Remarks"
              multiline
              rows={4}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              margin="normal"

            />
          </Box>
        );

      case 3:
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Review Your Information
            </Typography>

            <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
              <Typography>
                I <b>{formData.name || "____________"}</b> bearing registration No{" "}
                <b>{formData.registrationNo || "______________"}</b> studying in Lovely
                Professional University, hereby state that my current attendance is{" "}
                <b>{formData.currentAttendance || "____"}%</b> and pending fee is{" "}
                <b>{formData.pendingFee || "____"}</b>.
              </Typography>
            </Paper>

            <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
              <Typography variant="subtitle1">Reasons Selected</Typography>
              <Typography>- {formData.reasons || "_________"}</Typography>
              {formData.reasons === "Any other" && formData.otherReason && (
                <Typography>Other reason: {formData.otherReason}</Typography>
              )}
            </Paper>

            {/* ✅ Fee Declaration */}
            {financialReasons.includes(formData.reasons) && (
              <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
                <Typography variant="subtitle1">Pending Fee Declaration</Typography>
                <Typography>
                  I assure that I will deposit my total outstanding dues by{" "}
                  <b>{formData.feePaymentDate || "________"}</b> along with applicable
                  late fee, failing which university reserves the rights to freeze my
                  academic activities.
                </Typography>
              </Paper>
            )}

            {/* ✅ Attendance Declaration */}
            {attendanceReasons.includes(formData.reasons) && (
              <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
                <Typography variant="subtitle1">
                  Low Attendance Declaration
                </Typography>
                <Typography>
                  I am aware about my low attendance and assure to the university that I
                  will attend my classes regularly from{" "}
                  <b>{formData.attendanceAssuranceDate || "________"}</b> and take full
                  responsibility for any academic loss due to shortage of attendance.
                </Typography>
              </Paper>
            )}
          </Box>
        );

      default:
        return "Unknown step";
    }
  };

  return (
    <>
      <Breadcrumb
        title="Student Hostel Activity"
        items={BCrumb}
        titleIcon="material-symbols:hotel"
      />
      <ChildCard>
        {visible ? (
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box sx={{ width: "100%", maxWidth: 800, mx: "auto", my: 4 }}>
              <Stepper activeStep={activeStep} alternativeLabel>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>

              <Paper elevation={3} sx={{ p: 2, my: 3 }}>
                {getStepContent(activeStep)}
              </Paper>

              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Button
                  disabled={activeStep === 0}
                  onClick={handleBack}
                  variant="outlined"
                >
                  Back
                </Button>

                {activeStep === steps.length - 1 ? (
                  <Button variant="contained" color="primary" onClick={handleSubmit}>
                    Submit
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleNext}
                    disabled={
                      (activeStep === 0 &&
                        (!formData.name || !formData.registrationNo)) ||
                      (activeStep === 1 && formData.reasons.length === 0) ||
                      (activeStep === 2 &&
                        ((financialReasons.includes(formData.reasons) &&
                          !formData.feePaymentDate) ||
                          (attendanceReasons.includes(formData.reasons) &&
                            !formData.attendanceAssuranceDate)))
                    }
                  >
                    Next
                  </Button>
                )}
              </Box>

              <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000}
                onClose={() => setSnackbarOpen(false)}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
              >
                <Alert severity="success" onClose={() => setSnackbarOpen(false)}>
                  Form submitted successfully!
                </Alert>
              </Snackbar>
            </Box>
          </LocalizationProvider>
        ) : (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              textAlign: "center",
              py: 4,
              px: 2,
            }}
          >
            <DynamicFormIcon sx={{ fontSize: 60, color: "#9e9e9e", mb: 2 }} />
            <Typography variant="h6" color="textSecondary" fontWeight="bold">
              No Form Available Currently
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={1}>
              You currently do not have access to the form.
            </Typography>
          </Box>
        )}
      </ChildCard>
    </>
  );
};

export default StudentHostelActivityForm;
