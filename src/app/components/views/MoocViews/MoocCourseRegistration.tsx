
"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  Link,
  Paper,
  DialogActions,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  TextField,
  Snackbar,
  Pagination,
  Divider,
  Card,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import MuiAlert from "@mui/material/Alert";
import * as Yup from "yup";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useFormik } from "formik";
import Loader, { AppLoader } from "./loader";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import CustomFormLabel from "../../forms/theme-elements/CustomFormLabel";
import CustomTextField from "../../forms/theme-elements/CustomTextField";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { GetCurrentCourses, getUpcomingAndMoocCoursesAction, SaveStudentMoocData } from "@/app/actions/MoocDataAction/MoocDataAction";

import BulletText from "./BulletText";
import { AcademicData, CertificateCourseRequest, GetCurrentCoursesWrapper, MoocCourse, SelectedRowMoocCourse } from "./interfaces";





const Alert = React.forwardRef(function Alert(props: any, ref: any) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const MoocCourseRegistration: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<SelectedRowMoocCourse | null>(null);
  const { data: session } = useSession();
  const isDataFetched = useRef(false);
  const [moocCourseData, setMoocCourseData] = useState<MoocCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [openToast, setOpenToast] = useState(false);
  const theme = useTheme();
  const [searchTerm, setSearchTerm] = useState("");
  const [getCurrentCourses, setGetCurrentCourses] = useState<GetCurrentCoursesWrapper[] | null>([])
  const [cardLength, setCardLength] = useState(0)
  const [showMoreCourses, setShowMoreCourses] = useState(false)

  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [searchTerm]);


  const handlePageChange = (event: any, value: any) => {
    setPage(value);
  };
  // Update --- 08/12/2025
  useEffect(() => {
    if (isDataFetched.current) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        if (!session?.user?.token) {
          throw new Error("Session or token missing");
        } else {
          const formfields_1 = {
            routeKey: "mooc.GetUpcomingAndMoocCourses",
            method: "Get",
            body: {},
            IsFormData: false,
            IsQueryString: false
          }
          const formfields_2 = {
            routeKey: "mooc.GetCurrentCourses",
            method: "Get",
            body: {},
            IsFormData: false,
            IsQueryString: false
          }

          let splitValue = session.user.token.split("NEXT2121ANG");
          const credentialsJson_1 = JSON.stringify(formfields_1);
          const credentialsJson_2 = JSON.stringify(formfields_2);

          const { Data: Data_1 } = encryptData(credentialsJson_1, splitValue[1]);
          const { Data: Data_2 } = encryptData(credentialsJson_2, splitValue[1]);

          const [moocResponse, getCurrentCoursesResponse] = await Promise.all([getUpcomingAndMoocCoursesAction(Data_1), GetCurrentCourses(Data_2)]);


          if (moocResponse?.status === "success") {
            const decrypted = decryptDataforResponse(moocResponse.ApiData, splitValue[1]);
            const parsed = JSON.parse(decrypted);
            const list: MoocCourse[] = parsed?.[0]?.moocCourse ?? [];
            setMoocCourseData(list);
          } else {
            setError(moocResponse?.message || "Unable to fetch MOOC data");
          }

          if (getCurrentCoursesResponse?.status === "success") {
            const decrypted = decryptDataforResponse(getCurrentCoursesResponse.ApiData, splitValue[1]);
            const parsed = JSON.parse(decrypted);
            setGetCurrentCourses(parsed);
            setCardLength(parsed?.[0]?.moocCourse?.length || 0);
          } else {
            setGetCurrentCourses([]);
            setCardLength(0);
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
        isDataFetched.current = true;
      }
    };

    if (session?.user?.token) {
      fetchData();
    }
  }, [session]);


  // Update --- 08/12/2025
  const RegisterMOOCData = async (payload: CertificateCourseRequest): Promise<void> => {
    try {
      setLoading(true);
      if (!session?.user?.token) {
        throw new Error("Session or token missing");
      } else {
        const dataToEncrypt = {
          routeKey: "mooc.SaveStudentMoocData",
          method: "Post",
          body: payload,
          IsFormData: false,
          IsQueryString: false,
        };

        if (!session?.user?.token) throw new Error("Session or token missing");
        const splitValue = session.user.token.split("NEXT2121ANG");
        const { Data: encryptedData } = encryptData(JSON.stringify(dataToEncrypt), splitValue[1]);
        const response = await SaveStudentMoocData(encryptedData);

        if (response?.status === "success") {
          setSuccessMessage("✅ Your course details were submitted successfully.");
          setOpenToast(true);
        } else {
          throw new Error(response?.message || "Submission failed");
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }





  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData:
    {
      registerationNumber: number;
      name: string;
      programName: string;
      batchYear: number;
    }[];
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      Regno: profilee?.profileData?.[0]?.registerationNumber?.toString() ?? "",
      mappingId: selectedRow?.mappingId ?? 0,
      courseCode: selectedRow?.courseCode ?? "",
      academicBenefits: selectedRow?.academicBenefits ?? "",
      courseName: selectedRow?.courseName ?? "",
      type: selectedRow?.type === "MOOCs" ? "MOOCs" : "Certificate",
      offeredByOrganisation: selectedRow?.offeredByOrganisation ?? "",
      nameofMOOCsCertification: selectedRow?.nameofMOOCsCertification ?? "",
      webUrl: "",
      nationality: "",
      startDate: "",
      endDate: "",
      modeOfAssessment: "",
      isProctored: selectedRow?.isProctored === "Yes" ? "proctored" : selectedRow?.isProctored === "No" ? "notProctored" : "notAvailable",
      studenTerm: selectedRow?.studentTerm ?? null,
      IsSyllabusMapped: selectedRow?.percentageOfSyllabusMapped ?? null,
    },
    validationSchema: Yup.object({
      webUrl: Yup.string().url("Invalid URL").required("URL is required"),
      nationality: Yup.string().required("Please select nationality"),
      startDate: Yup.date().required("Start date is required"),
      endDate: Yup.date()
        .required("End date is required")
        .min(Yup.ref("startDate"), "End date must be after start date"),
      modeOfAssessment: Yup.string().required("Please select mode of assessment"),
    }),

    // update
    onSubmit: async (values, { resetForm }) => {
      const payload: CertificateCourseRequest = {
        RegNo: values.Regno.toString(),
        RegisterFor: values.type,
        NameOfCourse: values.courseName,
        AgencyName: values.offeredByOrganisation,
        AgencyNation: values.nationality,
        StartDate: values.startDate,
        EndDate: values.endDate,
        ExamPattern: values.modeOfAssessment,
        IsProctored:
          values.isProctored === "proctored"
            ? "Yes"
            : values.isProctored === "notProctored"
              ? "No"
              : "",
        Url: values.webUrl,
        StudentTerm: values.studenTerm ? values.studenTerm.toString() : "",
        Benefits: values.academicBenefits,
        SelectedMappingId: values.mappingId.toString(),
        IsSyllabusMapped: values.IsSyllabusMapped
          ? values.IsSyllabusMapped.toString()
          : "",
        CourseCode: values.courseCode,
      };

      await RegisterMOOCData(payload);
      resetForm();
      setOpen(false);
      setOpenToast(true);
    },
  });

  const handleOpenDialog = (row: MoocCourse) => {
    const mapped: SelectedRowMoocCourse = {
      Regno: profilee?.profileData?.[0]?.registerationNumber?.toString() ?? "",
      academicBenefits: row.academicBenefit ?? null,
      courseCode: row.courseCode,
      courseName: row.courseName,
      grade: row.grade,
      isProctored: row.isProctored,
      mappingId: row.mappingId,
      nameofMOOCsCertification: row.nameofMOOCsCertification,
      offeredByOrganisation: row.offeredByOrganisation,
      percentageOfSyllabusMapped: row.percentageofSyllabusMapped ?? null,
      remarks: row.remarks,
      studentTerm: row.studentTerm !== null && row.studentTerm !== undefined ? Number(row.studentTerm) : null,
      type: row.type,
      webUrl: row.webUrl,
    };

    setSelectedRow(mapped);
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setSelectedRow(null);
    setSuccessMessage(null);
  };


  const filteredCourses = moocCourseData.filter((course) => {
    const term = searchTerm.toLowerCase();
    return (
      course.courseCode?.toLowerCase().includes(term) ||
      course.courseName?.toLowerCase().includes(term) ||
      course.grade?.toLowerCase().includes(term) ||
      String(course.studentTerm)?.toLowerCase().includes(term) ||
      String(course.term)?.toLowerCase().includes(term) ||
      course.nameofMOOCsCertification?.toLowerCase().includes(term) ||
      course.type?.toLowerCase().includes(term) ||
      course.offeredByOrganisation?.toLowerCase().includes(term) ||
      course.webUrl?.toLowerCase().includes(term) ||
      String(course.percentageofSyllabusMapped)
        ?.toLowerCase()
        .includes(term) ||
      course.isProctored?.toLowerCase().includes(term) ||
      course.academicBenefit?.toLowerCase().includes(term) ||
      course.taskDescription?.toLowerCase().includes(term) ||
      course.remarks?.toLowerCase().includes(term)
    );


  });

  const rowsPerPage = 5;
  const totalPages = Math.ceil(filteredCourses.length / rowsPerPage);
  const paginatedData = filteredCourses.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  return (

    <>
      {loading ?
        <AppLoader />
        : <>
          <Grid sx={{ my: 2 }} container spacing={2}>
            {(getCurrentCourses?.[0]?.moocCourse ?? []).map(
              (course: AcademicData, idx: number) => (
                <Grid size={{ xs: 12, sm: 6 }} key={idx}>
                  <Card
                    sx={{
                      height: "100%",
                      borderRadius: 1,
                      display: "flex",
                      flexDirection: "column",
                      wordBreak: 'break-word',
                      whiteSpace: 'wrap',
                      borderLeft: (theme) => `6px solid ${theme.palette.primary.main}`,
                      backgroundColor: (theme) =>
                        theme.palette.mode === "light" ? "#fff" : theme.palette.background.paper,
                      boxShadow: "0px 2px 12px rgba(0,0,0,0.08)",
                      p: 2,
                      transition: "all 0.3s ease",

                      "&:hover": (theme) => ({
                        boxShadow: `0 0 12px 2px ${theme.palette.primary.main}55`,
                        transform: "translateY(-3px)",
                      }),
                    }}
                  >

                    <Typography sx={{ lineHeight: 1.8 }} variant="body1">
                      <strong>
                        {course.courseCode} : {course.nameofMOOCsCertification}
                      </strong>
                    </Typography>


                    <Typography sx={{ lineHeight: 1.8 }} variant="body2">

                      {course.offeredByOrganisation}

                    </Typography>

                    <BulletText>
                      {course.type}
                    </BulletText>

                    <BulletText>
                      <a
                        href={course.webUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#1976d2" }}
                      >
                        {course.webUrl}
                      </a>

                    </BulletText>
                    <Button
                      fullWidth
                      variant="contained"
                      color="primary"
                      onClick={() => handleOpenDialog(course)}
                      sx={{
                        mt: 2,
                        borderRadius: 2,
                        textTransform: "none",
                        fontSize: { xs: "0.7rem", sm: "0.8rem" },
                      }}
                    >
                      Select
                    </Button>

                  </Card>
                </Grid>
              )
            )}

            {/* update */}
            {getCurrentCourses?.[0]?.moocCourse.length === 0 ?
              < Grid size={{ xs: 12 }}>
                <Card
                  sx={{
                    height: "100%",
                    borderRadius: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderLeft: (theme) => `6px solid black`,
                    boxShadow: "0px 2px 12px rgba(0,0,0,0.08)",
                    cursor: "pointer",
                    transition: "0.3s",
                    "&:hover": { boxShadow: 6, transform: "scale(1.01)" },
                    p: 4,
                    textAlign: "center",
                  }}
                  onClick={() => setShowMoreCourses(!showMoreCourses)}
                >
                  <Typography variant="h6" fontWeight="bold" color="secondary">
                    View Other Courses
                  </Typography>
                </Card>
              </Grid>
              : (

                < Grid size={{ xs: 12, sm: 6 }}>
                  <Card
                    sx={{
                      height: "100%",
                      borderRadius: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderLeft: (theme) => `6px solid black`,
                      boxShadow: "0px 2px 12px rgba(0,0,0,0.08)",
                      cursor: "pointer",
                      transition: "0.3s",
                      "&:hover": { boxShadow: 6, transform: "scale(1.01)" },
                      p: 3,
                      textAlign: "center",
                    }}
                    onClick={() => setShowMoreCourses(!showMoreCourses)}
                  >
                    <Typography variant="h6" fontWeight="bold" color="secondary">
                      View Other Courses
                    </Typography>
                  </Card>
                </Grid>
              )
            }
          </Grid>


          {
            showMoreCourses &&
            <>
              < TextField
                fullWidth
                label="Search by any field"
                variant="outlined"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{ display: 'flex', justifyContent: 'center', alignItems: "center", mb: 3 }}
              />
              <Divider />

              {
                loading ? (
                  <AppLoader />
                ) : moocCourseData && moocCourseData.length > 0 ? (
                  <Box sx={{ width: "100%" }}>
                    <TableContainer component={Paper} sx={{ width: "100%", overflowX: "auto" }}>
                      <Table sx={{ minWidth: 900, tableLayout: "fixed" }}>
                        <TableHead>
                          <TableRow>
                            {[
                              "Select",
                              "Course",
                              "Student Term",
                              "Grade",
                              "Name of MOOCs",
                              "Type",
                              "Offered By",
                              "Syllabus %",
                              "Proctored",
                              "Task",
                            ].map((label, i) => (
                              <TableCell key={i} sx={{ px: 1 }}>
                                <Typography
                                  variant="subtitle2"
                                  sx={{
                                    textAlign: "center",
                                    fontWeight: 700,
                                    fontSize: { xs: "0.7rem", sm: "0.9rem" },
                                    whiteSpace: "normal",
                                    wordBreak: "break-word",
                                  }}
                                >
                                  {label}
                                </Typography>
                              </TableCell>
                            ))}

                          </TableRow>
                        </TableHead>

                        <TableBody>
                          {paginatedData.map((row, index) => (
                            <TableRow key={`${row.mappingId}-${index}`} hover>
                              <TableCell sx={{ width: "70px", textAlign: "center", px: 1 }}>
                                <Link
                                  component="button"
                                  underline="hover"
                                  color="primary"
                                  onClick={() => handleOpenDialog(row)}
                                  sx={{ fontSize: { xs: "0.7rem", sm: "0.8rem" } }}
                                >
                                  Select
                                </Link>
                              </TableCell>

                              <TableCell sx={{ width: "100px", textAlign: "center", px: 1 }}>
                                {row.courseCode} -
                                {row.courseName}
                              </TableCell>


                              <TableCell sx={{ width: "120px", textAlign: "center", px: 1 }}>
                                {row.term || "-"}
                              </TableCell>


                              <TableCell
                                sx={{
                                  width: "80px",
                                  textAlign: "center",
                                  px: 1,
                                  display: { xs: "none", sm: "table-cell" },
                                }}
                              >
                                {row.grade ?? "-"}
                              </TableCell>


                              <TableCell
                                sx={{
                                  width: { xs: "180px", sm: "220px" },
                                  fontSize: "0.8rem",
                                  px: 1,
                                  textAlign: "left",
                                  whiteSpace: "normal",
                                  wordBreak: "keep-all",
                                  overflowWrap: "normal",
                                }}
                              >
                                {row.nameofMOOCsCertification ?? "-"}
                              </TableCell>



                              <TableCell
                                sx={{
                                  width: { xs: "120px", sm: "150px" },
                                  fontSize: "0.8rem",
                                  px: 1,
                                  textAlign: "center",
                                  whiteSpace: "normal",
                                  wordBreak: "break-word",
                                }}
                              >
                                {row.type ?? "-"}
                              </TableCell>


                              <TableCell
                                sx={{
                                  width: { xs: "150px", sm: "180px" },
                                  px: 1,
                                  whiteSpace: "normal",
                                  wordBreak: "keep-all",
                                  overflowWrap: "normal",
                                }}
                              >
                                {(() => {
                                  const value = row.offeredByOrganisation;
                                  if (!value) return "-";

                                  const [name] = value.split(" ");
                                  return (
                                    <Box
                                      sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                      }}
                                    >
                                      <Typography sx={{ fontSize: "0.8rem", wordBreak: "break-word" }}>
                                        {name || "-"}
                                      </Typography>
                                      {row.webUrl && (
                                        <Button
                                          size="small"
                                          variant="outlined"
                                          color="primary"
                                          href={row.webUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          sx={{
                                            mt: 0.5,
                                            fontSize: "0.7rem",
                                            px: 1.5,
                                            py: 0.3,
                                          }}
                                        >
                                          Visit
                                        </Button>
                                      )}
                                    </Box>
                                  );
                                })()}
                              </TableCell>


                              <TableCell sx={{ width: "120px", textAlign: "center", px: 1 }}>
                                {row.percentageofSyllabusMapped != null
                                  ? `${row.percentageofSyllabusMapped}`
                                  : "-"}
                              </TableCell>


                              <TableCell
                                sx={{
                                  width: "100px",
                                  textAlign: "center",
                                  px: 1,
                                  display: { xs: "none", md: "table-cell" },
                                }}
                              >
                                {row.isProctored ?? "-"}
                              </TableCell>


                              <TableCell
                                sx={{
                                  width: { xs: "200px", sm: "250px" },
                                  fontSize: "0.8rem",
                                  px: 1,
                                  whiteSpace: "normal",
                                  wordBreak: "break-word",
                                  display: { xs: "none", sm: "table-cell" },
                                }}
                              >
                                {row.taskDescription ?? "-"}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Box>
                ) : (
                  <Typography variant="body1" color="text.secondary" align="center" sx={{ mt: 2 }}>
                    No data found
                  </Typography>
                )
              }


              {
                totalPages > 1 && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      mt: 4,
                      mb: 2,
                    }}
                  >
                    <Pagination
                      count={totalPages}
                      page={page}
                      onChange={handlePageChange}
                      variant="outlined"
                      color="primary"
                      shape="rounded"
                      siblingCount={1}
                      boundaryCount={1}
                      sx={{
                        "& .MuiPaginationItem-root": {
                          fontSize: "0.9rem",
                          borderRadius: "8px",
                        },
                      }}
                    />
                  </Box>
                )
              }
            </>
          }
          {
            successMessage && (
              <Grid>
                <Snackbar
                  open={openToast}
                  autoHideDuration={5000}
                  anchorOrigin={{ vertical: "top", horizontal: "center" }}
                  onClose={() => setOpenToast(false)}
                >
                  <Alert onClose={() => setOpenToast(false)} severity="success" sx={{ width: "100%" }}>
                    {successMessage}
                  </Alert>
                </Snackbar>
              </Grid>
            )
          }
          {
            <Dialog open={open} onClose={handleCloseDialog} fullWidth maxWidth="md">
              <DialogTitle sx={{ fontSize: "1rem", textAlign: "center" }}>MOOC Details</DialogTitle>
              <form onSubmit={formik.handleSubmit}>
                <DialogContent dividers>
                  <TextField
                    label="Select the course against which you wish to pursue the MOOC/Certificate Course"
                    value={selectedRow?.courseName || ""}
                    fullWidth
                    placeholder="Select the course against which you wish to pursue the MOOC/Certificate Course"
                    margin="normal"
                    disabled
                    sx={{
                      "& .MuiInputLabel-root": { fontSize: "1rem", fontWeight: "bold", color: theme.palette.text.primary },
                      "& .MuiInputLabel-root.Mui-disabled": { color: theme.palette.text.primary },
                    }}
                  />
                  {/*    I wish to register for*/}
                  <Grid>
                    <Box sx={{ display: "flex", alignItems: "center", flexDirection: { xs: "column", sm: "row" }, gap: 2, flexWrap: "wrap" }}>
                      <Typography sx={{ fontSize: "1rem", fontWeight: "bold", color: theme.palette.text.primary, minWidth: "80px" }}>
                        I wish to register for
                      </Typography>

                      <RadioGroup row name="moocType" value={formik.values.type}>
                        <FormControlLabel value="MOOCs" control={<Radio disabled />} label="MOOCs" />
                        <FormControlLabel value="Certificate" control={<Radio disabled />} label="Certificate Course" />
                      </RadioGroup>

                      {formik.touched.type && formik.errors.type && (
                        <Typography color="error" variant="caption">
                          {formik.errors.type}
                        </Typography>
                      )}
                    </Box>
                  </Grid>

                  <TextField
                    label="Organization/Institute/Platform offering MOOC/Certificate Course"
                    value={selectedRow?.offeredByOrganisation || "—"}
                    fullWidth
                    margin="normal"
                    disabled
                    sx={{ "& .MuiInputLabel-root": { fontSize: "1rem", color: theme.palette.text.primary, fontWeight: "bold" }, "& .MuiInputLabel-root.Mui-disabled": { color: theme.palette.text.primary } }}
                  />

                  <TextField
                    label="Name of the MOOC/Certificate course you wish to register for"
                    value={selectedRow?.nameofMOOCsCertification || "—"}
                    fullWidth
                    margin="normal"
                    disabled
                    sx={{ "& .MuiInputLabel-root": { fontSize: "1rem", color: theme.palette.text.primary, fontWeight: "bold" }, "& .MuiInputLabel-root.Mui-disabled": { color: theme.palette.text.primary } }}
                  />
                  <TextField
                    name="webUrl"
                    label="Enter the official URL of the organization/institute/platform offering the MOOC or certificate course."
                    fullWidth
                    margin="normal"
                    value={formik.values.webUrl}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.webUrl && Boolean(formik.errors.webUrl)}
                    helperText={formik.touched.webUrl && formik.errors.webUrl}
                    sx={{
                      "& .MuiInputLabel-root": {
                        fontSize: "1rem",
                        color: theme.palette.text.primary,
                        fontWeight: "bold",
                      },
                    }}
                  />

                  <Grid sx={{ mt: "10px" }}>
                    <Box sx={{ display: "flex", alignItems: "center", flexDirection: { xs: "column", sm: "row" }, gap: 2, flexWrap: "wrap" }}>
                      <Typography sx={{ fontSize: "1rem", fontWeight: "bold", color: theme.palette.text.primary, minWidth: "80px" }}>
                        Type of Organization /Institute/ Platform offering MOOC/ Certificate course
                      </Typography>

                      <RadioGroup row name="nationality" value={formik.values.nationality} onChange={formik.handleChange} onBlur={formik.handleBlur} sx={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: 2 }}>
                        <FormControlLabel value="National" control={<Radio />} label="National (Indian)" />
                        <FormControlLabel value="International" control={<Radio />} label="International" />
                      </RadioGroup>

                      {formik.touched.nationality && formik.errors.nationality && (
                        <Typography color="error" fontSize="0.8rem">{formik.errors.nationality}</Typography>
                      )}
                    </Box>
                  </Grid>

                  <Grid sx={{ mt: "7px" }} container spacing={2} alignItems="center">
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Grid container alignItems="center" spacing={1}>
                        <Grid size={{ xs: 12, sm: 4 }}>
                          <CustomFormLabel htmlFor="startDate" sx={{ mt: 0, mb: { xs: "-10px", sm: 0 } }}>
                            Start Date:
                          </CustomFormLabel>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 8 }}>
                          <CustomTextField type="date" id="startDate" name="startDate" fullWidth value={formik.values.startDate} onChange={formik.handleChange} onBlur={formik.handleBlur} error={formik.touched.startDate && Boolean(formik.errors.startDate)} helperText={formik.touched.startDate && formik.errors.startDate} />
                        </Grid>
                      </Grid>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Grid container alignItems="center" spacing={1}>
                        <Grid size={{ xs: 12, sm: 4 }}>
                          <CustomFormLabel htmlFor="endDate" sx={{ mt: 0, mb: { xs: "-10px", sm: 0 } }}>
                            End Date:
                          </CustomFormLabel>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 8 }}>
                          <CustomTextField type="date" id="endDate" name="endDate" fullWidth value={formik.values.endDate} onChange={formik.handleChange} onBlur={formik.handleBlur} error={formik.touched.endDate && Boolean(formik.errors.endDate)} helperText={formik.touched.endDate && formik.errors.endDate} />
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>

                  <Grid container spacing={2} sx={{ mt: 2 }}>
                    <Grid size={{ xs: 12 }}>
                      <Typography sx={{ fontSize: "1rem", fontWeight: "bold", color: theme.palette.text.primary, mb: 1 }}>Mode of Assessment of MOOC/ Certificate Course</Typography>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <RadioGroup row name="modeOfAssessment" value={formik.values.modeOfAssessment} onChange={formik.handleChange} onBlur={formik.handleBlur} sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                        <FormControlLabel value="Online" control={<Radio />} label="Online Mode" />
                        <FormControlLabel value="Offline" control={<Radio />} label="Offline Mode" />
                        <FormControlLabel value="noExamination" control={<Radio />} label="No-Examination" />
                      </RadioGroup>

                      {formik.touched.modeOfAssessment && formik.errors.modeOfAssessment && (
                        <Typography color="error" fontSize="0.8rem" sx={{ mt: 1 }}>{formik.errors.modeOfAssessment}</Typography>
                      )}
                    </Grid>
                  </Grid>

                  <Grid container spacing={2} sx={{ mt: 2 }}>
                    <Grid size={{ xs: 12 }}>
                      <Typography sx={{ fontSize: "1rem", fontWeight: "bold", color: theme.palette.text.primary, mb: 1 }}>In case of Online Examination, mode will be</Typography>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <RadioGroup name="modeProtection" value={formik.values.isProctored} sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
                        <FormControlLabel value="proctored" control={<Radio />} label="Proctored" disabled />
                        <FormControlLabel value="notProctored" control={<Radio />} label="Not Proctored" disabled />
                        <FormControlLabel value="notAvailable" control={<Radio />} label="Not Available" disabled />
                      </RadioGroup>
                    </Grid>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }} sx={{ mt: 3 }}>
                    <TextField
                      label="Percentage Mapping of Course Syllabus with MOOC/Certificate Course"
                      value={selectedRow?.percentageOfSyllabusMapped ?? "--"}
                      fullWidth
                      disabled
                      sx={{ "& .MuiInputLabel-root": { fontSize: "1rem", color: theme.palette.text.primary, fontWeight: "bold" }, "& .MuiInputLabel-root.Mui-disabled": { color: theme.palette.text.primary } }}
                    />
                  </Grid>
                </DialogContent>

                <Box sx={{ position: "sticky", bottom: 0, backgroundColor: "background.paper", zIndex: 1, borderTop: `1px solid ${theme.palette.divider}`, px: 3 }}>
                  <DialogActions>
                    <Button onClick={handleCloseDialog} color="secondary">Cancel</Button>
                    <Button type="submit" variant="contained">Submit</Button>
                  </DialogActions>
                </Box>
              </form>
            </Dialog>
          }
        </>
      }
    </>
  );
};

export default MoocCourseRegistration;
