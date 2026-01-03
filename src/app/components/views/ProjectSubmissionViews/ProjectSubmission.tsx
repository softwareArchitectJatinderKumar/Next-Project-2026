


"use client";
import React, { Fragment, useEffect, useRef, useState } from "react";
import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import ApartmentIcon from "@mui/icons-material/Apartment";
import BusinessIcon from "@mui/icons-material/Business";
import {
  Card,
  CardContent,
  Typography,
  Button,
  FormControl,
  FormControlLabel,
  Checkbox,
  Grid,
  Tabs,
  Tab,
  TextField,
  Alert,
  Box,
  Select,
  MenuItem,
  InputLabel,
  Chip,
  Avatar,
  Snackbar,
  Fade,
  IconButton,

} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import AssignmentIcon from "@mui/icons-material/Assignment";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Loading from "@/app/loading";
import { useTheme } from "@mui/material/styles";
import { Capstoncourse, Checkedrule, Countries, States, SubmitData } from "@/app/actions/projectsubmissionAction/getInternshipSubAction";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import Scrollbar from "../../custom-scroll/Scrollbar";


const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
    icon: "ic:baseline-home"
  },
  {
    title: "Project Submission",
  },
];


const UploadCapstoneProject = ({ onDataFetched }: any) => {
  const [tabIndex, setTabIndex] = useState(0);
  const [useCourseCode, setCourseCode] = useState<string>("");
  const [useCourseCode2, setCourseCode2] = useState<string>("");
  const [showPlagiarism, setShowPlagiarism] = useState(false);
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [showTrainingDetails, setShowTrainingDetails] = useState(false);
  // const [showHiddienOrganization, setHiddenOrganization] =
  //   useState<boolean>(false);
  const [showHiddenCountry, setHiddenCountry] = useState<boolean>(false);
  const [showState, setStateFields] = useState<boolean>(false);
  const [files, setFiles] = useState<{ [key: string]: File | null }>({});
  const [files2, setFiles2] = useState<{ [key: string]: File | null }>({});
  const [plagiarismReport, setPlagiarismReport] = useState<string>(""); //THis is plag value
  const [organizationName, setOrganizationName] = useState<string>("");
  const [organizationType, setOrganizationType] = useState<string>("");
  const [organizationAddress, setOrganizationAddress] = useState<string>("");
  const [country, setCountry] = useState<string>("");
  const [state, setState] = useState<string>("");
  const [customState, setCustomState] = useState("");
  const [customCity, setCustomCity] = useState("");


  const [city, setCity] = useState<string>("");
  const [specialization, setSpecialization] = useState<string>("");
  const [externalMarks, setexternalMarks] = useState<string>("");
  const [selectedTraining, setSelectedTraining] = useState("");
 const [snackbar, setSnackbar] = useState({
  open: false,
  message: "",
  severity: "success",
  key: Date.now(), 
});
  const options = [
    { label: "Full Term Internship/OJT", icon: <WorkIcon /> },
    { label: "Summer Internship/Training", icon: <SchoolIcon /> },
    { label: "CDP with local NGO", icon: <VolunteerActivismIcon /> },
    { label: "Other Courses", icon: <MenuBookIcon /> },
  ];
  const [projSubmissionCategories, setProjSubmissionCategories] =
    useState<any>(null);
  const [projConcentData, setProjConcentData] = useState<any>(null);
  const [countryCityDetails, setCountryCityDetails] = useState<any>(null);
  const [countryDetails, setCountryDetails] = useState<any>(null);
  const [stateDetails, setStateDetails] = useState<any>(null);
  const [loading, setloading] = useState<boolean>(true);
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";
  const certificateItems = projConcentData?.['Training Certificate'] || [];
  const projectItems = projConcentData?.Project || [];
  const isDataFetched = useRef(false);
  const [checkedState, setCheckedState] = useState<boolean[]>([]);
  const [checkedprojectState, setCheckedprojectState] = useState<boolean[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();
  const showTab1 = projSubmissionCategories?.some((item: any) => item.IsCertificateCourse === null);
  const showTab2 = projSubmissionCategories?.some((item: any) => item.IsCertificateCourse === 1);

  useEffect(() => {
    const fetchCapstoneData = async () => {
      if (isDataFetched.current) return;
      try {
        if (!session?.user?.token) {
          return;
        }

        setloading(true);


        // Extract the encryption key from the token
        const tokenParts = session.user.token.split("NEXT2121ANG");
        const encryptionKey = tokenParts[1];


        // Make API calls in parallel
        const [responseCourse, responseCountry, responseChecked] = await Promise.all([
          Capstoncourse(),
          Countries(),
          Checkedrule()

        ]);

        if (responseCourse.status === "success") {
          // Decrypt and parse the data
          const decryptedCourse = JSON.parse(decryptDataforResponse(responseCourse.ApiData, encryptionKey));
          const decryptedCountry = JSON.parse(decryptDataforResponse(responseCountry.ApiData, encryptionKey));
          const decryptedChecked = JSON.parse(decryptDataforResponse(responseChecked.ApiData, encryptionKey));

          // console.log("course", decryptedCourse);
          // console.log("country", decryptedCountry);
          // console.log("checked", decryptedChecked);

          // Update state and notify parent
          setProjSubmissionCategories(decryptedCourse);
          setProjConcentData(decryptedChecked);
          setCountryDetails(decryptedCountry);
          // onDataFetched(responseCourse.ApiData, responseCountry.ApiData, responseChecked.ApiData);
        } else {
          setError(responseCourse.message || "Failed to fetch course data");
        }
        setloading(false);
        isDataFetched.current = true;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
        setloading(false);
        isDataFetched.current = true;
      }
    };

    fetchCapstoneData();
  }, [onDataFetched, session]);







  const stateselect = async (selectedCountry: string) => {
    const cleanedCountry = selectedCountry.trim();
    const statePayload = JSON.stringify({
      Category: "State",
      Value: cleanedCountry
    });
    let splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const { Data: encryptedstate } = encryptData(statePayload, splitValue[1]);

    const responseStates = await States(
      encryptedstate
    );
    const decryptedStates = JSON.parse(decryptDataforResponse(responseStates.ApiData, splitValue[1]));
    // console.log("states",decryptedStates)
    setStateDetails(decryptedStates);
  };



  const cityselect = async (selectedState: string) => {
    const cleanedState = selectedState.trim();
    const cityPayload = JSON.stringify({
      Category: "City",
      Value: cleanedState
    });
    let splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const { Data: encryptedcity } = encryptData(cityPayload, splitValue[1]);

    const responseCity = await States(
      encryptedcity
    );
    const decryptedCity = JSON.parse(decryptDataforResponse(responseCity.ApiData, splitValue[1]));
    // console.log("city",decryptedCity)
    setCountryCityDetails(decryptedCity);
  };

  const [checklist, setChecklist] = useState({
    uploadedFiles: false,
    usedForViva: false,
    uploadedOnTime: false,
    certificatePart: false,
    authenticCertificate: false,
  });

  const handleTabChange = (_event: any, newValue: any) => {
    setTabIndex(newValue);
  };

  const handleFileChange = (event: any, label: any) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setSnackbar({
          open: true,
          message: "File size exceeds 5MB!",
          severity: "error",
          key: Date.now(), 
        });
      } else {
        setFiles({ ...files, [label]: file });
        setSnackbar({
          open: true,
          message: `${label} uploaded successfully!`,
          severity: "success",
          key: Date.now(), 
        });
      }
    }
  };
  const handleFileChange2 = (event: any, label: string) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setSnackbar({
          open: true,
          message: "File size exceeds 5MB!",
          severity: "error",
          key: Date.now(),
        });
      } else {
        setFiles2({ ...files2, [label]: file });
        setSnackbar({
          open: true,
          message: `${label} uploaded successfully!`,
          severity: "success",
          key: Date.now(),
        });
      }
    }
  };

  const checkIsCertificateCourse = (label: string) => {
    if (tabIndex === 1) {
      let result = projSubmissionCategories.find(
        (r: any) => r.CourseCode === useCourseCode2
      );
      if (label === "Proof of External CA Marks" ) {
        if (result.ShowCA&& selectedTraining === "Full Term Internship/OJT") {
          return true;
        }
        return false;
      } else if (label === "Salary Slips"  ) {
        if (result.SalarySlips&& selectedTraining === "Full Term Internship/OJT") {
          return true;
        }
        return false;
      }
      return true;
    } else if (tabIndex === 0) {
      let result = projSubmissionCategories.find(
        (r: any) => r.CourseCode === useCourseCode
      );
      if (label === "Graphical Abstract") {
        // console.log(result);
        if (result.GraphicalAbstract) return true;
        return false;
      }
      return true;
    }
  };


  // Initialize checked state arrays
  useEffect(() => {
    setCheckedState(new Array(certificateItems.length).fill(false));
  }, [certificateItems.length]);

  useEffect(() => {
    setCheckedprojectState(new Array(projectItems.length).fill(false));
  }, [projectItems.length]);

  // Handlers
  const handleCheckboxChange = (index: number) => {
    const newState = [...checkedState];
    newState[index] = !newState[index];
    setCheckedState(newState);
  };

  const handleCheckboxprojectChange = (index: number) => {
    const newState = [...checkedprojectState];
    newState[index] = !newState[index];
    setCheckedprojectState(newState);
  };

  // All check validation - separate for each tab
  const allChecked = tabIndex === 0
    ? checkedprojectState.length > 0 && checkedprojectState.every(Boolean)
    : checkedState.length > 0 && checkedState.every(Boolean);


  // function onsubmit() {
  //   console.log("useCourseCode:", useCourseCode, " ", "useCourseCode2:", useCourseCode2, " ", "showPlagiarism:", showPlagiarism)
  //   console.log("showFileUpload:", showFileUpload)
  //   console.log("showTrainingDetails:", showTrainingDetails)
  //   console.log("showHiddienOrganization:", showHiddienOrganization)
  //   console.log("showHiddenCountry:", showHiddenCountry)
  //   console.log("showState:", showState)
  //   console.log("files:", files)
  //   console.log("files2", files2)
  //   console.log("plagiarismReport:", plagiarismReport)
  //   console.log("organizationName:", organizationName)
  //   console.log("country:", country)
  //   console.log("state:", state)
  //   console.log("city:", city)
  //   console.log("specialization:", specialization)
  //   console.log("externalMarks:", externalMarks)
  //   console.log("selectedTraining:", selectedTraining)
  //   console.log("snackbar:", snackbar)
  //   console.log("projSubmissionCategories", projSubmissionCategories)
  //   console.log("projConcentData", projConcentData)
  //   console.log("countryCityDetails", countryCityDetails)
  //   console.log("countryDetails", countryDetails)
  //   console.log("stateDetails", stateDetails)


  // }
  // function onsubmit() {
  //   const formField = {
  //     useCourseCode,
  //     useCourseCode2,
  //     showPlagiarism,
  //     showFileUpload,
  //     showTrainingDetails,
  //     showHiddienOrganization,
  //     showHiddenCountry,
  //     showState,
  //     files,
  //     files2,
  //     plagiarismReport,
  //     organizationName,
  //     country,
  //     state,
  //     city,
  //     specialization,
  //     externalMarks,
  //     selectedTraining,
  //     snackbar,
  //     projSubmissionCategories,
  //     projConcentData,
  //     countryCityDetails,
  //     countryDetails,
  //     stateDetails
  //   };

  //   console.log("Form Field Data:", formField);
  // }
  async function onsubmit() {
    let formField: any = null;
    let formfiles: any = null;
    let result;
    if (tabIndex === 0) {
       result = projSubmissionCategories.find(
        (r: any) => r.CourseCode === useCourseCode
      );

      if (result && result.Status === "Not Uploaded") {
        if (files["Complete Project Report"] === undefined || files["Complete Project Report"] === null) {
          setSnackbar({
            open: true,
            message: "Please upload Complete Project Report.",
            severity: "error",
            key: Date.now(),
          });
          return;
        }
        if (files["Only Content Report"] === undefined || files["Only Content Report"] === null) {
          setSnackbar({
            open: true,
            message: "Please upload Only Content Report.",
            severity: "error",
            key: Date.now(),
          });
          return;
        }
        if(result.CourseName?.split(":")[1].trim()=="DISSERTATION-II" || result.CourseName?.split(":")[1].trim()=="DISSERTATION-III" || result.CourseName?.split(":")[1].trim()=="CAPSTONE-II"){
          if(files["Upload Plagiarism Report"] === undefined || files["Upload Plagiarism Report"] === null) {
            setSnackbar({
              open: true,
              message: "Please upload Upload Plagiarism Report.",
              severity: "error",
              key: Date.now(),
            });
            return;
          }
        }
        if (result?.GraphicalAbstract) {
          if (files["Graphical Abstract"] === undefined || files["Graphical Abstract"] === null) {
            setSnackbar({
              open: true,
              message: "Please upload Graphical Abstract.",
              severity: "error",
              key: Date.now(),
            });
            return;
          }
        }
        formField = {
          CourseCode: useCourseCode,
          ProjectType: "Project Files",
          CourseName: result.CourseName?.split(":")[1].trim(),
          PlagiarismValue: plagiarismReport,
        };
        formfiles = {
          CompleteProjectReport: files["Complete Project Report"],
          ContentReport: files["Only Content Report"],
          PlagiarismReport: files["Upload Plagiarism Report"],
          GraphicalAbstractReport: files["Graphical Abstract"],
        };


      } else {
        setSnackbar({
          open: true,
          message: "You have already submitted for this Course Code",
          severity: "error",
          key: Date.now(),
        });
        return;
      }
    } else { // Internship Tab
       result = projSubmissionCategories.find(
        (r: any) => r.CourseCode === useCourseCode2
      );
      if (result && result.Status === "Not Uploaded") {
        if( selectedTraining === null || organizationName === "" || organizationType === "" || country === "" || state === "" || city === "" || specialization === ""){
          setSnackbar({
            open: true,
            message: "Please Fill all required fields.",
            severity: "error",
            key: Date.now(),
          });
          return;
        }
        if (files2["Training Report"] === undefined || files2["Training Report"] === null) {
          setSnackbar({
            open: true,
            message: "Please upload Training Report.",
            severity: "error",
            key: Date.now(),
          });
          return;
        }
        if (files2["Training Certificate"] === undefined || files2["Training Certificate"] === null) {
          setSnackbar({
            open: true,
            message: "Please upload Training Certificate.",
            severity: "error",
            key: Date.now(),
          });
          return;
        }
        //If we need to validate these fields based on conditions then uncomment below code
        // if (result?.ShowCA ) {
        //   if (!externalMarks || isNaN(Number(externalMarks)) || Number(externalMarks) < 0 || Number(externalMarks) > 100) {
        //     setSnackbar({
        //       open: true,
        //       message: "Please enter valid external marks (0-100).",
        //       severity: "error",
        //       key: Date.now(),
        //     });
        //     return;
        //   }
        //   if (files2["Proof of External CA Marks"] === undefined || files2["Proof of External CA Marks"] === null) {
        //     setSnackbar({
        //       open: true,
        //       message: "Please upload Proof of External CA Marks.",
        //       severity: "error",
        //       key: Date.now(),
        //     });
        //     return;
        //   }
        // }
        // if (result?.SalarySlips) {
        //   if (files2["Salary Slips"] === undefined || files2["Salary Slips"] === null) {
        //     setSnackbar({
        //       open: true,
        //       message: "Please upload Salary Slips.",
        //       severity: "error",
        //       key: Date.now(),
        //     });
        //     return;
        //   }
        // }
          if (externalMarks!=='' && isNaN(Number(externalMarks)) && Number(externalMarks) < 0 && Number(externalMarks) > 100) {
            setSnackbar({
              open: true,
              message: "Please enter valid external marks (0-100).",
              severity: "error",
              key: Date.now(),
            });
            return;
          }
        const actualState = state === "Any Other" ? customState : state;
        const actualCity = city === "Any Other" ? customCity : city;
        formField = {
          CourseCode: useCourseCode2,
          ProjectType: "Training Certificate",
          CourseName: result.CourseName?.split(":")[1].trim(),
          OrganisationName: organizationName,
          TrainingOption: selectedTraining,
          OrgType: organizationType,
          OrgCountry: country,
          OrgState: actualState,
          OrgCity: actualCity,
          OrgAddress: organizationAddress,
          TrainingSpecialization: specialization,
          MarksObtained: Number(externalMarks),
        };
        formfiles = {
          CertificateReport: files2["Training Certificate"],
          TrainingReport: files2["Training Report"],
          StudentFileMarksReport: files2["Proof of External CA Marks"],
          SalarySlip: files2["Salary Slips"]
        };

      } else {
        setSnackbar({
          open: true,
          message: "You have already submitted for this Course Code.",
          severity: "error",
          key: Date.now(),
        });
        return;
      }
    }
    console.log("formField", formField);
    let requestObj = {
      routeKey: "academic.PostCapstoneDetails",
      method: "POST",
      body: {
        ...formField
      },
      IsFormData: true,
      IsQueryString: false
    }
    if (!formField) {
      setSnackbar({
        open: true,
        message: "Please complete the form before submitting.",
        severity: "error",
        key: Date.now(),
      });
      return;
    }

    if (!session || !session.user || !session.user.token) {
      throw new Error("Session or token is missing");
    }

    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(requestObj);
    // Encrypt the data
    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response = await SubmitData(Data, formfiles);
    console.log("submission response", response);
    if (response.message == "Project submission successful" || response.status == "success") {
      result.Status="Uploaded";

      setSnackbar({
        open: true,
        message: "Project submission successful",
        severity: "success",
        key: Date.now(),
      });
      setTimeout(() => {
      setCourseCode("");
      setCourseCode2("");
      setShowPlagiarism(false);
      setShowFileUpload(false);
      setShowTrainingDetails(false);
      setHiddenCountry(false);
      setStateFields(false);
      setFiles({});
      setFiles2({});
      setPlagiarismReport("");
      setOrganizationName("");
      setOrganizationType("");
      setOrganizationAddress("");
      setCountry("");
      setState("");
      setCustomState("");
      setCustomCity("");
      setCity("");
      setSpecialization("");
      setexternalMarks("");
      setSelectedTraining("");
      setCheckedState(new Array(certificateItems.length).fill(false));
      setCheckedprojectState(new Array(projectItems.length).fill(false));
      }, 3000);

    }else{
      setSnackbar({
        open: true,
        message: "Project submission failed",
        severity: "error",
        key: Date.now(),
      });
    }
  }
  return (
    <Box>
      <Breadcrumb title="Project Submission" items={BCrumb} titleIcon="eos-icons:project" />
      {loading ? (
        <Loading />
      ) : (
        <Card sx={{ p: 3 }}>
          <Typography variant="h3">
            Upload Project/Dissertation/Internship Files
          </Typography>
          <br />
          {projSubmissionCategories ? (
            <Box>

              <Tabs
                value={tabIndex}
                onChange={handleTabChange}
                variant="fullWidth"
                sx={{ mt: 2 }}
              >
                <Tab label="Project/Dissertation" />

                <Tab label="Internship Report with Certificate" />
              </Tabs>


              {tabIndex === 0 && (
                <>
                {showTab1?(<>
                  <Typography variant="h6" sx={{ mt: 2 }}>
                    Course Code
                  </Typography>
                  <Grid container spacing={2} sx={{ mt: 2 }}>
                    {/* Row 1: All Course Cards */}
                    <Grid size={{ xs: 12 }}>
                      <Grid container spacing={1.5}>
                        {projSubmissionCategories?.map(
                          (course: any, index: number) => {
                            const formattedDate = new Intl.DateTimeFormat("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }).format(
                              new Date(course.LastDateOfSubmissionWithFine)
                            );
                            return (
                              <Fragment key={index}>
                                {course.IsCertificateCourse === null ? (
                                  <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                                    <Card
                                      sx={{
                                        p: 2,
                                        textAlign: "center",
                                        cursor: "pointer",
                                        backgroundColor:
                                          useCourseCode === course.CourseCode
                                            ? "primary.light"
                                            : "",
                                        border:
                                          useCourseCode === course.CourseCode
                                            ? "2px solid"
                                            : "1px solid gray",
                                        borderColor:
                                          useCourseCode === course.CourseCode
                                            ? "primary.main"
                                            : "gray",
                                        position: "relative",
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between",
                                        transition: "0.3s ease-in-out",
                                        "&:hover": {
                                          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                        },
                                      }}
                                      onClick={() => {
                                        setCourseCode(course.CourseCode);
                                        setShowPlagiarism(true);
                                        setShowFileUpload(true);
                                      }}
                                    >
                                      {/* Top Center Title */}
                                      <Typography
                                        variant="subtitle2"
                                        sx={{
                                          fontWeight: "bold",
                                          color: "text.secondary",
                                          position: "absolute",
                                          top: 8,
                                          left: "50%",
                                          transform: "translateX(-50%)",
                                        }}
                                      >
                                        {course.CourseName}
                                      </Typography>

                                      {/* Main Content */}
                                      <CardContent sx={{ mt: 3 }}>
                                        <AssignmentIcon
                                          sx={{
                                            color:
                                              useCourseCode === course.CourseCode
                                                ? "primary.main"
                                                : "text.secondary",
                                            fontSize: 30,
                                          }}
                                        />

                                        <Typography
                                          variant="h6"
                                          sx={{
                                            mt: 1,
                                            fontWeight: "bold",
                                            color:
                                              useCourseCode === course.CourseCode
                                                ? "primary.main"
                                                : "text.primary",
                                          }}
                                        >
                                          {course.CourseCode}
                                        </Typography>
                                      </CardContent>

                                      {/* Bottom: Due Date and Status */}
                                      <Box
                                        sx={{
                                          display: "flex",
                                          justifyContent: "space-between",
                                          alignItems: "center",
                                          px: 0,
                                          pb: 1,
                                        }}
                                      >
                                        <Typography
                                          variant="caption"
                                          sx={{
                                            color: "text.secondary",
                                            fontWeight: 500,
                                            mr: 0,
                                          }}
                                        >
                                          Due: {formattedDate}
                                        </Typography>
                                        <Typography
                                          variant="caption"
                                          sx={{
                                            fontWeight: "bold",
                                            color:
                                              course.Status === "Uploaded"
                                                ? "success.main"
                                                : "warning.main",
                                          }}
                                        >
                                          Status: {course.Status}
                                        </Typography>
                                      </Box>

                                      {/* Selected Avatar */}
                                      {useCourseCode === course.CourseCode && (
                                        <Avatar
                                          sx={{
                                            bgcolor: "primary.main",
                                            width: 26,
                                            height: 26,
                                            position: "absolute",
                                            top: 8,
                                            right: 8,
                                            boxShadow: 1,
                                          }}
                                        >
                                          <CheckCircleIcon fontSize="small" />
                                        </Avatar>
                                      )}
                                    </Card>
                                  </Grid>
                                ) : null}
                              </Fragment>
                            );
                          }
                        )}
                      </Grid>
                    </Grid>

                    {/* Row 2: Plagiarism Card */}
                    {showPlagiarism && (
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Card
                          sx={{
                            p: 2,
                            bgcolor: "primary",
                            border: "2px solid",
                            borderColor: "primary.dark",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 1,
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                              alignItems: "center",
                              justifyContent: "space-between",
                              width: "100%",
                            }}
                          >
                            <Typography variant="h6">Plagiarism %</Typography>
                            <TextField
                              type="number"
                              label="Plagiarism"
                              variant="outlined"
                              value={plagiarismReport}
                              onChange={(e) => {
                                const value = e.target.value;
                                if (value === "" || (Number(value) >= 0 && Number(value) <= 100)) {
                                  setPlagiarismReport(value);
                                }
                              }}
                              sx={{ width: "450px" }}
                              inputProps={{
                                min: 0,
                                max: 100
                              }}
                            />
                          </Box>      
                          <Alert
                            sx={{
                              fontSize: "10px",
                              fontWeight: "bold",
                              width: "100%",
                              height: "none",
                            }}
                            severity="error"
                          >
                            Note:- Plagiarism Report is compulsory to submit
                            percentage.
                          </Alert>
                        </Card>
                      </Grid>
                    )}
                  </Grid>

                  {showFileUpload && (
                    <div>
                      <Alert
                        sx={{ my: 2, fontSize: "14px", fontWeight: "bold" }}
                        severity="error"
                      >
                        Note:- Please upload a PDF file (Max: 5MB)
                      </Alert>

                      <Typography variant="h6" sx={{ fontWeight: "bold", mb: 3 }}>
                        Upload Project Documents :
                      </Typography>

                      <Grid container spacing={4} alignItems="flex-start">
                        {/* Upload Area */}
                        <Grid size={{ xs: 12, md: 6 }}>
                          <Card
                            elevation={0}
                            sx={{
                              p: 3,
                              borderRadius: "16px",
                              height: "100%",
                            }}
                          >
                            {/* <Typography
                          variant="h6"
                          sx={{ mb: 3, fontWeight: "bold", color: "#1f2937" }}
                        >
                          Upload Documents
                        </Typography> */}

                            <Box display="flex" flexDirection="column" gap={3}>
                              {[
                                "Complete Project Report",
                                "Only Content Report",
                                "Upload Plagiarism Report",
                                "Graphical Abstract",
                              ].map((label, index) => (
                                <Fragment key={index}>
                                  {checkIsCertificateCourse(label) ? (
                                    <Grid
                                      container
                                      alignItems="center"
                                      spacing={2}
                                      sx={{ transition: "0.3s" }}
                                    >
                                      <Grid size={{ xs: 5 }}>
                                        <Typography
                                          variant="body2"
                                          sx={{
                                            fontWeight: "bold",
                                            color: isDarkMode ? "#fff" : "#374151",
                                            display: "flex",
                                            alignItems: "center",
                                            pr: 1,
                                            transition: "0.3s",
                                          }}
                                        >
                                          <AssignmentIcon
                                            sx={{ color: "#0085DB", mr: 1 }}
                                          />
                                          {label}
                                        </Typography>
                                      </Grid>

                                      <Grid size={{ xs: 7 }}>
                                        <Button
                                          variant="outlined"
                                          component="label"
                                          fullWidth
                                          sx={{
                                            p: 1.5,
                                            fontSize: "14px",
                                            fontWeight: "bold",
                                            textTransform: "none",
                                            borderRadius: "12px",
                                            color: "primary",
                                            // color: "white",
                                            // backgroundColor: "#0085DB",
                                            // transition: "0.3s",
                                            // "&:hover": {
                                            //   color: "#0085DB",
                                            //   backgroundColor: "#E5F3FB",
                                            // },
                                          }}
                                          startIcon={<CloudUploadIcon />}
                                        >
                                          Upload
                                          <input
                                            type="file"
                                            name={label}
                                            hidden
                                            onChange={(e) =>
                                              handleFileChange(e, label)
                                            }

                                          />
                                        </Button>
                                      </Grid>
                                    </Grid>
                                  ) : null}
                                </Fragment>
                              ))}
                            </Box>
                          </Card>
                        </Grid>

                        {/* Uploaded Files Section */}
                        <Grid size={{ xs: 12, md: 6 }} sx={{ mt: -5.8 }}>
                          <Typography
                            variant="h6"
                            sx={{
                              mb: 3,
                              fontWeight: "bold",
                              color: isDarkMode ? "#fff" : "#1f2937",
                            }}
                          >
                            Uploaded Files:
                          </Typography>

                          <Box sx={{ maxHeight: 320, overflowY: "auto", pr: 1 }}>
                            {Object.entries(files).map(([label, file]) =>
                              file ? (
                                <Fade in={!!file} timeout={500} key={label}>
                                  <Card
                                    sx={{
                                      mb: 2,
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "space-between",
                                      // boxShadow: "0px 1px 5px rgba(0, 0, 0, 0.05)",
                                      borderRadius: "12px",
                                      p: 1.5,
                                      transition: "0.3s ease",
                                      "&:hover": {
                                        boxShadow: "0px 3px 8px rgba(0, 0, 0, 0.1)",
                                      },
                                    }}
                                  >
                                    <Box display="flex" alignItems="center">
                                      {/* Avatar for image or generic with chip */}
                                      <Box position="relative" mr={2}>
                                        <Avatar
                                          alt={file.name}
                                          src={
                                            file.type.startsWith("image/")
                                              ? URL.createObjectURL(file)
                                              : undefined
                                          }
                                          sx={{
                                            width: 50,
                                            height: 50,
                                            bgcolor: !file.type.startsWith("image/")
                                              ? "#cbd5e1"
                                              : "transparent",
                                            fontSize: "18px",
                                            fontWeight: "bold",
                                            color: "#1f2937",
                                          }}
                                        >
                                          {!file.type.startsWith("image/") && "📄"}
                                        </Avatar>
                                      </Box>

                                      <Box>
                                        <Typography
                                          variant="body2"
                                          sx={{
                                            fontWeight: "bold",
                                            color: isDarkMode ? "#fff" : "#1f2937",
                                          }}
                                        >
                                          {label}
                                        </Typography>
                                        <Typography
                                          variant="caption"
                                          sx={{ color: "#6b7280", fontWeight: 500 }}
                                        >
                                          {file.name}
                                        </Typography>
                                      </Box>
                                    </Box>

                                    {/* Delete Icon */}
                                    <IconButton
                                      onClick={() => {
                                        const updated = { ...files };
                                        delete updated[label];
                                        setFiles(updated);
                                      }}
                                      color="error"
                                    >
                                      <DeleteIcon />
                                    </IconButton>
                                  </Card>
                                </Fade>
                              ) : null
                            )}
                          </Box>
                        </Grid>
                      </Grid>
                    </div>
                  )}

                  {/* Snackbar for Notifications */}
                  <Snackbar
                   key={snackbar.key} 
                    open={snackbar.open}
                    autoHideDuration={4000}
                    anchorOrigin={{ vertical: "top", horizontal: "center" }}
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                  >
                    <Alert
                      onClose={() => setSnackbar({ ...snackbar, open: false })}
                      severity={snackbar.severity as "warning"}
                      sx={{ width: "100%" }}
                    >
                      {snackbar.message}
                    </Alert>
                  </Snackbar>

                  <FormControl fullWidth margin="normal">
                    {projectItems.map((text: any, i: number) => (
                      <FormControlLabel
                        key={i}
                        control={
                          <Checkbox
                            checked={checkedprojectState[i] || false}
                            onChange={() => handleCheckboxprojectChange(i)}
                          />
                        }
                        label={text}
                        sx={{ my: 1 }}
                      />
                    ))}
                  </FormControl>
                </>):<Box><Typography variant="body1">No Courses Available</Typography></Box>}
                </>
              )}

              {tabIndex === 1 && (
              <>
                {showTab2?(  <>
                  <Typography variant="h6" sx={{ mt: 2 }}>
                    Course Code
                  </Typography>
                  <Grid container spacing={2} sx={{ mt: 2 }}>
                    {/* Left Side: Course Code Cards */}
                    <Grid size={{ xs: 12 }}>
                      <Grid container spacing={1.5}>
                        {projSubmissionCategories?.map(
                          (course: any, index: number) => {
                            const formattedDate = new Intl.DateTimeFormat("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }).format(
                              new Date(course.LastDateOfSubmissionWithFine)
                            );

                            return (
                              <Fragment key={index}>
                                {course.IsCertificateCourse === 1 ? (
                                  <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                                    <Card
                                      sx={{
                                        p: 2,
                                        textAlign: "center",
                                        cursor: "pointer",
                                        backgroundColor:
                                          useCourseCode2 === course.CourseCode
                                            ? "primary.light"
                                            : "",
                                        border:
                                          useCourseCode2 === course.CourseCode
                                            ? "2px solid"
                                            : "1px solid gray",
                                        borderColor:
                                          useCourseCode2 === course.CourseCode
                                            ? "primary.main"
                                            : "gray",
                                        position: "relative",
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-between",
                                        transition: "0.3s ease-in-out",
                                        "&:hover": {
                                          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                        },
                                      }}
                                      onClick={() => {
                                        setCourseCode2(course.CourseCode);
                                        // setShowPlagiarism(true);
                                      }}
                                    >
                                      {/* Top Center Title */}
                                      <Typography
                                        variant="subtitle2"
                                        sx={{
                                          fontWeight: "bold",
                                          color: "text.secondary",
                                          position: "absolute",
                                          top: 8,
                                          left: "50%",
                                          transform: "translateX(-50%)",
                                        }}
                                      >
                                        {course.CourseName}
                                      </Typography>

                                      {/* Main Content */}
                                      <CardContent sx={{ mt: 3 }}>
                                        <AssignmentIcon
                                          sx={{
                                            color:
                                              useCourseCode2 === course.CourseCode
                                                ? "primary.main"
                                                : "text.secondary",
                                            fontSize: 30,
                                          }}
                                        />
                                        <Typography
                                          variant="h6"
                                          sx={{
                                            mt: 1,
                                            fontWeight: "bold",
                                            color:
                                              useCourseCode2 === course.CourseCode
                                                ? "primary.main"
                                                : "text.primary",
                                          }}
                                        >
                                          {course.CourseCode}
                                        </Typography>
                                      </CardContent>

                                      {/* Bottom: Due Date and Status */}
                                      <Box
                                        sx={{
                                          display: "flex",
                                          justifyContent: "space-between",
                                          alignItems: "center",
                                          px: 0,
                                          pb: 1,
                                        }}
                                      >
                                        <Typography
                                          variant="caption"
                                          sx={{
                                            color: "text.secondary",
                                            fontWeight: 500,
                                          }}
                                        >
                                          Due: {formattedDate}
                                        </Typography>
                                        <Typography
                                          variant="caption"
                                          sx={{
                                            fontWeight: "bold",
                                            color:
                                              course.Status === "Uploaded"
                                                ? "success.main"
                                                : "warning.main",
                                          }}
                                        >
                                          Status: {course.Status}
                                        </Typography>
                                      </Box>

                                      {/* Selected Avatar */}
                                      {useCourseCode2 === course.CourseCode && (
                                        <Avatar
                                          sx={{
                                            bgcolor: "primary.main",
                                            width: 26,
                                            height: 26,
                                            position: "absolute",
                                            top: 8,
                                            right: 8,
                                            boxShadow: 1,
                                          }}
                                        >
                                          <CheckCircleIcon fontSize="small" />
                                        </Avatar>
                                      )}
                                    </Card>
                                  </Grid>
                                ) : null}
                              </Fragment>
                            );
                          }
                        )}
                      </Grid>
                    </Grid>
                    {useCourseCode2 && (
                      <>
                        {/* bottom Side: Summer Training Options */}
                        <Grid size={{ xs: 12, md: 6 }}>
                          <Card
                            sx={{
                              p: 2,
                              border: "1px solid",
                              borderColor: "primary.main",
                              borderRadius: 1,
                              boxShadow: 1,
                              textAlign: "center",
                            }}
                          >
                            <Typography
                              variant="h6"
                              sx={{ mb: 2, fontWeight: "bold" }}
                            >
                              Summer Training Options
                            </Typography>

                            <Grid container spacing={2} justifyContent="center">
                              {options.map((item, index) => (
                                <Grid key={index} sx={{ position: "relative" }}>
                                  <Button
                                    variant={
                                      selectedTraining === item.label
                                        ? "contained"
                                        : "outlined"
                                    }
                                    startIcon={item.icon}
                                    onClick={() => {
                                      //   alert(`You have selected: ${item.label}`);
                                      setSelectedTraining(item.label);
                                      //   setSummerTrani(true);
                                    }}
                                    sx={{
                                      px: 2,
                                      py: 1,
                                      fontSize: "14px",
                                      fontWeight: "bold",
                                      bgcolor:
                                        selectedTraining === item.label
                                          ? "primary.main"
                                          : "",
                                      color:
                                        selectedTraining === item.label
                                          ? "white"
                                          : "primary.main",
                                      borderColor: "primary.main",
                                      // "&:hover": {
                                      //   bgcolor:
                                      //     selectedTraining === item.label
                                      //       ? "primary.dark"
                                      //       : "#f0f4ff",
                                      // },
                                    }}
                                  >
                                    {item.label}
                                  </Button>
                                </Grid>
                              ))}
                            </Grid>
                          </Card>
                        </Grid>
                      </>
                    )}
                  </Grid>
                  {useCourseCode2 && (
                    <>
                      <Box sx={{ mt: 2 }}>
                        <Grid container spacing={2}>
                          <Grid size={{ xs: 12, md: 6 }}>
                            <Card
                              sx={{
                                p: 1,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                height: "100%",
                              }}
                            >
                             <CardContent
                                sx={{
                                  bgcolor: isDarkMode ? "#1e293b" : "#ffffff",
                                  borderRadius: "12px",
                                  transition: "0.3s ease",
                                }}
                              >
                                <Typography
                                  variant="h6"
                                  sx={{
                                    mb: 2,
                                    fontWeight: "bold",
                                    color: isDarkMode ? "#ffffff" : "#1f2937",
                                  }}
                                  
                                >
                                  Organization Type (Government/Private)
                                </Typography>

                                <Grid container spacing={3}>
                                  {[
                                    {
                                      type: "Government",
                                      label: "Government",
                                      icon: <ApartmentIcon />,
                                    },
                                    {
                                      type: "private",
                                      label: "Private",
                                      icon: <BusinessIcon />,
                                    },
                                  ].map(({ type, label, icon }) => (
                                    <Grid key={type}>
                                      <Chip
                                        label={label}
                                        icon={icon}
                                        clickable
                                        onClick={() => setOrganizationType(type)}
                                        sx={{
                                          fontSize: "14px",
                                          p: 2,
                                          borderRadius: "8px",
                                          transition: "0.2s ease",
                                          cursor: "pointer",

                                          // background when selected
                                          backgroundColor:
                                            organizationType === type
                                              ? (theme) => theme.palette.primary.main
                                              : isDarkMode
                                              ? "#334155"
                                              : "#ffffff",

                                          // text color
                                          color:
                                            organizationType === type
                                              ? "#ffffff"
                                              : isDarkMode
                                              ? "#e2e8f0"
                                              : "#1f2937",

                                          // border - consistent width to prevent movement
                                          border:
                                            organizationType === type
                                              ? "2px solid"
                                              : "2px solid",
                                          
                                          borderColor:
                                            organizationType === type
                                              ? (theme) => theme.palette.primary.main
                                              : isDarkMode
                                              ? "transparent"
                                              : "#d1d5db",

                                          "&:hover": {
                                            backgroundColor:
                                              organizationType === type
                                                ? (theme) => theme.palette.primary.dark
                                                : isDarkMode
                                                ? "#475569"
                                                : "#f3f4f6",
                                          },
                                        }}
                                      />
                                    </Grid>      
                                  ))}
                                </Grid>      </CardContent>

                            </Card>
                          </Grid>

                          <Grid size={{ xs: 12, md: 6 }}>
                            <Card sx={{ p: 0, width: "100%", height: "200px" }}>
                              <CardContent>
                                <Typography
                                  variant="h6"
                                  sx={{ mb: 2, fontWeight: "bold" }}
                                >
                                  Organization Address
                                </Typography>
                                <TextField
                                  fullWidth
                                  label="Enter Address"
                                  multiline
                                  rows={2}
                                  required
                                  value={organizationAddress}
                                  onChange={(e) => {
                                    setOrganizationAddress(e.target.value);
                                  }}
                                />
                              </CardContent>
                            </Card>
                          </Grid>
                        </Grid>
                      </Box>
                    </>
                  )}
                  {useCourseCode2 && (
                    <>
                      <Grid
                        size={{ xs: 12 }}
                        sx={{
                          mt: 2,
                          my: 2,
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >

                        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                          {/* Country */}
                          <FormControl sx={{ flex: 1, minWidth: 120 }} required>
                            <InputLabel>Country</InputLabel>

                            <Select
                              fullWidth
                              label="Country"
                              value={country}
                              onChange={async (e) => {
                                const selectedCountry = e.target.value;
                                setCountry(selectedCountry);
                                setHiddenCountry(true);

                                await stateselect(selectedCountry);

                                setState("");
                                setCity("");
                                setCountryCityDetails([]);
                              }}
                              MenuProps={{
                                PaperProps: {
                                  sx: {
                                    maxHeight: 218,
                                    overflow: 'auto',
                                  }
                                }
                              }}
                            >
                              {/* <Scrollbar sx={{height:"218px"}}> */}
                              {countryDetails?.map((item: any, key: number) => (
                                <MenuItem key={key} value={item.CountryName}>
                                  {item.CountryName}
                                </MenuItem>
                              ))}
                              {/* </Scrollbar> */}
                            </Select>
                          </FormControl>

                          {/* STATE */}
                          <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 120 }}>
                            <FormControl
                              fullWidth
                              required
                              onMouseDown={(e) => {
                                if (!country) {
                                  e.preventDefault();
                                  setSnackbar({ open: false, message: "", severity: "warning", key: Date.now() });
                                  setTimeout(() => {
                                    setSnackbar({
                                      open: true,
                                      message: "Please select a country first.",
                                      severity: "warning",
                                      key: Date.now(),
                                    });
                                  }, 50);
                                }
                              }}
                            >
                              <InputLabel>State</InputLabel>
                              <Select
                                value={state}
                                onChange={async (e) => {
                                  const selectedState = e.target.value;
                                  setState(selectedState);
                                  setStateFields(true);

                                  if (selectedState !== "AnyOther") {
                                    await cityselect(selectedState);
                                    setCity("");
                                  } else {
                                    setCity(""); // Reset city when "AnyOther" selected
                                  }
                                }}
                                disabled={!country}
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      maxHeight: 218,
                                      overflow: "auto",
                                    },
                                  },
                                }}
                              >
                                {stateDetails?.map((item: any, index: number) => (
                                  item.State !== "Other" && (
                                    <MenuItem key={index} value={item.State}>
                                      {item.State}
                                    </MenuItem>
                                  )
                                ))}      
                                </Select>
                            </FormControl>

                            {/* Show textbox if "AnyOther" is selected */}
                            {state === "Any Other" && (
                              <TextField
                                fullWidth
                                placeholder="Enter your State"
                                value={customState}
                                onChange={(e) => setCustomState(e.target.value)}
                                sx={{ mt: 1 }}
                              />
                            )}
                          </Box>

                          {/* CITY */}
                          <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 120 }}>
                            <FormControl
                              fullWidth
                              required
                              onMouseDown={(e) => {
                                if (!state) {
                                  e.preventDefault();
                                  setSnackbar({ open: false, message: "", severity: "warning", key: Date.now() });
                                  setTimeout(() => {
                                    setSnackbar({
                                      open: true,
                                      message: "Please select a state first.",
                                      severity: "warning",
                                      key: Date.now(),
                                    });
                                  }, 50);
                                }
                              }}
                            >
                              <InputLabel>City</InputLabel>
                              <Select
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                disabled={!state}
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      maxHeight: 218,
                                      overflow: "auto",
                                    },
                                  },
                                }}
                              >
                                {countryCityDetails?.map((item: any, index: number) => 
                                 item.CityName !== "Other" &&  (
                                  <MenuItem key={index} value={item.CityName}>
                                    {item.CityName}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>

                            {/* Show textbox if "AnyOther" is selected */}
                            {city === "Any Other" && (
                              <TextField
                                fullWidth
                                placeholder="Enter your City"
                                value={customCity}
                                onChange={(e) => setCustomCity(e.target.value)}
                                sx={{ mt: 1 }}
                              />
                            )}
                          </Box>


                          <TextField
                            fullWidth
                            sx={{ width: "25rem", mb: 2 }}
                            label="Specialization"
                            value={specialization}
                            onChange={(e) => setSpecialization(e.target.value)}
                            required
                          />
                          
                          <TextField
                            fullWidth
                            sx={{ width: "25rem", mt: "10" }}
                            label="Enter Organization Name"
                            // placeholder="Enter Organization Name"
                            value={organizationName}
                            onChange={(e) => setOrganizationName(e.target.value)}
                            required
                            />
                            {selectedTraining === "Full Term Internship/OJT" && (
                              <TextField
                            fullWidth
                            sx={{ width: "25rem", mt: "10" }}
                            label="External CA Marks Obtained"
                            placeholder="0"
                            value={externalMarks}
                            type="number"
                            onChange={(e) => {
                                const value = e.target.value;
                                if (value === "" || (Number(value) >= 0 && Number(value) <= 100)) {
                                  setexternalMarks(value);
                                }
                              }}
                            slotProps={{ htmlInput: { min: 0, max: 100 } }}
                          />
                            )}
                                                    
                        </Box>

                      </Grid>



                      <Grid size={{ xs: 12 }} >
                        

                        <Grid container spacing={2} flexWrap="wrap">
                          {/* Card for Upload Section */}
                          <Grid size={{ xs: 12, sm: 6 }} >
                            
                            <Card
                              elevation={0}
                              sx={{ p: 3, borderRadius: "16px", height: "100%" }}
                            >
                              <Typography
                                variant="h6"
                                sx={{ fontWeight: "bold", mb: 2 }}
                              >
                                Upload Report:
                              </Typography>
                              
                              <Box display="flex" flexDirection="column" gap={3}>
                                {[
                                  "Proof of External CA Marks",
                                  "Salary Slips",
                                  "Training Report",
                                  "Training Certificate",
                                ].map((label, index) => (
                                  <Fragment key={index}>
                                    {checkIsCertificateCourse(label) ? (
                                      <Grid
                                        container
                                        alignItems="center"
                                        spacing={2}
                                      >
                                        <Grid size={{ xs: 5 }}>
                                          <Typography
                                            variant="body2"
                                            sx={{
                                              fontWeight: "bold",
                                              color:
                                                theme.palette.mode === "dark"
                                                  ? "#ffffff"
                                                  : "#374151",
                                              display: "flex",
                                              textAlign: "center",
                                              pr: 1,
                                            }}
                                          >
                                            <AssignmentIcon
                                              sx={{ color: "#0085DB", mr: 1 }}
                                            />
                                            {label}
                                          </Typography>
                                        </Grid>

                                        <Grid size={{ xs: 5 }}>
                                          <Button
                                            variant="outlined"
                                            component="label"
                                            fullWidth
                                            sx={{
                                              p: 1.5,
                                              fontSize: "14px",
                                              fontWeight: "bold",
                                              textTransform: "none",
                                              borderRadius: "12px",
                                              color: "primary",
                                            }}
                                            startIcon={<CloudUploadIcon />}
                                          >
                                            Upload
                                            <input
                                              type="file"
                                              hidden
                                              onChange={(e) =>
                                                handleFileChange2(e, label)
                                              }

                                            />
                                          </Button>
                                        </Grid>
                                      </Grid>
                                    ) : null}
                                  </Fragment>
                                ))}
                              </Box>
                            </Card>
                          </Grid>

                          {/* Card for Uploaded Files Section */}
                          <Grid size={{ xs: 12, sm: 6 }}>
                             <Card
                              elevation={0}
                              sx={{ p: 3, borderRadius: "16px", height: "100%" }}
                            >
                              <Typography
                              variant="h6"
                              sx={{
                                fontWeight: "bold",
                                color: isDarkMode ? "#fff" : "#1f2937",
                                 mb: 2
                              }}
                              
                            >
                              Uploaded Files:
                            </Typography>

                            <Box sx={{ maxHeight: 320, overflowY: "auto", pr: 1 }}>
                              {Object.entries(files2).map(([label, file]) =>
                                file ? (
                                  <Fade in={!!file} timeout={500} key={label}>
                                    <Card
                                      sx={{
                                        mb: 2,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        borderRadius: "12px",
                                        p: 1.5,
                                        transition: "0.3s ease",
                                        "&:hover": {
                                          boxShadow:
                                            "0px 3px 8px rgba(0, 0, 0, 0.1)",
                                        },
                                      }}
                                    >
                                      <Box display="flex" alignItems="center">
                                        <Box position="relative" mr={2}>
                                          <Avatar
                                            alt={file.name}
                                            src={
                                              file.type.startsWith("image/")
                                                ? URL.createObjectURL(file)
                                                : undefined
                                            }
                                            sx={{
                                              width: 50,
                                              height: 50,
                                              bgcolor: !file.type.startsWith(
                                                "image/"
                                              )
                                                ? "#cbd5e1"
                                                : "transparent",
                                              fontSize: "18px",
                                              fontWeight: "bold",
                                              color: isDarkMode
                                                ? "#fff"
                                                : "#1f2937",
                                            }}
                                          >
                                            {!file.type.startsWith("image/") &&
                                              "📄"}
                                          </Avatar>
                                        </Box>

                                        <Box>
                                          <Typography
                                            variant="body2"
                                            sx={{
                                              fontWeight: "bold",
                                              color: isDarkMode
                                                ? "#fff"
                                                : "#1f2937",
                                            }}
                                          >
                                            {label}
                                          </Typography>
                                          <Typography
                                            variant="caption"
                                            sx={{
                                              color: "#6b7280",
                                              fontWeight: 500,
                                            }}
                                          >
                                            {file.name}
                                          </Typography>
                                        </Box>
                                      </Box>

                                      <IconButton
                                        onClick={() => {
                                          const updated = { ...files2 };
                                          delete updated[label];
                                          setFiles2(updated);
                                        }}
                                        color="error"
                                      >
                                        <DeleteIcon />
                                      </IconButton>
                                    </Card>
                                  </Fade>
                                ) : null
                              )}
                            </Box>
                            </Card>
                          </Grid>
                        </Grid>


                      </Grid>

                      <Grid size={{ xs: 12 }} my={2}>
                        <Alert severity="error">
                          Note: Please upload a PDF file only (Max: 5MB).
                        </Alert>
                      </Grid>
                    </>
                  )}
                  {/* Snackbar */}
                  <Snackbar
                    key={snackbar.key} 
                    open={snackbar.open}
                    autoHideDuration={4000}
                    anchorOrigin={{ vertical: "top", horizontal: "center" }}
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                  >
                    <Alert
                      onClose={() =>
                        setSnackbar({ ...snackbar, open: false })
                      }
                      severity={snackbar.severity as "warning"}
                      sx={{ width: "100%" }}
                    >
                      {snackbar.message}
                    </Alert>
                  </Snackbar>
                  <FormControl fullWidth margin="normal">
                    {certificateItems.map((text: any, i: number) => (
                      <FormControlLabel
                        key={i}
                        control={
                          <Checkbox
                            checked={checkedState[i] || false}
                            onChange={() => handleCheckboxChange(i)}
                          />
                        }
                        label={text}
                        sx={{ my: 1 }}
                      />
                    ))}
                  </FormControl>
                </>):(<Box><Typography variant="body1">No Courses Available</Typography></Box>)}
              </>
              )}

              <Grid container justifyContent="flex-end" sx={{ mt: 3 }}>
                <Grid size={{ xs: 10, sm: 3 }}>
                  <Button variant="contained" color="primary" fullWidth onClick={onsubmit} disabled={!allChecked}>
                    Submit
                  </Button>
                </Grid>
              </Grid>
            </Box>
          ) :
            (

              <Typography sx={{ textAlign: "center", mb: { lg: 10 }, mt: { lg: "20%" } }}>No Courses Available</Typography>

            )}
        </Card>
      )}
    </Box>
  );
};

export default UploadCapstoneProject;