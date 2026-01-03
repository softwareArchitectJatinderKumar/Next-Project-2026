"use client";
import {
  Box,
  Divider,
  Grid,
  Typography,
  Link,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  useTheme,
  Snackbar,
  Alert,
  Stack,
  TextField,
  IconButton,
  Tooltip,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import Loader, { AppLoader } from "./loader";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import NoData from "./NoData";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useSession } from "next-auth/react";
import FileUpload from "./FileUpload";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { GetMoocCertificateApproval, GetMoocCertificateModel, GetStudentMoocData, SaveCertificateDetails } from "@/app/actions/MoocDataAction/MoocDataAction";
import { CertificateUploadRequest, studentViewMooc, viewData } from "./interfaces";


const commonCellStyles = {
  fontSize: {
    xs: "0.6rem",
    sm: "0.7rem",
    md: "0.8rem",
    lg: "0.9rem",
  },
  wordBreak: "break-word",
  textAlign: "center",
  whiteSpace: {
    xs: "normal",
    sm: "normal",
    md: "nowrap",
  },
};



const MoocViewSectionMobile = () => {
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      registerationNumber: number;
      name: string;
      programName: string;
      batchYear: number;
    }[];
  };

  const [openview, setOpenView] = useState(false);
  const [openUpload, setOpenUpload] = useState(false);
  const [selectedId, setSelectedId] = useState<string | number | null>(null);
  const theme = useTheme();
  const [viewData, setViewData] = useState<viewData[]>([]);
  const [studentViewMoocData, setStudentViewMoocData] =
    useState<studentViewMooc | null>(null);
  const isDataFetched = useRef(false);
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [openToast, setOpenToast] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileUploadRef = useRef<any>(null);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);



  const handleClose = () => {
    setOpenUpload(false);
  };


  // update - 08/12/2025
  useEffect(() => {
    isDataFetched.current = false;
    const fetchData = async () => {
      if (isDataFetched.current) return;
      if (!session?.user?.token) {
        throw new Error("Session or token is missing");
      } else {
        try {
          setLoading(true);

          const formfields = {
            routeKey: "mooc.GetMoocCertificateModel",
            method: "Get",
            body: {
            },
            IsFormData: false,
            IsQueryString: false
          }
          let splitValue = session.user.token.split("NEXT2121ANG");
          const credentialsJson = JSON.stringify(formfields);
          const { Data } = encryptData(credentialsJson, splitValue[1]);

          const [GetMoocCertificateModelResponse] = await Promise.all([
            GetMoocCertificateModel(Data),
          ]);

          if (GetMoocCertificateModelResponse.status === "success") {
            const decryptedGetMoocCertificateModel = decryptDataforResponse(
              GetMoocCertificateModelResponse?.ApiData,
              splitValue[1]
            );

            const parsedGetMoocCertificateModel = JSON.parse(
              decryptedGetMoocCertificateModel
            );
            if (parsedGetMoocCertificateModel[0].length === 0) {
              setViewData([]);
            } else {
              setViewData(parsedGetMoocCertificateModel);

            }
          } else {
            setError(GetMoocCertificateModelResponse.message);
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : "Unknown error occurred");
        } finally {
          setLoading(false);
          isDataFetched.current = true;
        }
      }
    }

    if (session?.user?.token) {
      fetchData();
    }
  }, [session?.user]);

  const handleViewDialog = (Id: string) => {
    isDataFetched.current = false;
    fetchStudentMoocDetails(Id);
    setOpenView(true);
  };

  const handleViewCloseDialog = () => setOpenView(false);

  const selectedItem = viewData.find((v) => v.id === selectedId)

  useEffect(() => {
    if (selectedItem?.certificate) {
      setSnackbarOpen(true);
    }
  }, [selectedItem]);

  const handleClose1 = (_event?: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === "clickaway") { return };
    setSnackbarOpen(false);
  };

  const formik = useFormik<CertificateUploadRequest>({
    initialValues: {
      Id: selectedId,
      CompletionDate: "",
      CertSNo: "",
      CertRegNo: "",
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      CompletionDate: Yup.string()
        .matches(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
        .required("Date of issue is required"),
      CertSNo: Yup.string().required("Serial number is required"),
      CertRegNo: Yup.string().required("Student registration number is required"),
    }),

    // update - 08/12/2025
    onSubmit: async (values, { resetForm }) => {

      if (!session?.user?.token) {
        throw new Error("Session or token missing");
      } else {
        try {
          setLoading(true);
          setError(null);

          const uploadedFileValue = await fileUploadRef.current?.uploadFile();

          const token = session?.user?.token;

          if (!uploadedFileValue) {
            setError("Please upload a certificate file.");
            setOpenSnackbar(true);
            return;
          }
          setMessage("File uploaded successfully!");
          setOpenToast(true);

          if (!token) {
            setError("Session token missing");
            setOpenSnackbar(true);
            return;
          }

          const key = token.split("NEXT2121ANG")[1];

          const formData = {
            routeKey: "mooc.SaveCertificateDetails",
            method: "Post",
            body: {
              Id: selectedId,
              CertRegNo: values.CertRegNo,
              CertSNo: values.CertSNo,
              CompletionDate: values.CompletionDate,
              FileName: uploadedFileValue,
            },
            IsFormData: false,
            IsQueryString: false,
          };


          const encrypted = encryptData(JSON.stringify(formData), key);
          const response = await SaveCertificateDetails(encrypted.Data);

          if (response?.status === "success") {
            const decryptedData = decryptDataforResponse(response.ApiData, key);
            const parsedData = JSON.parse(decryptedData);

            setTimeout(() => {
              setMessage(parsedData?.Result ?? "Certificate uploaded successfully!");
              setOpenToast(true);
              setOpenUpload(false);
              resetForm();
            }, 1000);
          } else {
            throw new Error(response?.message || "Failed to upload certificate");
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : "Unknown error occurred");
          setOpenSnackbar(true);
        } finally {
          setLoading(false);
        }
      }
    }
  });



  const handleUploadCertificate = (id: string | number) => {
    setSelectedId(id);
    setOpenUpload(true);
  };

  //  update - 08/12/2025
  const fetchStudentMoocDetails = async (Id: string): Promise<void> => {
    if (!Id || isDataFetched.current) return;
    if (!session || !session.user || !session.user.token) {
      throw new Error("Session or token is missing");
    }
    else {
      try {
        setLoading(true);
        const formfields = {
          routeKey: "mooc.GetStudentMoocData",
          method: "Get",
          body: {
            Id: Id
          },
          IsFormData: false,
          IsQueryString: true
        };

        let splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const [moocViewResponse] = await Promise.all([
          GetStudentMoocData(Data),
        ]);



        if (moocViewResponse.status === "success") {
          const splitValue = String(session.user.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            moocViewResponse.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);


          setStudentViewMoocData(parsedData[0]);
        } else {
          setError(moocViewResponse.message);
        }


      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        setLoading(false);
        isDataFetched.current = true;
      }
    }
  }
  return (
    <>
      <>
        <Snackbar
          open={snackbarOpen}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          autoHideDuration={3000}
          onClose={handleClose1}
        >
          <Alert
            onClose={handleClose}
            severity="success"
            variant="filled"
            sx={{
              width: "100%",
              borderRadius: 2,
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Certificate Already Uploaded
          </Alert>
        </Snackbar>
        {loading ? (
          <AppLoader />
        ) : (
          <Box
            sx={{
              mt: "20px",
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {viewData.length > 0 ? (
              viewData.map((view, index) => (
                <Box
                  key={index}
                  sx={{
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 1.5,
                    p: { xs: 2, sm: 3 },
                    backgroundColor:
                      theme.palette.mode === "dark"
                        ? theme.palette.background.paper
                        : "#f9f9f9",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  {[
                    { label: "Term", value: view.session },
                    { label: "Verification ID", value: view.regNo },
                    { label: "Registered For", value: view.registerFor },
                    { label: "Name of Course", value: view.nameOfCourse },
                    { label: "Start Date", value: view.startDate },
                    { label: "End Date", value: view.endDate },
                    {
                      label: "Equivalent Course",
                      value: view.equivalentCourseCode,
                    },
                    {
                      label: "Certificate",
                      value: view?.certificate || null,
                      isLink: true,
                    },
                  ].map(({ label, value, isLink }, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "flex-start",
                        gap: 1,
                        width: "100%",
                        "@media screen and (max-width: 440px) and (max-height: 915px)":
                        {
                          flexDirection: "column",
                        },
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 600,
                          fontSize: "14px",
                          color: theme.palette.text.secondary,
                          minWidth: "150px",
                          flexShrink: 0,
                        }}
                      >
                        {label}:
                      </Typography>

                      {isLink && value ? (
                        <Link
                          href={value}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            fontSize: "14px",
                            color: theme.palette.primary.main,
                            textDecoration: "underline",
                            wordBreak: "break-word",
                            width: "100%",
                            "&:hover": {
                              color: theme.palette.primary.dark,
                            },
                          }}
                        >
                          View Certificate
                        </Link>
                      ) : (
                        <Typography
                          variant="body2"
                          sx={{
                            fontSize: "14px",
                            color: theme.palette.text.primary,
                            wordBreak: "break-word",
                            width: "100%",
                          }}
                        >
                          {value || "N/A"}
                        </Typography>
                      )}
                    </Box>
                  ))}

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      mt: 2,
                      width: "100%",
                    }}
                  >
                    <Box display="flex" gap={2}>
                      <Button
                        variant="outlined"
                        size="small"
                        sx={{
                          fontSize: "0.75rem",
                          px: 3,
                          textTransform: "capitalize",
                          color: theme.palette.primary.main,
                          borderColor: theme.palette.primary.main,
                          "&:hover": {
                            backgroundColor: theme.palette.primary.main,
                            color: "#fff",
                            borderColor: theme.palette.primary.dark,
                          },
                        }}
                        onClick={() => handleViewDialog(view.id.toString())}
                      >
                        View Details
                      </Button>

                      <Tooltip title="Upload Certificate">
                        <IconButton
                          onClick={() => handleUploadCertificate(view.id)}
                          color="primary"
                          sx={{
                            backgroundColor:
                              theme.palette.mode === "dark"
                                ? theme.palette.action.hover
                                : "#e3f2fd",
                            borderRadius: "50%",
                            padding: {
                              xs: "10px",
                              sm: "8px",
                            },
                            boxShadow: {
                              xs: 2,
                              sm: "none",
                            },
                            fontSize: {
                              xs: "1.4rem",
                              sm: "1rem",
                              md: "1.2rem",
                            },
                            "&:hover": {
                              backgroundColor:
                                theme.palette.mode === "dark"
                                  ? theme.palette.action.selected
                                  : "#bbdefb",
                            },
                          }}
                        >
                          <UploadFileIcon fontSize="inherit" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                </Box>
              ))
            ) : (
              <Typography
                variant="body1"
                sx={{
                  mt: 2,
                  textAlign: "center",
                  color: theme.palette.text.secondary,
                }}
              >
                No records found.
              </Typography>
            )}
          </Box>
        )}

        {/*VIEW MOOC DEATILS */}
        <Dialog
          open={openview}
          onClose={handleViewCloseDialog}
          fullWidth
          maxWidth="lg"
        >
          <DialogTitle
            sx={{ fontSize: "1.2rem", textAlign: "center", fontWeight: 600 }}
          >
            View Details
          </DialogTitle>
          <DialogContent
            dividers
            sx={{
              maxHeight: "65vh",
              overflowY: "auto",
              py: 2,
              px: 1.5,
            }}
          >
            <Grid container spacing={2}>
              {[
                { label: "Name", value: profilee?.profileData[0]?.name },
                {
                  label: "Reg No",
                  value: profilee?.profileData[0]?.registerationNumber,
                },
                {
                  label: "Programme",
                  value: profilee?.profileData[0]?.programName,
                },
                {
                  label: "Batch Year",
                  value: profilee?.profileData[0]?.batchYear,
                },
                {
                  label: "Registering For",
                  value: studentViewMoocData?.registerFor,
                },
                {
                  label:
                    "Organization/Institute/Platform offering MOOC/Certificate Course",
                  value: studentViewMoocData?.agencyName,
                },
                {
                  label: "Course Name",
                  value: studentViewMoocData?.nameOfCourse,
                },
                {
                  label: "Course URL",
                  value: studentViewMoocData?.url,
                  isLink: true,
                },
                {
                  label: "Platform Type",
                  value: studentViewMoocData?.agencyNation,
                },
                {
                  label: "Assessment Mode",
                  value: studentViewMoocData?.examPattern,
                },
                { label: "Start Date", value: studentViewMoocData?.startDate },
                { label: "End Date", value: studentViewMoocData?.endDate },
                { label: "Online Exam Mode", value: studentViewMoocData?.isProctored },
                {
                  label: "Equivalent Course Code",
                  value: studentViewMoocData?.equivalentCourseCode,
                },
                {
                  label: "Syllabus Match (%)",
                  value: studentViewMoocData?.isSyllabusMapped,
                },
                {
                  label: "Certificate Issue Date",
                  value: studentViewMoocData?.completionDate,
                },
                {
                  label: "Certificate Serial No",
                  value: studentViewMoocData?.certSNo,
                },
                {
                  label: "Certificate Reg. No",
                  value: studentViewMoocData?.certRegNo,
                },
                {
                  label: "Uploaded Certificate",
                  value: studentViewMoocData?.certFile,
                  isLink: true,
                },
                { label: "Verified", value: studentViewMoocData?.verify },
                {
                  label: "Verification Remarks",
                  value: studentViewMoocData?.verifyRemarks,
                },
              ].map((item, index) => (
                <Grid size={{ xs: 12, sm: 6 }} key={index}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "10px",
                      flexWrap: "wrap",
                      borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
                      py: 2,
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        maxWidth: "168px",
                        wordBreak: "break-word",
                        fontWeight: 700,
                        color: "text.primary",
                      }}
                    >
                      {item?.label + ":"}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        wordBreak: "break-word",
                        color: "text.secondary",
                        paddingRight: "10px",
                      }}
                    >
                      {item?.isLink && item?.value ? (
                        <Link
                          href={item.value}
                          target="_blank"
                          rel="noopener noreferrer"
                          underline="hover"

                          sx={{
                            color: "#2196f3",
                            fontWeight: 500,
                            "&:hover": {
                              color: "#1565c0",
                            },
                          }}
                        >
                          {item.value}
                        </Link>
                      ) : (
                        item?.value || "-"
                      )}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </DialogContent>

          <DialogActions>
            <Button
              sx={{ margin: "auto" }}
              onClick={handleViewCloseDialog}
              color="primary"
              variant="contained"
            >
              Cancel
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={openToast}
          autoHideDuration={3000}
          onClose={() => setOpenToast(false)}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            onClose={() => setOpenToast(false)}
            severity="success"
            sx={{ width: "100%" }}
          >
            {message || "Done! Your certificate was submitted successfully."}
          </Alert>
        </Snackbar>


        {!selectedItem?.certificate ? (
          <Dialog open={openUpload} onClose={handleClose} fullWidth maxWidth="md">
            <DialogTitle sx={{ textAlign: "center" }}>
              Upload Certificate
            </DialogTitle>

            <form onSubmit={formik.handleSubmit} noValidate>
              <DialogContent
                dividers
                sx={{ maxHeight: "65vh", overflowY: "auto", py: 2 }}
              >
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12 }}>
                    <Stack spacing={1}>
                      <Typography variant="subtitle2" fontWeight={600}>
                        Date on which Completion Certificate / Marks Sheet was Issued
                      </Typography>
                      <TextField
                        fullWidth
                        type="date"
                        name="CompletionDate"
                        value={formik.values.CompletionDate}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.CompletionDate &&
                          Boolean(formik.errors.CompletionDate)
                        }
                        helperText={
                          formik.touched.CompletionDate &&
                          formik.errors.CompletionDate
                        }
                      />
                    </Stack>
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Stack spacing={1}>
                      <Typography variant="subtitle2" fontWeight={600}>
                        Serial Number as on Certificate / Marks / Grade Sheet
                      </Typography>
                      <TextField
                        fullWidth
                        name="CertSNo"
                        value={formik.values.CertSNo}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.CertSNo && Boolean(formik.errors.CertSNo)
                        }
                        helperText={formik.touched.CertSNo && formik.errors.CertSNo}
                      />
                    </Stack>
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Stack spacing={1}>
                      <Typography variant="subtitle2" fontWeight={600}>
                        Student Registration No / ID as on Certificate
                      </Typography>
                      <TextField
                        fullWidth
                        name="CertRegNo"
                        value={formik.values.CertRegNo}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.CertRegNo &&
                          Boolean(formik.errors.CertRegNo)
                        }
                        helperText={
                          formik.touched.CertRegNo && formik.errors.CertRegNo
                        }
                      />
                    </Stack>
                  </Grid>


                  <FileUpload ref={fileUploadRef} />
                </Grid>
              </DialogContent>

              {/*Dialog Action  */}
              <DialogActions sx={{ textAlign: "center", justifyContent: "center", mb: 1 }}>
                {!selectedItem?.certificate ? (
                  <>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      disabled={loading}
                    >
                      {loading ? "Uploading…" : "Upload"}
                    </Button>
                    <Button onClick={handleClose} color="warning">
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Typography color="success.main" fontWeight={600}>
                    Already Uploaded
                  </Typography>
                )}
              </DialogActions>

            </form>
          </Dialog>
        ) : null
        }


        <Grid>
          <Divider sx={{ mx: "-24px", maxWidth: "90%", margin: "auto" }} />
        </Grid>
      </>
    </>
  );
};
export default MoocViewSectionMobile;



