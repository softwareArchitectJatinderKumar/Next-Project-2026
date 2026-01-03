'use client'
import Breadcrumb from '@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import CertificateTabs from './CertificateTabs';
import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import StepContent from "@mui/material/StepContent";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import DescriptionIcon from "@mui/icons-material/Description";

import {
  IconChecks,
  IconCircleCheckFilled,
  IconContract,
  IconFileText,
  IconHelpCircle,
  IconHome,
  IconPhone,
  IconRestore,
  IconSchool,
  IconSearch,
  IconStarFilled,
  IconUser,
} from "@tabler/icons-react";
import {
  Alert,
  Avatar,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  Grid,
  InputAdornment,
  Stack,
  StepIconProps,
  TextField,
  useTheme,
} from "@mui/material";
import ParentCard from "@/app/components/shared/ParentCard";
import BlankCard from "@/app/components/shared/BlankCard";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import ChildCard from "@/app/components/shared/ChildCard";
import { redirect } from "next/dist/server/api-utils";
import { useState } from 'react';

const steps = [
  {
    step: 1,
    label: "Read Instruction",
    description: `For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.`,
  },
  {
    step: 2,
    label: "Faculty Ranking",
    description:
      "An ad group contains one or more ads which target a shared set of keywords.",
  },
  {
    step: 3,
    label: "Credential Verification",
    description: `Try out different ad text to see what brings in the most customers,
              and learn how to enhance your ads using features like ad extensions.
              If you run into any problems with your ads, find out how to tell if
              they're running and how to resolve approval issues.`,
  },
  {
    step: 4,
    label: "No Dues",
    description: `Try out different ad text to see what brings in the most customers,
              and learn how to enhance your ads using features like ad extensions.
              If you run into any problems with your ads, find out how to tell if
              they're running and how to resolve approval issues.`,
  },
];
const InstructionCard = ({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) => (
  <Card
    variant="outlined"
    sx={{
      mb: 1,
      backgroundColor: "#fdfdfd",
      alignSelf: "flex-start",
      width: "100%",
      p: 1,
    }}
  >
    <CardContent sx={{ p: 1, width: "100%" }}>
      <Stack direction="row" spacing={1.5} alignItems="flex-start">
        <Box mt={0.5}>{icon}</Box>
        <Box>
          <Typography variant="subtitle1" fontWeight="bold" mb={0.5}>
            {title}
          </Typography>
          <Typography
            variant="body2"
            component="div"
            sx={{ color: "text.secondary", lineHeight: 1.8 }}
          >
            {children}
          </Typography>
        </Box>
      </Stack>
    </CardContent>
  </Card>
);


const StudentCertificate = () => {
  const BCrumb = [
    {
      to: "/dashboard",
      title: "Home",
    },
    {
      title: "Certificate Request",
    },
  ];
  const [programComplete, setProgramComplete] = React.useState<number>(0);
  const [showCertificateModal, setShowCertificateModal] = React.useState(false);
  const [snackbarOpen, setSnackbarOpen] = React.useState(false);
  const [snackbarMessage, setSnackbarMessage] = React.useState("");
  const [snackbarSeverity, setSnackbarSeverity] = React.useState<
    "error" | "warning" | "info" | "success"
  >("error");
  const [error, setError] = React.useState<string | null>(null);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);

  const showSnackbar = (
    message: string,
    severity: "error" | "warning" | "info" | "success" = "error"
  ) => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const [activeStep, setActiveStep] = React.useState(0);
  const [isChecked, setIsChecked] = React.useState(false);

  const handleNext = () => {
    if (activeStep === 0 && !isChecked) return;

    if (activeStep === 1 && programComplete === 0) {
      if (!isChecked2) {
        showSnackbar("Please verify your credentials before proceeding.");
        setSnackbarSeverity("warning");
        setShowCertificateModal(true);

        return;
      } else {
        showSnackbar("It's one time update, you cannot change it again");
        setActiveStep((prevStep) => prevStep + 1);
        setShowCertificateModal(true);

        return;
      }
    }
    if (activeStep === 1 && programComplete === 1) {
      if (rankedFaculty.length < 5) {
        showSnackbar("Please rank at least 5 faculty members before proceeding.");
        return;
      }
      if (!isChecked1) {
        showSnackbar("Please confirm that you have ranked the faculty members.");
        setSnackbarSeverity("warning");
        return;
      }
    }

    if (activeStep === 2) {
      if (!isChecked2) {
        showSnackbar("Please verify your credentials before proceeding.");
        setSnackbarSeverity("warning");
        return;
      } else {
        showSnackbar("It's one time update, you cannot change it again");
        setActiveStep((prevStep) => prevStep + 1);
        return;
      }
    }

    if (activeStep === steps.length - 1) {
      setShowCertificateModal(true);
      return;
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };
  const filteredSteps = steps.filter(step => {
    if ((step.step === 2 || step.step === 4) && programComplete === 0) {
      return false;
    }
    return true;
  });

  // const handleBack = () => {
  //   setActiveStep((prevActiveStep) => prevActiveStep - 1);
  // };

  //   const handleReset = () => {
  //     setActiveStep(0);
  //   };

  const theme = useTheme();
  const [searchTerm, setSearchTerm] = React.useState("");
  const [isChecked1, setIsChecked1] = React.useState(false);
  const [isChecked2, setIsChecked2] = React.useState(false);

  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      snap: string;
    }[];
  };
  const facultyList = [
    {
      title: "Andrew Grant",
      location: "El Salvador",
      avatar: "/images/profile/user-1.jpg",
    },
    {
      title: "Leo Pratt",
      location: "Bulgaria",
      avatar: "/images/profile/user-2.jpg",
    },
    {
      title: "Charles Nunez",
      location: "Nepal",
      avatar: "/images/profile/user-3.jpg",
    },
    {
      title: "Lora Powers",
      location: "Nepal",
      avatar: "/images/profile/user-4.jpg",
    },
    {
      title: "Daniel Kim",
      location: "India",
      avatar: "/images/profile/user-1.jpg",
    },
    {
      title: "Isha Singh",
      location: "India",
      avatar: "/images/profile/user-2.jpg",
    },
    {
      title: "Mei Tanaka",
      location: "Japan",
      avatar: "/images/profile/user-3.jpg",
    },
    {
      title: "Ahmed Zayed",
      location: "Egypt",
      avatar: "/images/profile/user-4.jpg",
    },
  ];

  const [rankedFaculty, setRankedFaculty] = React.useState<string[]>([]);

  // State for faculty ranking
  const getMedal = (index: number) => {
    switch (index) {
      case 0:
        return <Chip label="🥇 1st" color="warning" />;
      case 1:
        return <Chip label="🥈 2nd" color="secondary" />;
      case 2:
        return <Chip label="🥉 3rd" color="success" />;
      case 3:
        return <Chip label="4" variant="outlined" />;
      case 4:
        return <Chip label="5" variant="outlined" />;
      default:
        return null;
    }
  };
  const handleReset = () => {
    setRankedFaculty([]);
    setSearchTerm("");
    // setActiveStep(0);
  };

  const filteredFaculty = React.useMemo(() => {
    const lowerSearch = searchTerm.toLowerCase();
    const sorted = facultyList
      .filter((f) => f.title.toLowerCase().includes(lowerSearch))
      .sort((a, b) => {
        const aIndex = rankedFaculty.indexOf(a.title);
        const bIndex = rankedFaculty.indexOf(b.title);
        if (aIndex === -1 && bIndex === -1) return 0;
        if (aIndex === -1) return 1;
        if (bIndex === -1) return -1;
        return aIndex - bIndex;
      });
    return sorted;
  }, [searchTerm, facultyList, rankedFaculty]);

  //Student Dues Data
  const primary = theme.palette.primary.main;
  const primarylight = theme.palette.primary.light;

  const clearanceData = [
    {
      dueType:
        "From Concerned Faculty/School(if applicable): Dues Outstanding / Dues Cleared:",
      responsiblePerson: "Central Library::Dr. Yogish",
      mobileNo: "9876543072",
      status: 1,
    },
    {
      dueType: "From Central Library : Dues Outstanding / Dues Cleared:",
      responsiblePerson: "Central Library::Dr. Yogish",
      mobileNo: "9876543072",
      status: 1,
    },
    {
      dueType:
        "Amount of Security paid by the Students, Debit amount on account of fines etc, Additional payable amount pending, Total to be refunded/Additional amount to be paid for Clearance (if any)",
      responsiblePerson: "Department of Accounts (Administrative)::Krishan Lal",
      mobileNo: "9876543002",
      status: 1,
    },
    {
      dueType: "Clearance from Record Cell",
      responsiblePerson: "Department of Rec    ords::Vinod Kumar",
      mobileNo: "9876543409",
      status: 1,
    },
    {
      dueType: "Division of Admissions - Turnstile Cell",
      responsiblePerson: "Online Payment Support Cell::Gurpreet Singh",
      mobileNo: "9876543463",
      status: 0,
    },
  ];

  // Credentials Verfication Data
  const [editMode, setEditMode] = React.useState<boolean>(false);
  const [openModal, setOpenModal] = React.useState<boolean>(false);

  const [personalDetails, setPersonalDetails] = React.useState({
    studentName: "Rahul Kapoor",
    fatherName: "Ravi Kumar",
    motherName: "Rajni",
    gender: "M",
    mobile: "9016217648",
    address:
      "H No - 238, St No - 1, Bhanoki Road, Satnampura, Phagwara, Kapurthala, Punjab, India (144401)",
  });

  const [prevDetails, setPrevDetails] = React.useState({
    studentName: "Rahul Kapoor",
    fatherName: "Ravi Kumar",
    motherName: "Rajni",
    gender: "M",
    email: "aryXXXXXX@gmail.com",
    mobileNumber: "91XXXXXXX",
    HBuildingNo: "BUidling No. 23",
    Colony: "",
    City: "Ludhiana",
    State: "Punjab",
    District: "Ludhiana",
    Country: "India",
    Pincode: "176102",
  });
  const [updatedDetails, setUpdatedDetails] = React.useState({
    studentName: "Rahul Kapoor",
    fatherName: "Ravi Kumar",
    motherName: "Rajni",
    gender: "M",
    email: "rahXXXXXX@gmail.com",
    mobileNumber: "91XXXXXXX",
    HBuildingNo: "BUidling No. 23",
    Colony: "",
    City: "Ludhiana",
    State: "Punjab",
    District: "Ludhiana",
    Country: "India",
    Pincode: "176102",
    file: null,
  });

  const handleModalSubmit = () => {

    setSnackbarOpen(true);
    setOpenModal(false);
  };
  const handleUpdateCredentials = () => {
    setEditMode((prev) => !prev);
    if (editMode) {
      console.log("Updated Personal Details:", personalDetails);
    } else {
      // showSnackbar("You can update your credentials for one time only.");
      console.log("Entering edit mode");
    }
  };

  // const [subheading, setSubheading] = React.useState<string>("");

  const subheading = [
    {
      step: "Read the instructions carefully before proceeding.",
    },
    {
      step: "Rank your faculty members based on your experience.",
    },

    {
      step: "Verify your credentials before applying for certificates.",
    },
    {
      step: "Check your dues before proceeding with the application.",
    },
  ];

  const CustomStepIcon = (props: StepIconProps) => {
    const { active, completed, icon } = props;
    const theme = useTheme();

    const icons: { [key: number]: React.ReactNode } = {
      1: (
        <IconFileText
          size={24}
          color={
            completed
              ? theme.palette.success.main
              : active
                ? theme.palette.primary.main
                : "#ccc"
          }
        />
      ),
      2: (
        <IconStarFilled
          size={24}
          color={
            completed
              ? theme.palette.success.main
              : active
                ? theme.palette.primary.main
                : "#ccc"
          }
        />
      ),
      3: (
        <IconUser
          size={24}
          color={
            completed
              ? theme.palette.success.main
              : active
                ? theme.palette.primary.main
                : "#ccc"
          }
        />
      ),
      4: (
        <IconContract
          size={24}
          color={
            completed
              ? theme.palette.success.main
              : active
                ? theme.palette.primary.main
                : "#ccc"
          }
        />
      ),
    };
    // 🔥 THIS IS IMPORTANT: RETURN THE JSX
    return (
      <Box sx={{ display: "flex", alignItems: "center" }}>
        {icons[Number(icon)]}
      </Box>
    );
  };
  return (
    <>
      {
        showCertificateModal != true ? (
          <Box sx={{ maxWidth: 2100 }}>
            <Breadcrumb title="Certificate Request" items={BCrumb} />
            <Stepper
              activeStep={activeStep}
              orientation="vertical"
              connector={
                <Box
                  sx={{
                    "& .MuiStepConnector-line": {
                      minHeight: 20,
                      borderLeftWidth: 2,
                      borderColor: theme.palette.divider,
                    },
                  }}
                />
              }
            >
              {filteredSteps.map((step, index) => (
                <Step key={step.label}>
                  <StepLabel
                    StepIconComponent={CustomStepIcon}
                    optional={
                      <Typography variant="caption" color="textSecondary">
                        {subheading[index]?.step}
                      </Typography>
                    }
                  >
                    {step.label}
                  </StepLabel>
                  <StepContent sx={{ minHeight: 25 }}>
                    {step.step === 1 && (
                      <ParentCard title="Certificate Application Guidelines">
                        <Box px={1} py={1} mt={-3}>
                          {/* Header */}
                          <InstructionCard
                            icon={<IconFileText color="teal" size={28} />}
                            title="Through this interface a student can apply for the following:"
                          >
                            a. Updation of Student's Information <br />
                            b. Certificates
                          </InstructionCard>

                          <InstructionCard
                            icon={<IconCircleCheckFilled color="orange" size={28} />}
                            title="Steps to be followed for Application Procedure"
                          >
                            <ol style={{ paddingLeft: "1rem", margin: 0 }}>
                              <li>
                                Faculty feedback is mandatory to proceed to the next
                                step.
                              </li>
                              <li>
                                Before applying for certificates, verify your Name,
                                Father's Name, Mother's Name, and DOB in the{" "}
                                <strong>Credential Verification</strong> tab.
                              </li>
                              <li>
                                If there is any error, click{" "}
                                <strong>"Update Credentials"</strong> and upload your
                                10th mark sheet.
                              </li>
                              <li>
                                You cannot apply for certificates while updates are
                                pending (up to 3 working days).
                              </li>
                              <li>
                                No Dues must be cleared before certificate
                                application. Check status in <strong>No Dues</strong>.
                              </li>
                              <li>
                                Click <strong>Apply Certificates</strong> to begin
                                your request.
                              </li>
                              <li>
                                Can’t find your certificate? Go to{" "}
                                <strong>Other Request</strong> and upload documents.
                              </li>
                              <li>
                                After payment, track status under{" "}
                                <strong>My Certificates</strong>.
                              </li>
                              <li>
                                <strong>
                                  <b>
                                    THE FEE OF THE DOCUMENTS/CERTIFICATES WILL NOT BE
                                    REFUNDED TO THE STUDENT AT ANY COST & THEY HAVE TO
                                    PAY THE FEE AGAIN FOR THE REQUIRED CERTIFICATE(S)
                                    IN CASE OF RE-APPLICATION.
                                  </b>
                                </strong>
                              </li>
                              <li>
                                <strong>Collection Timelines:</strong> Certificates
                                marked ‘Packed’ are ready in 3–5 working days. Not
                                collected in 20–25 days? They will be destroyed (no
                                refund).
                              </li>
                              <li>
                                <strong>Collection Process:</strong> Use your token
                                from <strong>Print Receipt</strong> to collect from
                                Building 32, Room 101.
                              </li>
                              <li>
                                <strong>Dispatch Option:</strong> Documents dispatched
                                within 15 days (charges non-refundable, university not
                                liable for transit issues).
                              </li>
                              <li>
                                <strong>Express Mode:</strong> Urgent issuance
                                available with extra fees.
                              </li>
                            </ol>
                          </InstructionCard>

                          {/* Query Section */}
                          <InstructionCard
                            icon={<IconHelpCircle color="blue" size={28} />}
                            title="Need Help?"
                          >
                            For any queries related to certificates, please log a
                            request on RMS: <br />
                            <strong>
                              UMS Navigation → Relationship Management System → Log
                              Request
                            </strong>
                            <br />
                            <strong>Master Category:</strong> Records and Certificates{" "}
                            <br />
                            <strong>Sub Category:</strong> Letter of Recommendation
                            (LOR) <br />
                            <Box mt={1}>
                              <Button
                                variant="outlined"
                                color="primary"
                                // component={Link}
                                href="#"
                                target="_blank"
                              >
                                Log a Request
                              </Button>
                            </Box>
                          </InstructionCard>
                          <Box
                            display="flex"
                            justifyContent="center"
                            alignItems="left"
                            flexDirection="column"
                            mt={2}
                          >
                            <FormControlLabel
                              control={
                                <Checkbox
                                  checked={isChecked}
                                  onChange={(e) => setIsChecked(e.target.checked)}
                                  name="confirmRead"
                                />
                              }
                              label="I have read this information"
                            />
                            {/* <Button
                          variant="contained"
                          onClick={handleConfirm}
                          disabled={!isChecked}
                          sx={{width:'100px'}}
                        >
                          Confirm
                        </Button> */}
                            {/* for all programComplete stuedent we show them all steppers */}
                            <Box sx={{ mb: 2 }}>

                              {
                                programComplete !== 0 ? (<Button
                                  variant="contained"
                                  onClick={handleNext}
                                  sx={{ mt: 1, mr: 1 }}
                                >
                                  {index === steps.length - 1 ? "Finish" : "Continue"}
                                </Button>) : null

                              }
                              {/* only two steppers for programComplete Students */}
                              {
                                programComplete === 0 ? (<Button
                                  variant="contained"
                                  onClick={handleNext}
                                  sx={{ mt: 1, mr: 1 }}
                                >
                                  Continue
                                </Button>) : null
                              }
                              {/* <Button
                          disabled={index === 0}
                          onClick={handleBack}
                          sx={{ mt: 1, mr: 1 }}
                        >
                          Back
                        </Button> */}
                            </Box>
                          </Box>
                        </Box>
                      </ParentCard>
                    )}

                    {step.step === 2 && (
                      <ParentCard title="Faculty Feedback">
                        <Grid container spacing={2}>
                          <Grid size={12}>
                            <InstructionCard
                              icon={
                                <IconCircleCheckFilled color="orange" size={28} />
                              }
                              title="Steps to be followed for Faculty Ranking"
                            >
                              <ol style={{ paddingLeft: "1rem", margin: 0 }}>
                                <li>
                                  Rate the selected faculty members (as shown below)
                                  from "Rank 1" to "Rank 5" with "Rank 1" being
                                  awarded to the faculty member having the highest
                                  contribution in preparation for achievement of your
                                  career goals.
                                </li>
                                <li>
                                  To rate the faculty, click on the faculty member's
                                  name in order of your preference for ranking.
                                  <br />
                                  i.e. The faculty wished to be chosen at "Rank 1"
                                  should be clicked first, followed by faculty chosen
                                  for "Rank 2" and so on.
                                </li>
                                <li>
                                  To re-arrange a chosen Ranking set, click on "Reset"
                                  and follow the above-mentioned process again.
                                </li>
                              </ol>
                            </InstructionCard>
                          </Grid>
                          <Grid size={12}>
                            <Card
                              variant="outlined"
                              sx={{
                                mb: 0.5,
                                backgroundColor: "#fdfdfd",
                                alignSelf: "flex-start",
                                p: 1,
                              }}
                            >
                              <CardContent sx={{ p: 1, width: "100%" }}>
                                <Grid container spacing={2}>
                                  <Grid
                                    size={{ xs: 12 }}
                                    display={
                                      rankedFaculty.length === 0 ? "none" : "block"
                                    }
                                  >
                                    <Stack
                                      direction="row"
                                      spacing={1.5}
                                      alignItems="flex-start"
                                    >
                                      <Box mt={0.5}>
                                        {<IconStarFilled color="orange" size={28} />}
                                      </Box>
                                      <Box>
                                        <Typography
                                          variant="subtitle1"
                                          fontWeight="bold"
                                          mb={0.5}
                                        >
                                          {"Ranked Faculty"}
                                        </Typography>
                                      </Box>
                                    </Stack>
                                    <Grid container spacing={3} mt={1}>
                                      {rankedFaculty.map((name, index) => {
                                        const card = facultyList.find(
                                          (f) => f.title === name
                                        );
                                        if (!card) return null;
                                        return (
                                          <Grid
                                            key={index}
                                            size={{ xs: 12, sm: 6, lg: 2 }}
                                          >
                                            <BlankCard sx={{ height: "100%" }}>
                                              <CardContent
                                                sx={{
                                                  display: "flex",
                                                  flexDirection: "column",
                                                  justifyContent: "space-between",
                                                  height: "100%",
                                                }}
                                              >
                                                <Box>
                                                  <Box
                                                    display="flex"
                                                    justifyContent="center"
                                                    mb={2}
                                                  >
                                                    <Avatar
                                                      src={card.avatar}
                                                      sx={{ height: 80, width: 80 }}
                                                    />
                                                  </Box>
                                                  <Typography
                                                    variant="h6"
                                                    mb={1}
                                                    sx={{
                                                      fontSize: "0.8rem",
                                                      fontWeight: 600,
                                                      whiteSpace: "nowrap",
                                                      overflow: "hidden",
                                                      textOverflow: "ellipsis",
                                                      textAlign: "center",
                                                    }}
                                                  >
                                                    {card.title}
                                                  </Typography>
                                                  <Box
                                                    display="flex"
                                                    justifyContent="center"
                                                    mt={1}
                                                  >
                                                    {getMedal(index)}
                                                  </Box>
                                                </Box>

                                                <Stack spacing={1.5} mt={2}>
                                                  <Button
                                                    size="small"
                                                    variant="outlined"
                                                    color="secondary"
                                                    onClick={() =>
                                                      setRankedFaculty((prev) =>
                                                        prev.filter(
                                                          (n) => n !== card.title
                                                        )
                                                      )
                                                    }
                                                    fullWidth
                                                  >
                                                    Remove
                                                  </Button>
                                                </Stack>
                                              </CardContent>
                                            </BlankCard>
                                          </Grid>
                                        );
                                      })}
                                    </Grid>
                                  </Grid>
                                  <Grid size={{ xs: 12 }}>
                                    <Stack
                                      direction="row"
                                      spacing={1.5}
                                      alignItems="flex-start"
                                    >
                                      <Box mt={0.5}>
                                        {<IconSchool color="orange" size={28} />}
                                      </Box>
                                      <Box>
                                        <Typography
                                          variant="subtitle1"
                                          fontWeight="bold"
                                          mb={0.5}
                                        >
                                          {"List of Faculty"}
                                        </Typography>
                                      </Box>
                                    </Stack>
                                    <Grid size={{ xs: 12 }}>
                                      <Box mt={1}>
                                        <Stack
                                          direction={{ xs: "column", sm: "row" }}
                                          spacing={2}
                                          justifyContent="space-between"
                                          alignItems={{ xs: "stretch", sm: "center" }}
                                        >
                                          <TextField
                                            id="search"
                                            type="text"
                                            size="small"
                                            variant="outlined"
                                            placeholder="Search"
                                            value={searchTerm}
                                            onChange={(e) =>
                                              setSearchTerm(e.target.value)
                                            }
                                            fullWidth
                                            InputProps={{
                                              endAdornment: (
                                                <InputAdornment position="end">
                                                  <IconSearch size={16} />
                                                </InputAdornment>
                                              ),
                                            }}
                                          />

                                          <Box>
                                            <Button
                                              variant="contained"
                                              color="primary"
                                              startIcon={<IconRestore size={18} />}
                                              onClick={handleReset}
                                            >
                                              Restore
                                            </Button>
                                          </Box>
                                        </Stack>
                                      </Box>
                                    </Grid>
                                    <Grid container spacing={3} mt={2}>
                                      {filteredFaculty
                                        .filter(
                                          (f: any) => !rankedFaculty.includes(f.title)
                                        )
                                        .map((card: any, index: number) => (
                                          <Grid
                                            key={index}
                                            size={{ xs: 12, sm: 6, lg: 2 }}
                                          >
                                            <BlankCard sx={{ height: "100%" }}>
                                              <CardContent
                                                sx={{
                                                  display: "flex",
                                                  flexDirection: "column",
                                                  justifyContent: "space-between",
                                                  height: "100%",
                                                }}
                                              >
                                                <Box>
                                                  <Box
                                                    display="flex"
                                                    justifyContent="center"
                                                    mb={2}
                                                  >
                                                    <Avatar
                                                      src={card.avatar}
                                                      sx={{ height: 80, width: 80 }}
                                                    />
                                                  </Box>
                                                  <Typography
                                                    variant="h6"
                                                    mb={1}
                                                    sx={{
                                                      fontSize: "0.8rem",
                                                      fontWeight: 600,
                                                      whiteSpace: "nowrap",
                                                      overflow: "hidden",
                                                      textOverflow: "ellipsis",
                                                      textAlign: "center",
                                                    }}
                                                  >
                                                    {card.title}
                                                  </Typography>
                                                </Box>

                                                <Stack spacing={1.5} mt={2}>
                                                  <Button
                                                    size="small"
                                                    variant="contained"
                                                    color="primary"
                                                    onClick={() =>
                                                      rankedFaculty.length < 5 &&
                                                      setRankedFaculty((prev) => [
                                                        ...prev,
                                                        card.title,
                                                      ])
                                                    }
                                                    fullWidth
                                                  >
                                                    Add
                                                  </Button>
                                                </Stack>
                                              </CardContent>
                                            </BlankCard>
                                          </Grid>
                                        ))}
                                    </Grid>
                                  </Grid>
                                </Grid>
                              </CardContent>
                            </Card>
                          </Grid>
                          <Grid size={{ xs: 12 }}>
                            <Box
                              display="flex"
                              justifyContent="center"
                              alignItems="left"
                              flexDirection="column"
                            >
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    checked={isChecked1}
                                    onChange={(e) => setIsChecked1(e.target.checked)}
                                    name="confirmRead"
                                  />
                                }
                                label="I confirm that I have ranked the faculty based on my academic experience"
                              />
                              <Box sx={{ mb: 2 }}>
                                <Button
                                  variant="contained"
                                  onClick={handleNext}
                                  sx={{ mt: 1, mr: 1 }}
                                >
                                  {index === steps.length - 1 ? "Finish" : "Continue"}
                                </Button>
                                {/* <Button
                            disabled={index === 0}
                            onClick={handleBack}
                            sx={{ mt: 1, mr: 1 }}
                          >
                            Back
                          </Button> */}
                              </Box>
                              {/* <Button
                                        variant="contained"
                                        onClick={handleConfirm}
                                        disabled={!isChecked}
                                        sx={{width:'100px'}}
                                      >
                                        Confirm
                                      </Button> */}
                            </Box>
                          </Grid>
                        </Grid>
                      </ParentCard>
                    )}

                    {step.step === 3 && (
                      <ParentCard title="Credential Verification">
                        <CardContent sx={{ p: 1, mt: -3 }}>
                          {/* Main Content */}
                          <Grid container spacing={4}>
                            {/* Info Section */}
                            <Grid size={{ xs: 12, md: 8 }}>
                              {/* Personal Details */}
                              <Box mb={3}>
                                <Stack
                                  direction="row"
                                  alignItems="center"
                                  spacing={0.5}
                                  mb={1}
                                >
                                  <PersonIcon fontSize="small" color="primary" />
                                  <Typography
                                    variant="subtitle1"
                                    fontWeight="bold"
                                    color="primary"
                                  >
                                    Personal Details
                                  </Typography>
                                </Stack>
                                <Divider sx={{ my: 1 }} />
                                <Grid container spacing={1}>
                                  <Grid size={{ xs: 6 }}>
                                    <b>Student Name:</b>{" "}
                                    {editMode ? (
                                      <TextField
                                        size="small"
                                        variant="standard"
                                        value={personalDetails.studentName}
                                        onChange={(e) =>
                                          setPersonalDetails({
                                            ...personalDetails,
                                            studentName: e.target.value,
                                          })
                                        }
                                      />
                                    ) : (
                                      personalDetails.studentName
                                    )}
                                  </Grid>
                                  <Grid size={{ xs: 6 }}>
                                    <b>Father Name:</b>{" "}
                                    {editMode ? (
                                      <TextField
                                        size="small"
                                        variant="standard"
                                        value={personalDetails.fatherName}
                                        onChange={(e) =>
                                          setPersonalDetails({
                                            ...personalDetails,
                                            fatherName: e.target.value,
                                          })
                                        }
                                      />
                                    ) : (
                                      personalDetails.fatherName
                                    )}
                                  </Grid>
                                  <Grid size={{ xs: 6 }}>
                                    <b>Mother Name:</b>{" "}
                                    {editMode ? (
                                      <TextField
                                        size="small"
                                        variant="standard"
                                        value={personalDetails.motherName}
                                        onChange={(e) =>
                                          setPersonalDetails({
                                            ...personalDetails,
                                            motherName: e.target.value,
                                          })
                                        }
                                      />
                                    ) : (
                                      personalDetails.motherName
                                    )}
                                  </Grid>
                                  <Grid size={{ xs: 6 }}>
                                    <b>Gender:</b>{" "}
                                    {editMode ? (
                                      <TextField
                                        size="small"
                                        variant="standard"
                                        value={personalDetails.gender}
                                        onChange={(e) =>
                                          setPersonalDetails({
                                            ...personalDetails,
                                            gender: e.target.value,
                                          })
                                        }
                                      />
                                    ) : (
                                      personalDetails.gender
                                    )}
                                  </Grid>
                                </Grid>
                              </Box>

                              {/* Academic Details */}
                              <Box mb={3}>
                                <Stack
                                  direction="row"
                                  alignItems="center"
                                  spacing={0.5}
                                  mb={1}
                                >
                                  <SchoolIcon fontSize="small" color="info" />
                                  <Typography
                                    variant="subtitle1"
                                    fontWeight="bold"
                                    color="info"
                                  >
                                    Academic Details
                                  </Typography>
                                </Stack>
                                <Divider sx={{ my: 1 }} />
                                <Grid container spacing={1}>
                                  <Grid size={{ xs: 6 }}>
                                    <b>Program:</b> MCA
                                  </Grid>
                                  <Grid size={{ xs: 6 }}>
                                    <b>Degree Name:</b> Master of Computer
                                    Applications
                                  </Grid>
                                  <Grid size={{ xs: 6 }}>
                                    <b>Batch Year:</b> 2015
                                  </Grid>
                                  <Grid size={{ xs: 6 }}>
                                    <b>Student Status:</b> PC
                                  </Grid>
                                </Grid>
                              </Box>

                              {/* Contact Details */}
                              <Box>
                                <Stack
                                  direction="row"
                                  alignItems="center"
                                  spacing={0.5}
                                  mb={1}
                                >
                                  <LocationOnIcon fontSize="small" color="warning" />
                                  <Typography
                                    variant="subtitle1"
                                    fontWeight="bold"
                                    color="warning.main"
                                  >
                                    Contact Details
                                  </Typography>
                                </Stack>

                                <Divider sx={{ my: 1 }} />

                                <Grid container spacing={2}>
                                  {/* Left Column */}
                                  <Grid size={{ xs: 12, sm: 6 }}>
                                    <b>Phone Number:</b>
                                    {editMode ? (
                                      <TextField
                                        size="small"
                                        variant="outlined"
                                        fullWidth
                                        value={personalDetails.mobile}
                                        onChange={(e) =>
                                          setPersonalDetails({
                                            ...personalDetails,
                                            mobile: e.target.value,
                                          })
                                        }
                                      />
                                    ) : (
                                      <Typography variant="body2">
                                        {personalDetails.mobile}
                                      </Typography>
                                    )}
                                  </Grid>
                                  <Grid size={{ xs: 12, sm: 6 }}>
                                    <b>Address:</b>
                                    {editMode ? (
                                      <TextField
                                        size="small"
                                        variant="outlined"
                                        fullWidth
                                        value={personalDetails.address}
                                        onChange={(e) =>
                                          setPersonalDetails({
                                            ...personalDetails,
                                            address: e.target.value,
                                          })
                                        }
                                      />
                                    ) : (
                                      <Typography variant="body2">
                                        {personalDetails.address}
                                      </Typography>
                                    )}
                                  </Grid>
                                </Grid>
                              </Box>
                            </Grid>
                          </Grid>

                          {/* Agreement and Button */}
                          <Divider sx={{ my: 2 }} />
                          <Box
                            display="flex"
                            justifyContent="center"
                            alignItems="left"
                            flexDirection="column"
                          >
                            <FormControlLabel
                              control={
                                <Checkbox
                                  checked={isChecked2}
                                  onChange={(e) => setIsChecked2(e.target.checked)}
                                  name="confirmRead"
                                />
                              }
                              label="I undertake the above given information is correct and if at any stage this information is found to be incorrect later on, then I shall be liable to pay the correction charges for my credentials as per university policy."
                            />
                            <Box sx={{ mb: 0 }}>
                              {
                                programComplete !== 0 && (<Button
                                  variant="contained"
                                  onClick={handleNext}
                                  sx={{ mt: 1, mr: 1 }}
                                >
                                  {index === steps.length - 1 ? "Finish" : "Continue"}
                                </Button>)
                              }
                              {/* only two steppers for programComplete Students */}
                              {
                                programComplete === 0 && (<Button
                                  variant="contained"
                                  onClick={handleNext}
                                  sx={{ mt: 1, mr: 1 }}
                                >
                                  Finish
                                </Button>)
                              }
                              {!editMode && (
                                <Button
                                  // onClick={handleUpdateCredentials}
                                  onClick={() => setOpenModal(true)}
                                  variant="outlined"
                                  color="primary"
                                  sx={{ mt: 1, mr: 1 }}
                                >
                                  Update Credentials
                                </Button>
                              )}

                              {/* <Button
                          disabled={index === 0}
                          onClick={handleBack}
                          sx={{ mt: 1, mr: 1 }}
                        >
                          Back
                        </Button> */}
                              <Dialog
                                open={openModal}
                                onClose={() => setOpenModal(false)}
                                maxWidth="md"
                                fullWidth
                              >
                                <DialogTitle>Update Credentials</DialogTitle>
                                <DialogContent dividers>
                                  {/* Form Fields - use Grid and TextField like your screenshot */}
                                  <Box>
                                    <Typography
                                      variant="subtitle1"
                                      fontWeight={600}
                                      mb={1}
                                    >
                                      Personal Details
                                    </Typography>
                                    <Grid container spacing={2}>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              Student Name:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.studentName}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.studentName || ""}
                                          onChange={(e) =>
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              studentName: e.target.value,
                                            })
                                          }
                                        />
                                      </Grid>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              Father Name:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.fatherName}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.fatherName || ""}
                                          onChange={(e) =>
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              fatherName: e.target.value,
                                            })
                                          }
                                        />
                                      </Grid>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              Mother Name:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.motherName}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.motherName || ""}
                                          onChange={(e) =>
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              motherName: e.target.value,
                                            })
                                          }
                                        />
                                      </Grid>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              Gender:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.gender}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}

                                          value={updatedDetails.gender || ""}
                                          onChange={(e) =>
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              gender: e.target.value,
                                            })
                                          }
                                        />
                                      </Grid>
                                    </Grid>

                                    <Typography
                                      variant="subtitle1"
                                      fontWeight={600}
                                      mt={3}
                                      mb={1}
                                    >
                                      Contact Details
                                    </Typography>
                                    <Grid container spacing={2}>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              Email:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.email}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.email || ""}
                                          onChange={(e) => {
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              email: e.target.value,
                                            });
                                          }}
                                        />
                                      </Grid>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              Mobile Number:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.mobileNumber}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.mobileNumber || ""}
                                          onChange={(e) => {
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              mobileNumber: e.target.value,
                                            });
                                          }}
                                        />
                                      </Grid>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              H./BuildingNumber:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.HBuildingNo}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.HBuildingNo || ""}
                                          onChange={(e) => {
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              HBuildingNo: e.target.value,
                                            });
                                          }}
                                        />
                                      </Grid>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              Colony:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.Colony}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.Colony || ""}
                                          onChange={(e) => {
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              Colony: e.target.value,
                                            });
                                          }}
                                        />
                                      </Grid>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              City:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.City}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.City || ""}
                                          onChange={(e) => {
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              City: e.target.value,
                                            });
                                          }}
                                        />
                                      </Grid>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              State:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.State}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.State || ""}
                                          onChange={(e) => {
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              State: e.target.value,
                                            });
                                          }}
                                        />
                                      </Grid>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              District:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.District}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.District || ""}
                                          onChange={(e) => {
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              District: e.target.value,
                                            });
                                          }}
                                        />
                                      </Grid>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              Country:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.Country}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.Country || ""}
                                          onChange={(e) => {
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              Country: e.target.value,
                                            });
                                          }}
                                        />
                                      </Grid>
                                      <Grid size={{ xs: 6 }}>
                                        <TextField
                                          fullWidth
                                          size="small"
                                          label={
                                            <span>
                                              Pincode:{" "}
                                              <span
                                                style={{
                                                  color: "#F57C00",
                                                  fontWeight: 500,
                                                }}
                                              >
                                                {prevDetails.Pincode}
                                              </span>
                                            </span>
                                          }
                                          InputLabelProps={{
                                            shrink: true, // 🔹 This forces the label to always stay on top
                                          }}
                                          value={updatedDetails.Pincode || ""}
                                          onChange={(e) => {
                                            setUpdatedDetails({
                                              ...updatedDetails,
                                              Pincode: e.target.value,
                                            });
                                          }}
                                        />
                                      </Grid>
                                      <Box mt={4}>
                                        <Stack
                                          direction="row"
                                          alignItems="center"
                                          spacing={0.5}
                                          mb={1}
                                        >
                                          <DescriptionIcon
                                            fontSize="small"
                                            color="success"
                                          />
                                          <Typography
                                            variant="subtitle1"
                                            fontWeight="bold"
                                            color="success.main"
                                          >
                                            Supporting Documents
                                          </Typography>
                                        </Stack>

                                        <Divider sx={{ my: 1 }} />

                                        <Typography
                                          variant="body2"
                                          mb={2}
                                          color="text.secondary"
                                        >
                                          <b>ID Proof:</b> Upload scanned copy of 10th
                                          class marksheet/certificate in <b>.jpeg</b>,{" "}
                                          <b>.jpg</b>, or <b>.png</b> format. Max size
                                          2MB.
                                        </Typography>

                                        <Button variant="outlined" component="label">
                                          Choose File
                                          <input
                                            type="file"
                                            hidden
                                            accept="image/jpeg,image/png"
                                            onChange={(e) => {
                                              const file = e.target.files?.[0];
                                              if (!file) return;

                                              const allowedTypes = [
                                                "image/jpeg",
                                                "image/png",
                                              ];
                                              const maxSize = 2 * 1024 * 1024; // 2MB

                                              if (!allowedTypes.includes(file.type)) {
                                                setError(
                                                  "Only JPEG or PNG files are allowed."
                                                );
                                                return;
                                              }

                                              if (file.size > maxSize) {
                                                setError(
                                                  "File size should not exceed 2MB."
                                                );
                                                return;
                                              }

                                              // Clear error, store file, show snackbar
                                              setError(null);
                                              setSelectedFile(file);
                                              setPreviewUrl(
                                                URL.createObjectURL(file)
                                              );
                                              // setSnackbarOpen(true);
                                            }}
                                          />
                                        </Button>

                                        {/* File Preview */}
                                        {previewUrl && (
                                          <Box mt={2}>
                                            <Typography
                                              variant="caption"
                                              color="text.secondary"
                                              display="block"
                                              gutterBottom
                                            >
                                              Preview:
                                            </Typography>
                                            <img
                                              src={previewUrl}
                                              alt="Preview"
                                              style={{
                                                maxWidth: "200px",
                                                borderRadius: 8,
                                                border: "1px solid #ccc",
                                              }}
                                            />
                                          </Box>
                                        )}

                                        {previewUrl && (
                                          <Button
                                            variant="outlined"
                                            color="error"
                                            size="small"
                                            onClick={() => {
                                              setSelectedFile(null);
                                              setPreviewUrl(null);
                                            }}
                                            sx={{ height: "fit-content", mt: 3 }}
                                          >
                                            Delete
                                          </Button>
                                        )}
                                        <Snackbar
                                          open={snackbarOpen}
                                          autoHideDuration={3000}
                                          onClose={() => setSnackbarOpen(false)}
                                          anchorOrigin={{
                                            vertical: "bottom",
                                            horizontal: "center",
                                          }}
                                        >
                                          <Alert
                                            onClose={() => setSnackbarOpen(false)}
                                            severity="success"
                                            sx={{ width: "100%" }}
                                          >
                                            File uploaded successfully!
                                          </Alert>
                                        </Snackbar>
                                      </Box>{" "}
                                    </Grid>
                                  </Box>
                                </DialogContent>

                                <DialogActions>
                                  <Button
                                    onClick={() => {
                                      // Clear logic
                                      setOpenModal(false);
                                    }}
                                  >
                                    Clear
                                  </Button>
                                  <Button
                                    variant="contained"
                                    onClick={handleModalSubmit}
                                  >
                                    Save
                                  </Button>
                                </DialogActions>
                              </Dialog>
                              {programComplete !== 0 && (<Snackbar
                                open={snackbarOpen}
                                autoHideDuration={3000}
                                onClose={() => setSnackbarOpen(false)}
                                anchorOrigin={{
                                  vertical: "bottom",
                                  horizontal: "center",
                                }}
                              >
                                <Alert
                                  onClose={() => setSnackbarOpen(false)}
                                  severity="success"
                                  sx={{ width: "100%" }}
                                >
                                  Your updation request is generated
                                </Alert>

                              </Snackbar>)}

                            </Box>
                          </Box>
                        </CardContent>
                      </ParentCard>
                    )}

                    {step.step === 4 && (
                      <BlankCard>
                        <ChildCard title="No Dues">
                          <Stack spacing={2}>
                            {clearanceData.map((stat, i) => (
                              <Stack
                                direction="row"
                                spacing={3}
                                justifyContent="space-between"
                                alignItems="center"
                                key={i}
                              >
                                <Stack
                                  direction="row"
                                  alignItems="center"
                                  spacing={2}
                                >
                                  <Avatar
                                    variant="rounded"
                                    sx={{
                                      bgcolor: primarylight,
                                      color: primary,
                                      width: 40,
                                      height: 40,
                                    }}
                                  >
                                    <IconContract width={20} />
                                  </Avatar>
                                  <Box>
                                    <Typography
                                      variant="subtitle1"
                                      mb="1px"
                                      sx={{ fontWeight: "bold" }}
                                    >
                                      {stat.dueType}
                                    </Typography>
                                    <Box
                                      display="flex"
                                      alignItems="center"
                                      flexWrap="wrap"
                                      gap={2}
                                    >
                                      <Box
                                        display="flex"
                                        alignItems="center"
                                        gap={0.5}
                                      >
                                        <IconHome width={15} />
                                        <Typography
                                          variant="subtitle2"
                                          color="textSecondary"
                                        >
                                          {stat.responsiblePerson.split("::")[0]}
                                        </Typography>
                                      </Box>

                                      <Box
                                        display="flex"
                                        alignItems="center"
                                        gap={0.5}
                                      >
                                        <IconUser width={15} />
                                        <Typography
                                          variant="subtitle2"
                                          color="textSecondary"
                                        >
                                          {stat.responsiblePerson.split("::")[1]}
                                        </Typography>
                                      </Box>

                                      <Box
                                        display="flex"
                                        alignItems="center"
                                        gap={0.5}
                                      >
                                        <IconPhone width={15} />
                                        <Typography
                                          variant="subtitle2"
                                          color="textSecondary"
                                        >
                                          {stat.mobileNo}
                                        </Typography>
                                      </Box>
                                    </Box>
                                  </Box>
                                </Stack>

                                <Avatar
                                  variant="rounded"
                                  sx={{
                                    bgcolor: stat.status
                                      ? theme.palette.success.light
                                      : theme.palette.warning.light,
                                    color: stat.status
                                      ? theme.palette.success.main
                                      : theme.palette.warning.main,
                                    width: 40,
                                    height: 40,
                                  }}
                                >
                                  {stat.status ? (
                                    <IconChecks width={20} />
                                  ) : (
                                    <CloseIcon width={20} />
                                  )}
                                </Avatar>
                              </Stack>
                            ))}
                          </Stack>
                          <Divider sx={{ mt: 2 }} />

                          <footer
                            style={{
                              marginTop: "8px",
                              fontWeight: "bold",
                              textAlign: "justify",
                              textJustify: "inter-word",
                              fontSize: "15px",
                              color: "red",
                            }}
                          >
                            {
                              "Disclaimer:Kindly clear all pending dues before applying for certificates. Applications will not be processed until dues are settled."
                            }
                          </footer>
                          <Box sx={{ mb: 2 }}>
                            <Button
                              variant="contained"
                              onClick={handleNext}
                              sx={{ mt: 1, mr: 1 }}
                            >
                              {index === steps.length - 1 ? "Finish" : "Continue"}
                            </Button>
                            {/* <Button
                        disabled={index === 0}
                        onClick={handleBack}
                        sx={{ mt: 1, mr: 1 }}
                      >
                        Back
                      </Button> */}
                          </Box>
                        </ChildCard>
                      </BlankCard>
                    )}
                    {/* <Box sx={{ mb: 2 }}>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  sx={{ mt: 1, mr: 1 }}
                >
                  {index === steps.length - 1 ? 'Finish' : 'Continue'}
                </Button>
                <Button
                  disabled={index === 0}
                  onClick={handleBack}
                  sx={{ mt: 1, mr: 1 }}
                >
                  Back
                </Button>
              </Box> */}
                  </StepContent>
                </Step>
              ))}
            </Stepper>
            <Snackbar
              open={snackbarOpen}
              autoHideDuration={4000}
              onClose={handleSnackbarClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
              <MuiAlert
                onClose={handleSnackbarClose}
                severity={snackbarSeverity}
                sx={{ width: "100%" }}
              >
                {snackbarMessage}
              </MuiAlert>
            </Snackbar>

            {/* {activeStep === steps.length && (
        <Paper square elevation={0} sx={{ p: 3 }}>
          <Typography>All steps completed - you&apos;re finished</Typography>
          <Button onClick={handleReset} sx={{ mt: 1, mr: 1 }}>
            Reset
          </Button>
        </Paper>
      )} */}
          </Box>
        ) : (showCertificateModal && <CertificateTabs />)
      }

    </>
  )
}

export default StudentCertificate
