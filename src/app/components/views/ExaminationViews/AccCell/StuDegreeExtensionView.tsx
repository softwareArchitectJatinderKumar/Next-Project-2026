"use client";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { AppState, ProfileState } from "@/store/store";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
  useTheme,
  Button,
  Checkbox,
  CircularProgress,
  Divider,
  Dialog,
  IconButton,
  useMediaQuery,
} from "@mui/material";
import Image from "next/image";
import { useSelector } from "react-redux";
import { Stepper, Step, StepLabel } from "@mui/material";
import {
  AssignmentTurnedIn,
  HourglassTop,
  DoneAll,
  Verified,
} from "@mui/icons-material";
import CancelIcon from "@mui/icons-material/Cancel";
import { useEffect, useState } from "react";
import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
import CustomFormLabel from "@/app/components/forms/theme-elements/CustomFormLabel";
import ParentCard from "@/app/components/shared/ParentCard";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { getStudentDetailsAction } from "@/app/actions/examination/AccCell/getstudentdetailsAction";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import {
  StudentApplicationList,
  StudentDetails,
} from "@/app/api/interfaces/Examination/studentdegreeextensioninterface";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { insertStudentApplicationAction } from "@/app/actions/examination/AccCell/insertstudentapplicationAction";
import { Snackbar, Alert } from "@mui/material";
import { getStudentApplicationListAction } from "@/app/actions/examination/AccCell/getStudentApplicationListAction";
import StuDegreeExtensionApplication from "./popup/StuDegreeExtensionApplication";
import { File } from "buffer";
// import { uploadFileActions } from "@/app/actions/fileuplaodAction/uploadFileActions";
const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});
const StuDegreeExtension = () => {
  const [loading, setLoading] = useState<{ button: boolean; normal: boolean }>({
    button: false,
    normal: false,
  });
  const { data: session } = useSession();
  const [studentDetails, setStudentDetails] = useState<StudentDetails[] | null>(
    null
  );
  const [studentApplicationList, setStudentApplicationList] = useState<
    StudentApplicationList[] | null
  >(null);
  const customizer = useSelector((state: AppState) => state.customizer);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success"
  );
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const theme = useTheme();
  const borderColor = theme.palette.divider;
  const isSmallScreen = useMediaQuery(theme.breakpoints.up("sm"));

  useEffect(() => {
    fetchStudentDetails();
    fetchStudentApplications();
  }, []);

  const fetchStudentDetails = async () => {
    try {
      setLoading({ button: false, normal: true });
      const res = await getStudentDetailsAction();
      let splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decData);
      console.log("getStudentDetailsAction", parsedData);
      setStudentDetails(parsedData);
    } catch (error) {
    } finally {
      setLoading({ button: false, normal: false });
    }
  };

  const fetchStudentApplications = async () => {
    try {
      setLoading({ button: false, normal: true });
      const res = await getStudentApplicationListAction();
      let splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decData);
      setStudentApplicationList(parsedData);
      console.log("getStudentApplicationListAction", parsedData);
    } catch (error) {
    } finally {
      setLoading({ button: false, normal: false });
    }
  };

  // const submitApplication = async (values: any) => {
  //   try {
  //     setLoading({ button: true, normal: false });

  //     const uploadedFilePath = await uploadFileActions(values.files);
  //     if (!uploadedFilePath) {
  //       setSnackbarSeverity("error");
  //       setSnackbarMessage("File upload failed. Please try again.");
  //       setSnackbarOpen(true);
  //       return;
  //     } else {
  //       console.log(
  //         "Uploaded File Path in submitApplication:",
  //         uploadedFilePath
  //       );
  //     }

  //     const formfields = {
  //       Vid: 12322278,
  //       ContactNo: values.StudentMobile,
  //       Email: values.StudentEmail,
  //       ParentContactNo: values.ParentContact,
  //       ApplicationFile: uploadedFilePath,
  //       ExtendedYear: values.ExtendedYear.toString(),
  //     };

  //     console.log("Final Form Fields:", formfields);
  //     // console.log("uploadRes:", uploadRes);
  //     console.log("formfields:", formfields);
  //     console.log(
  //       "typeof formfields.files:",
  //       typeof formfields.ApplicationFile
  //     );

  //     if (!session?.user?.token) throw new Error("Token is undefined");
  //     let splitValue = session.user.token.split("NEXT2121ANG");
  //     const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);
  //     console.log("Encrypted Data:", Data);
  //     const res = await insertStudentApplicationAction(Data);
  //     console.log("insertStudentApplicationAction", res);
  //     if (res.status === "success" && res.ApiData) {
  //       const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
  //       setSnackbarSeverity("success");
  //       setSnackbarMessage("Application submitted successfully!");
  //       setSnackbarOpen(true);
  //       // fetchStudentDetails();
  //       // fetchStudentApplications();
  //     } else {
  //       setSnackbarSeverity("error");
  //       setSnackbarMessage("Something went wrong. Please try again.");
  //       setSnackbarOpen(true);
  //     }
  //   } catch (error) {
  //     console.error("Error submitting application:", error);
  //   } finally {
  //     setLoading({ button: false, normal: false });
  //   }
  // };

  const validationSchema = Yup.object().shape({
    StudentMobile: Yup.string()
      .matches(/^\d{10}$/, "Enter a valid 10-digit mobile number")
      .required("Mobile number is required"),

    ParentContact: Yup.string()
      .matches(/^\d{10}$/, "Enter a valid 10-digit parent number")
      .required("Parent contact is required"),

    StudentEmail: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    agreeToTerms: Yup.boolean().oneOf([true], "You must accept the terms"),
  });

  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      name: string;
    }[];
  };

  const BCrumb = [
    {
      to: "/dashboard",
      title: "Home",
    },
    {
      title: "Degree Extension",
    },
  ];
  const stepsTrack = [
    { label: "Submitted", icon: <AssignmentTurnedIn /> },
    { label: "Under Review", icon: <HourglassTop /> },
    { label: "Approved", icon: <DoneAll /> },
    { label: "Verified", icon: <Verified /> },
  ];
  if (
    studentApplicationList?.[studentApplicationList.length - 1]?.Status === "0"
  ) {
    stepsTrack.push({ label: "Rejected", icon: <CancelIcon /> }); // Add the "Rejected" step if Status is 4
  }
  const statusFromAPI =
    studentApplicationList?.[studentApplicationList.length - 1]?.Status || "5";
  const activeStepStatus = parseInt(statusFromAPI); // convert to number
  const completedSteps: Record<number, boolean> = Array.from(
    { length: activeStepStatus },
    (_, i) => i
  ).reduce(
    (acc, curr) => ({ ...acc, [curr]: true }),
    {} as Record<number, boolean>
  );
  return (
    <>
      {loading.normal ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Breadcrumb title="Degree Extension" items={BCrumb} />
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 12, md: 4 }} sx={{ display: "flex" }}>
              <Card
                sx={{
                  padding: 0,
                  border: !customizer.isCardShadow
                    ? `1px solid ${borderColor}`
                    : "none",
                  overflow: "hidden",
                  backgroundColor: "background.paper",
                }}
                elevation={customizer.isCardShadow ? 9 : 0}
                variant={!customizer.isCardShadow ? "outlined" : undefined}
              >
                <CardContent>
                  <Box display="flex" alignItems="center" gap={2} mb={2}>
                    <Avatar
                      src="/images/profile/user3.jpg"
                      sx={{
                        width: 64,
                        height: 64,
                        border: "2px solid",
                        borderColor: "info.main",
                      }}
                    />
                    <Box>
                      <Typography variant="h6" fontWeight={600}>
                        {profilee.profileData[0]?.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        fontWeight={500}
                      >
                        Application Summary
                      </Typography>
                    </Box>
                  </Box>
                  <Box
                    mt={3}
                    p={2}
                    borderRadius={2}
                    bgcolor="info.light"
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    onClick={() => {
                      if (studentApplicationList) handleOpen();
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={1}>
                      <Avatar
                        sx={{
                          bgcolor: "info.main",
                          width: 48,
                          height: 48,
                        }}
                      >
                        <AssignmentTurnedIn
                          sx={{ width: 20, height: 20, color: "#fff" }}
                        />
                      </Avatar>
                      <Typography variant="subtitle1" fontWeight={500}>
                        Applications Submitted
                      </Typography>
                    </Box>

                    <Typography
                      variant="h5"
                      fontWeight={700}
                      color="warning.main"
                      sx={{ minWidth: "40px", textAlign: "right" }}
                    >
                      {studentApplicationList?.length
                        ? studentApplicationList.length
                        
                        : 0}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 8 }} sx={{ display: "flex" }}>
              <Card
                sx={{
                  padding: 0,
                  border: !customizer.isCardShadow
                    ? `1px solid ${borderColor}`
                    : "none",
                  position: "relative",
                  width: "100%",
                }}
                elevation={customizer.isCardShadow ? 9 : 0}
                variant={!customizer.isCardShadow ? "outlined" : undefined}
              >
                <Image
                  src="/images/backgrounds/top-info-shape.png"
                  alt="Background Shape"
                  className="top-img"
                  width={59}
                  height={81}
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    zIndex: 0,
                    opacity: 0.2,
                  }}
                />

                <CardContent
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    px: { xs: 2, sm: 3 },
                    py: { xs: 2.5, sm: 3 },
                  }}
                >
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", sm: "center" }}
                    mb={{ xs: 2.5, sm: 2 }}
                    flexDirection={{ xs: "column", sm: "row" }}
                    gap={{ xs: 2, sm: 2 }}
                  >
                    {/* Left: Title with Icon */}
                    <Box
                      display="flex"
                      alignItems="center"
                      gap={{ xs: 1.5, sm: 2 }}
                    >
                      <Avatar
                        sx={{
                          bgcolor: "info.main",
                          width: { xs: 40, sm: 48 },
                          height: { xs: 40, sm: 48 },
                        }}
                      >
                        <AssignmentTurnedIn
                          sx={{
                            width: { xs: 20, sm: 24 },
                            height: { xs: 20, sm: 24 },
                            color: "#fff",
                          }}
                        />
                      </Avatar>
                      <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{ fontSize: { xs: "1.1rem", sm: "1.25rem" } }}
                      >
                        Application Status
                      </Typography>
                    </Box>

                    {/* Right: Applications Summary */}
                    <Box
                      px={{ xs: 1.5, sm: 2 }}
                      py={{ xs: 1.25, sm: 1.5 }}
                      borderRadius={2}
                      bgcolor="info.light"
                      display="flex"
                      alignItems="center"
                      sx={{
                        minWidth: { xs: "100%", sm: 180 },
                        boxShadow: 1,
                        width: { xs: "100%", sm: "auto" },
                      }}
                    >
                      <Box
                        display="flex"
                        alignItems="center"
                        gap={{ xs: 1, sm: 1 }}
                        flexGrow={1}
                      >
                        <Avatar
                          sx={{
                            bgcolor: "info.main",
                            width: { xs: 28, sm: 32 },
                            height: { xs: 28, sm: 32 },
                          }}
                        >
                          <CalendarMonthIcon
                            fontSize="small"
                            sx={{
                              color: "#fff",
                              fontSize: { xs: "1rem", sm: "1.25rem" },
                            }}
                          />
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography
                            variant="body2"
                            fontWeight={500}
                            sx={{ fontSize: { xs: "0.8rem", sm: "0.875rem" } }}
                          >
                            Submission Date
                          </Typography>
                          <Typography
                            variant="subtitle2"
                            fontWeight={600}
                            color="warning.main"
                            sx={{ fontSize: { xs: "0.85rem", sm: "0.9rem" } }}
                          >
                            {studentApplicationList?.length
                              ? studentApplicationList[
                                  studentApplicationList.length - 1
                                ]?.EntryDate
                              : "N/A"}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Box>

                  {/* Stepper - Vertical on mobile, Horizontal on desktop */}
                  <Stepper
                    activeStep={activeStepStatus}
                    alternativeLabel={false}
                    orientation={isSmallScreen ? "horizontal" : "vertical"}
                    sx={{
                      mt: { xs: 3, sm: 5 },
                      "& .MuiStepConnector-root": {
                        ml: { xs: 2, sm: 0 },
                      },
                      "& .MuiStepLabel-iconContainer": {
                        pr: { xs: 1.5, sm: 1 },
                      },
                    }}
                  >
                    {stepsTrack.map((step, index) => (
                      <Step key={index} completed={!!completedSteps[index]}>
                        <StepLabel
                          icon={step.icon}
                          sx={{
                            // Active step styling
                            ...(index === activeStepStatus && {
                              ".MuiStepLabel-label": {
                                color: "black",
                                fontWeight: "bold",
                                fontSize: { xs: "0.9rem", sm: "1rem" },
                              },
                            }),
                            // All steps label styling
                            ".MuiStepLabel-label": {
                              fontSize: { xs: "0.85rem", sm: "0.95rem" },
                              lineHeight: 1.4,
                            },
                            // Vertical orientation spacing
                            "&.MuiStepLabel-vertical": {
                              textAlign: "left",
                            },
                          }}
                        >
                          {step.label}
                        </StepLabel>
                      </Step>
                    ))}
                  </Stepper>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <ParentCard title="Application Form">
                <Formik
                  enableReinitialize
                  initialValues={{
                    Vid: 0,
                    FileName: "testing.pdf",
                    StudentMobile: studentDetails?.[0]?.StudentMobile || "",
                    ParentContact: studentDetails?.[0]?.ParentContact || "",
                    StudentEmail: studentDetails?.[0]?.StudentEmail || "",
                    ExtendedYear: studentDetails?.[0]?.ExtendedYear || "0",
                    agreeToTerms: false,
                    files: null as File | null,
                  }}
                  validationSchema={validationSchema}
                  onSubmit={async () => {}}
                >
                  {({
                    values,
                    handleChange,
                    touched,
                    errors,
                    setFieldValue,
                    validateForm,
                  }) => (
                    <Form>
                      <Box width="100%" mt={-4}>
                        <CustomFormLabel htmlFor="StudentMobile">
                          Contact No
                        </CustomFormLabel>
                        <CustomTextField
                          id="StudentMobile"
                          name="StudentMobile"
                          fullWidth
                          value={values.StudentMobile}
                          onChange={handleChange}
                          error={
                            touched.StudentMobile &&
                            Boolean(errors.StudentMobile)
                          }
                          helperText={
                            touched.StudentMobile && errors.StudentMobile
                          }
                        />

                        <CustomFormLabel htmlFor="ParentContact">
                          Parent No
                        </CustomFormLabel>
                        <CustomTextField
                          id="ParentContact"
                          name="ParentContact"
                          fullWidth
                          value={values.ParentContact}
                          onChange={handleChange}
                          error={
                            touched.ParentContact &&
                            Boolean(errors.ParentContact)
                          }
                          helperText={
                            touched.ParentContact && errors.ParentContact
                          }
                        />

                        <CustomFormLabel htmlFor="StudentEmail">
                          Email ID
                        </CustomFormLabel>
                        <CustomTextField
                          id="StudentEmail"
                          name="StudentEmail"
                          type="email"
                          fullWidth
                          value={values.StudentEmail}
                          onChange={handleChange}
                          error={
                            touched.StudentEmail && Boolean(errors.StudentEmail)
                          }
                          helperText={
                            touched.StudentEmail && errors.StudentEmail
                          }
                        />

                        <CustomFormLabel htmlFor="files">
                          Upload Application Form
                        </CustomFormLabel>
                        <Box sx={{ mb: 2 }}>
                          <Button
                            component="label"
                            variant="outlined"
                            startIcon={<CloudUploadIcon />}
                          >
                            UploadFile
                            <VisuallyHiddenInput
                              type="file"
                              name="files"
                              onChange={(
                                event: React.ChangeEvent<HTMLInputElement>
                              ) => {
                                const file =
                                  event.currentTarget.files?.[0] ?? null;
                                const maxSize = 500 * 1024; // 500 KB

                                if (file) {
                                  if (file.size <= maxSize) {
                                    setFieldValue("files", file);
                                  } else {
                                    // Reject file and notify user
                                    setFieldValue("files", null);
                                    setSnackbarSeverity("error");
                                    setSnackbarMessage(
                                      "File must be less than 500 KB"
                                    );
                                    setSnackbarOpen(true);
                                    // Clear the input so user can re-select same file if needed
                                    event.currentTarget.value = "";
                                  }
                                } else {
                                  setFieldValue("files", null);
                                }
                              }}
                            />
                          </Button>

                          {values.files && (
                            <Box
                              sx={{
                                mt: 2,
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                              }}
                            >
                              <Typography variant="body2">
                                {values.files.name}
                              </Typography>
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() => setFieldValue("files", null)}
                              >
                                <CancelIcon fontSize="small" />
                              </IconButton>
                            </Box>
                          )}
                        </Box>

                        <Box display="flex" alignItems="center">
                          <Checkbox
                            name="agreeToTerms"
                            checked={values.agreeToTerms}
                            onChange={handleChange}
                          />
                          <Typography variant="subtitle1">
                            I hereby agree to the terms and consent to submit
                            the application.
                          </Typography>
                        </Box>
                        {touched.agreeToTerms && errors.agreeToTerms && (
                          <Typography color="error" variant="caption">
                            {errors.agreeToTerms}
                          </Typography>
                        )}
                        <Divider />
                        <Stack
                          direction="row"
                          justifyContent="flex-start"
                          mt={1}
                        >
                          <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            // disabled={
                            //   !studentDetails ||
                            //   studentDetails.length === 0 ||
                            //   studentDetails[0]?.ApplicationSubmitted ||
                            //   loading.button
                            // }
                            // onClick={async () => {
                            //   const errors = await validateForm();
                            //   if (Object.keys(errors).length === 0) {
                            //     await submitApplication(values as any);
                            //   } else {
                            //     setSnackbarSeverity("error");
                            //     setSnackbarMessage(
                            //       "Please fix the validation errors before submitting."
                            //     );
                            //     setSnackbarOpen(true);
                            //   }
                            // }}
                          >
                            {loading.button ? (
                              <CircularProgress size={24} color="inherit" />
                            ) : (
                              "Submit"
                            )}
                          </Button>
                        </Stack>
                      </Box>
                    </Form>
                  )}
                </Formik>
              </ParentCard>
            </Grid>
          </Grid>
        </>
      )}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000} // Hide after 6 seconds
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }} // Position at the bottom-center
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <StuDegreeExtensionApplication
          open={open}
          handleClose={handleClose}
          applicationList={studentApplicationList}
        />
      </Dialog>
    </>
  );
};

export default StuDegreeExtension;
