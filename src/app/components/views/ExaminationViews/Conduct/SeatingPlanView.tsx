"use client";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import DOMPurify from "dompurify";
import { Icon as IconifyIcon } from "@iconify/react";
import FeedbackIcon from "@mui/icons-material/Feedback";
import { alpha } from "@mui/material/styles";
import {
  IconAlertTriangleFilled,
  IconCalendar,
  IconClock,
  IconClockCode,
  IconDownload,
  IconFileText,
  IconHistoryToggle,
  IconHome,
  IconInfoHexagon,
  IconListCheck,
  IconSearch,
  IconX,
} from "@tabler/icons-react";
import DownloadIcon from "@mui/icons-material/Download";
import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import {
  getseatingPlanAction,
  SeatingPlanQRAction,
} from "@/app/actions/examination/conduct/getseatingplanAction";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import BlankCard from "@/app/components/shared/BlankCard";
import {
  Alert,
  Avatar,
  Button,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  Radio,
  RadioGroup,
  Snackbar,
  TextField,
  Tooltip,
} from "@mui/material";
import { SeatingPlan } from "@/app/api/interfaces/Examination/studentseatingplaninterface";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import theme from "@/utils/theme";
import {
  GetExamFeedbackQuestion,
  InsertExamFeedbackActions,
  SeatingPlanFeedbackAction,
} from "@/app/actions/examination/conduct/seatingPlanFeedbackAction";
import { downloadFTPFiles } from "@/app/actions/examination/DownloadFtpFiles/downloadFTPFiles";
import { QrCode } from "@mui/icons-material";
interface Props {
  bred: boolean;
}

interface SeatingPlanItem {
  CourseCode: string;
  CourseName: string;
  ExamDate: string;
  ExamTiming: string;
}
const SeatingPlanView = ({ bred }: Props) => {
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      registerationNumber: string;
      programName: string;
      studentSection: string;
      snap: string;
      name: string;
      studentEmail: any;
      fatherName: string;
    }[];
  };
  console.log("Snap:", profilee.profileData[0]?.snap);

  const [state, setState] = useState<{
    loading: boolean;
    success: boolean;
    error: string | null;
  }>({
    loading: true,
    success: false,
    error: "Just a moment! Retrieving your exam schedule...",
  });
  const [getSeatingPlanQuestion, setGetSeatingPlanQuestion] = useState<any[]>(
    []
  );
  const [QRData, setQRData] = useState<any>(null);
  // const [seatingPlanData, setSeatingPlanData] = useState([]);
  const [answers, setAnswers] = useState({});
  const [selectedPlan, setSelectedPlan] = useState<SeatingPlanItem | null>(
    null
  );
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  //for search parameter
  const [searchTerm, setSearchTerm] = useState("");
  //getting the session
  const { data: session } = useSession();
  //storing the data from API
  const [datafetched, setDatafetched] = useState<any[]>([]);
  const [originalData, setOriginalData] = useState<SeatingPlan[]>([]);

  const [showFeedBack, setShowFeedBack] = useState(false);
  const [seatingPlan, setSeatingPlan] = useState<any>([]);

  const [anchorEl2, setAnchorEl2] = useState(null);

  const handleClick2 = (event: any) => {
    setAnchorEl2(event.currentTarget);
  };

  const handleClose2 = () => {
    setAnchorEl2(null);
  };

  //Creating the form data to send in API
  useEffect(() => {
    const fetchData = async () => {
      if (session === undefined || session === null) return;
      if (!session?.user?.token) return;
      try {
        // const formData = new FormData();
        console.log("Session Token:", session?.user?.token);

        const res = await getseatingPlanAction();

        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const ApiData = decryptDataforResponse(res.ApiData, splitValue[1]);
        const parsedData = JSON.parse(ApiData); // Parse the ApiData
        console.log("Response seatingPlan" + splitValue[1]);
        setDatafetched(parsedData);
        setOriginalData(parsedData);

        if (res.status === "success" && parsedData?.length > 0) {
          setState({ loading: false, success: true, error: null });
        } else {
          setState({
            loading: false,
            success: false,
            error: "Exam not scheduled currently. Please check back again.",
          });
        }
      } catch (error) {
        setState({
          loading: false,
          success: false,
          error: "An error occurred while fetching the data. Please try again.",
        });
      }
    };

    fetchData();
  }, [session]);

  console.log("e", datafetched);
  const ExamCount = (option: string) => {
    return datafetched.filter(
      (item) => item.Filters.toLocaleUpperCase() === option.toLocaleUpperCase()
    ).length;
  };

  const handleExaminationFeedback = async () => {
    try {
      if (!session?.user.token) {
      } else {
        if (!session?.user?.token) {
          throw new Error("Token is undefined");
        }
        const formfields = {
          Vid: 0, // 11919543 //12013766
        };
        let splitValue1 = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);

        //EncrytData
        const { Data } = encryptData(credentialsJson, splitValue1[1]);
        const res = await SeatingPlanFeedbackAction(Data);

        console.log("Response seatingPlanFeedback", res);

        if (!res || !res.ApiData) {
          console.warn("No data received from SeatingPlanFeedbackAction");
          setSeatingPlan([]);
          return;
        }
        console.log("res.ApiData:", session?.user?.token);
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const ApiData = decryptDataforResponse(res.ApiData, splitValue[1]);
        const parsedData = JSON.parse(ApiData); // Parse the ApiData
        console.log("Response: " + parsedData);
        setSeatingPlan(parsedData || []);
      }
    } catch (error) {
      console.error("Error handling examination feedback:", error);
      setSeatingPlan([]);
    }
  };

  useEffect(() => {
    if (session?.user.token) {
      handleExaminationFeedback();
    }
  }, [session]);

  console.log("seatingPlan: ", seatingPlan);

  useEffect(() => {
    const SeatingPlanQR = async () => {
      try {
        if (session === undefined || session === null) return;
        console.log("Fetching SeatingPlanQRAction...");
        const res = await SeatingPlanQRAction();
        console.log("Response SeatingPlanQRAction", res);
        if (!res || !res.ApiData) return;
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const ApiData = decryptDataforResponse(res.ApiData, splitValue[1]);

        const parsedData = JSON.parse(ApiData);
        const ress = parsedData?.Item1[0].Data;
        setQRData(ress);
        console.log("Response SeatingPlanQRAction: " + ress);
      } catch (error) {
        console.error("Error fetching SeatingPlanQRAction:", error);
      }
    };
    SeatingPlanQR();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    debugger;
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    if (term === "") {
      // Restore original data when search is cleared
      setDatafetched(originalData);
    } else {
      // Filter data based on CourseCode or CourseName
      const filteredData = originalData.filter(
        (item) =>
          item.CourseCode.toLowerCase().includes(term) ||
          item.CourseName.toLowerCase().includes(term)
      );
      setDatafetched(filteredData);
    }
  };
  const studentData = {
    registrationNumber: profilee.profileData[0]?.registerationNumber.toString(),
    name: profilee.profileData[0]?.name,
    fatherName: profilee.profileData[0]?.fatherName,
    program: profilee.profileData[0]?.programName,
  };
  // const originalData1 = [
  //   {
  //     CourseCode: "CS101",
  //     ExamDate: "2024-07-10",
  //     ExamTime: "10:00 AM - 1:00 PM",
  //     RoomNo: "A101",
  //     ExamTypeDesc: "Regular Examination",
  //   },
  //   {
  //     CourseCode: "CS101",
  //     ExamDate: "2024-07-10",
  //     ExamTime: "10:00 AM - 1:00 PM",
  //     RoomNo: "A101",
  //     ExamTypeDesc: "Regular Examination",
  //   },
  //   {
  //     CourseCode: "CS101",
  //     ExamDate: "2024-07-10",
  //     ExamTime: "10:00 AM - 1:00 PM",
  //     RoomNo: "A101",
  //     ExamTypeDesc: "Regular Examination",
  //   },
  //   {
  //     CourseCode: "CS101",
  //     ExamDate: "2024-07-10",
  //     ExamTime: "10:00 AM - 1:00 PM",
  //     RoomNo: "A101",
  //     ExamTypeDesc: "Regular Examination",
  //   },
  //   {
  //     CourseCode: "CS101",
  //     ExamDate: "2024-07-10",
  //     ExamTime: "10:00 AM - 1:00 PM",
  //     RoomNo: "A101",
  //     ExamTypeDesc: "Regular Examination",
  //   },
  //   {
  //     CourseCode: "CS101",
  //     ExamDate: "2024-07-10",
  //     ExamTime: "10:00 AM - 1:00 PM",
  //     RoomNo: "A101",
  //     ExamTypeDesc: "Regular Examination",
  //   },
  //   {
  //     CourseCode: "CS101",
  //     ExamDate: "2024-07-10",
  //     ExamTime: "10:00 AM - 1:00 PM",
  //     RoomNo: "A101",
  //     ExamTypeDesc: "Regular Examination",
  //   },
  //   {
  //     CourseCode: "CS101",
  //     ExamDate: "2024-07-10",
  //     ExamTime: "10:00 AM - 1:00 PM",
  //     RoomNo: "A101",
  //     ExamTypeDesc: "Regular Examination",
  //   },
  //   {
  //     CourseCode: "CS101",
  //     ExamDate: "2024-07-10",
  //     ExamTime: "10:00 AM - 1:00 PM",
  //     RoomNo: "A101",
  //     ExamTypeDesc: "Regular Examination",
  //   },

  // ];

  const generatePDF = async () => {
    const doc = new jsPDF();

    // --- Header ---
    doc.addImage("/images/logos/lpu_logo.png", "png", 15, 10, 50, 30);
    doc.setFont("Times New Roman", "bold");
    doc.setFontSize(16);
    doc.text("Examination Hall Ticket", 80, 20);

    doc.setFontSize(10);
    doc.text("Admit Card", 98, 25);

    // --- Student Details ---
    doc.setFont("Times New Roman", "normal");
    doc.setFontSize(10);
    doc.text("Registration Number:", 20, 50);
    doc.text(String(profilee.profileData[0]?.registerationNumber), 65, 50);

    doc.text("Student Name:", 20, 57);
    doc.text(profilee.profileData[0]?.name, 65, 57);

    doc.text("Father Name:", 20, 64);
    doc.text(profilee.profileData[0]?.fatherName, 65, 64);

    doc.text("Program:", 20, 71);
    const wrappedProgram = doc.splitTextToSize(
      profilee.profileData[0]?.programName,
      100
    );
    doc.text(wrappedProgram, 65, 71);

    // --- Profile Photo & Top QR ---
    // doc.addImage(`data:image/png;base64,${QRData}`, "PNG", 165, 10, 30, 30);
    if (profilee.profileData[0]?.snap) {
      doc.addImage(
        `data:image/jpg;base64,${profilee.profileData[0]?.snap}`,
        "jpg",
        165,
        42,
        30,
        30
      );
    } else if (profilee.profileData[0]?.snap === null) {
      // Fallback: Draw a placeholder box if image is not available
      doc.setDrawColor(200);
      doc.setLineWidth(0.5);
      doc.rect(165, 42, 30, 30);
      doc.setFontSize(8);
      // doc.text("Photo", 172, 60);
    }

    doc.setDrawColor(0);
    doc.setLineWidth(0.2);
    doc.rect(165, 42, 30, 30);

    // --- Exam Table ---
    autoTable(doc, {
      startY: 78,
      margin: { left: 20 },
      styles: {
        fillColor: "white",
        textColor: "black",
        lineWidth: 0.1,
        lineColor: [0, 0, 0],
        halign: "center",
      },
      headStyles: {
        fillColor: "white",
        textColor: "black",
        lineWidth: 0.1,
        lineColor: [0, 0, 0],
        halign: "center",
        fontStyle: "bold",
      },
      bodyStyles: {
        fillColor: "white",
        lineWidth: 0.1,
        lineColor: [0, 0, 0],
        halign: "center",
      },
      head: [
        [
          "Sr. No.",
          "Course Code",
          "Exam Date",
          "Exam Timing",
          "Room No.",
          "Exam Description",
        ],
      ],
      body: originalData.map((exam, index) => [
        index + 1,
        exam.CourseCode,
        exam.ExamDate,
        exam.ExamTime,
        exam.RoomNo.includes("Link") ? "MyClass" : exam.RoomNo,
        exam.ExamTypeDesc,
      ]),
    });

    // --- Instructions ---
    let finalY = (doc as any).lastAutoTable.finalY;
    const instructions = [
      "1. It is mandatory for all students to report 30 minutes before the commencement of exam. Failure to do will result in disqualification from appearing for the examination.",
      "2. Students shall not be permitted to enter the exam centre without Admit Card, University ID card.",
      "3. Attendance of the students will be marked prior to the commencement of exam. Therefore, all the students must be seated 15 minutes before the exam begins.",
      "4. Mobile phones or any other electronic devices are strictly prohibited in the examination centre. Possession of mobile phone or any other smart gadget may lead to disqualification.",
      "5. The exam centre will not be responsible for safekeeping any baggage, mobile phones or personal belongings. Students are advised to avoid bringing such items in the examination centre.",
      "6. Students are not allowed to write anything on the question appear except the registration number. Writing on any unauthorized surface (e.g., skin, clothes, desk) is strictly prohibited. Violation will result in disciplinary action and may lead to Unfair Means Case (UMC).",
      "7. It is the responsibility of students to verify and ensure that the course code on the question paper matches with the course code of the exam which they are appearing for.",
      "8. All students are instructed to strictly follow the guidelines/ instructions available at the below mentioned path: ",
      "Important Links --> Policies, rules, instructions, guidelines & formats ---> Examination Instruction and Guidelines.",
    ];

    doc.setFont("segoe UI", "bold");
    doc.setFontSize(11);
    doc.text("Important Instructions:", 20, finalY + 10);

    let instructionY = finalY + 16.5;
    doc.setFont("Arial", "normal");
    doc.setFontSize(10);

    const pageHeight = 310;
    instructions.forEach((instruction) => {
      const wrapped = doc.splitTextToSize(instruction, 180);
      const neededHeight = wrapped.length * 5.5;

      if (instructionY + neededHeight > pageHeight - 50) {
        // leave space for QR + signature
        doc.addPage();
        instructionY = 20;
      }

      doc.text(wrapped, 20, instructionY);
      instructionY += neededHeight;
    });

    let signatureY = instructionY + 8;
    const qrWidth = 30;
    const qrHeight = 30;
    const signWidth = 40;
    const signHeight = 20;

    if (signatureY + Math.max(qrHeight, signHeight) > pageHeight - 20) {
      doc.addPage();
      signatureY = 10;
    }

    // QR left
    if (QRData != null) {
      doc.addImage(
        `data:image/png;base64,${QRData}`,
        "PNG",
        20,
        signatureY,
        qrWidth,
        qrHeight
      );
    }
    // Signature right
    const signData =
      datafetched && datafetched.length > 0
        ? datafetched[0].AdmitCardSign
        : null;

    doc.addImage(
      `data:image/jpeg;base64,${signData}`,
      "JPEG",
      147,
      signatureY,
      signWidth,
      signHeight
    );

    // Controller text below QR + signature
    doc.text("Controller of Examination", 150, signatureY + 30);

    // --- Save PDF ---
    doc.save(studentData.registrationNumber + "_AdmitCard.pdf");
  };

  const BCrumb = [
    {
      to: "/dashboard",
      title: "Home",
    },
    {
      title: "Examination Date Sheet",
    },
  ];

  // Handle status filter change
  const handleClick = (status: string) => { };

  const handleDownloadSamplePaper = async (
    SampleQuestionPaperFileName: ReactNode
  ) => {
    const filenames = SampleQuestionPaperFileName as string;
    try {
      const formfields = {
        FolderName: "Examination/Regularsamplepaper/",
        FileName: SampleQuestionPaperFileName,

        //  PEL200_24251_59670.pdf
      };
      console.log("SampleQuestionPaperFileName", SampleQuestionPaperFileName);

      let splitValue = String(session?.user?.token).split("NEXT2121ANG");

      const credentialsJson = JSON.stringify(formfields);
      const { Data } = encryptData(credentialsJson, splitValue[1]);

      console.log("Encrypted Data:", Data);

      const res = await downloadFTPFiles(Data);
      console.log("Download FTP Files Response:", res);

      if (!res.ApiData) {
        console.error("No file data received");
        return;
      }

      const byteCharacters = atob(res.ApiData);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);

      const blob = new Blob([byteArray], { type: "application/pdf" });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download =
        filenames.endsWith(".docx") || filenames.endsWith(".pdf")
          ? filenames
          : `${filenames}.docx` || `${filenames}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      // if (result.status === "success") {
      //   setSubmitSuccess("PDF downloaded successfully");
      //   setsnaksucess(true);
      // } else {
      //   setsnakerror(true);
      //   setSubmitError(result.message || "Failed to download PDF");

      // }
    } catch (error) {
      console.error("Error downloading sample paper:", error);
    }
  };

  const handleExamFeedBack = async () => {
    try {
      setShowFeedBack(true);

      const getRes = await GetExamFeedbackQuestion();
      let splitValue = String(session?.user?.token).split("NEXT2121ANG");

      const getApiData = decryptDataforResponse(getRes.ApiData, splitValue[1]);

      const getParsedData = JSON.parse(getApiData);
      console.log("GetExamFeedbackQuestion Response:", getParsedData);

      setGetSeatingPlanQuestion(getParsedData);
    } catch (error) {
      setShowFeedBack(true);
      console.error("Error handling examination feedback:", error);
    }
  };

  const handleInsertExamFeedback = async () => {
    try {
      const totalQuestions = getSeatingPlanQuestion.length;
      const answeredCount = Object.keys(answers).length;

      if (answeredCount !== totalQuestions) {
        setSnack({
          open: true,
          message: "Please answer all questions before submitting.",
          severity: "error",
        });
        return;
      }
      setShowFeedBack(false);

      const XMLResponse: any = {};
      Object.entries(answers).forEach(([qid, response]) => {
        XMLResponse[qid] = response;
      });

      const Feedback = Object.entries(answers).map(([qid, response]) => ({
        Qid: Number(qid),
        Response: response,
      }));

      const formatExamDate = (dateString: string) => {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      };

      const formfields = {
        Regd: 0,
        Course: selectedPlan?.CourseCode,
        ExamDate: formatExamDate(selectedPlan?.ExamDate || ""),
        ExamTime: selectedPlan?.ExamTiming,
        Feedback: Feedback,
      };

      console.log("Final Payload:", formfields);
      let splitValue = String(session?.user?.token).split("NEXT2121ANG");
      console.log("Answers Object:", splitValue);

      const credentialsJson = JSON.stringify(formfields);
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      console.log("InsertExamFeedbackActions Encrypted Data:", Data);
      const res = await InsertExamFeedbackActions(Data);
      console.log("Insert Exam Feedback Response Encrypted:", res);

      const getApiData = decryptDataforResponse(res.ApiData, splitValue[1]);

      const getParsedData = JSON.parse(getApiData);
      console.log("Decrypted Insert Exam Feedback Data:", getParsedData);

      console.log("Decrypted Insert Response:", res);
      setShowFeedBack(false);
      setAnswers({});
      setSelectedPlan(null);
      setGetSeatingPlanQuestion([]);
      if (getParsedData[0]?.Response === 1) {
        setSnack({
          open: true,
          message: "Feedback submitted successfully!",
          severity: "success",
        });
      } else {
        setSnack({
          open: true,
          message: "Something went wrong! Try again.",
          severity: "error",
        });
      }

      console.log("Insert Exam Feedback Response:", res);
    } catch (err) {
      setSnack({
        open: true,
        message: "Something went wrong! Try again.",
        severity: "error",
      });
      console.error("Error inserting exam feedback:", err);
    }
  };

  console.log("seatingPlan feedback", seatingPlan);
  console.log("getSeatingPlanQuestion", getSeatingPlanQuestion);

  return (
    <>
      {bred && <Breadcrumb title="Examination Date Sheet" items={BCrumb} />}
      <BlankCard>
        <CardContent>
          <Box mb={2}>
            <Grid container spacing={3}>
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  md: 3,
                  // lg: 2.4,
                }}
              >
                <Box
                  bgcolor="primary.light"
                  p={3}
                  onClick={() => handleClick("All")}
                  sx={{ cursor: "pointer" }}
                >
                  <Stack direction="row" gap={2} alignItems="center">
                    <Box
                      width={38}
                      height={38}
                      bgcolor="primary.main"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Typography
                        color="primary.contrastText"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <IconListCheck width={22} />
                      </Typography>
                    </Box>
                    <Box>
                      <Typography>Total Exam</Typography>
                      <Typography fontWeight={500}>
                        {datafetched.length}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  // lg: 2.5,
                  md: 3,
                }}
              >
                <Box
                  bgcolor="success.light"
                  p={3}
                  onClick={() => handleClick("Shipped")}
                  sx={{ cursor: "pointer" }}
                >
                  <Stack direction="row" gap={2} alignItems="center">
                    <Box
                      width={38}
                      height={38}
                      bgcolor="success.main"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Typography
                        color="primary.contrastText"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <IconHistoryToggle width={22} />
                      </Typography>
                    </Box>
                    <Box>
                      <Typography>Today's Exam</Typography>
                      <Typography fontWeight={500}>
                        {ExamCount("Today")}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 6,

                  // lg: 2.3,
                  md: 3,
                }}
              >
                <Box
                  bgcolor="warning.light"
                  p={3}
                  onClick={() => handleClick("Delivered")}
                  sx={{ cursor: "pointer" }}
                >
                  <Stack direction="row" gap={2} alignItems="center">
                    <Box
                      width={38}
                      height={38}
                      bgcolor="warning.main"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Typography
                        color="info.contrastText"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <IconClockCode width={22} />
                      </Typography>
                    </Box>
                    <Box>
                      <Typography>Upcoming Exam</Typography>
                      <Typography fontWeight={500}>
                        {ExamCount("Upcoming")}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  // lg: 2.4,
                  md: 3,
                }}
              >
                <Box
                  bgcolor={(theme) => theme.palette.error.light} // ✅ dynamic from theme
                  p={3}
                  onClick={() => handleClick("Pending")}
                  sx={{ cursor: "pointer" }}
                >
                  <Stack direction="row" gap={2} alignItems="center">
                    <Box
                      width={38}
                      height={38}
                      bgcolor={(theme) => theme.palette.error.main}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      borderRadius="50%"
                    >
                      <IconAlertTriangleFilled
                        width={22}
                        color={(theme as any).palette.error.contrastText} // ✅ theme-aware contrast
                      />
                    </Box>

                    <Box>
                      <Typography>Not Allowed</Typography>
                      <Typography fontWeight={500}>
                        {ExamCount("Defaulter")}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Grid>
            </Grid>
          </Box>
          <Stack
            mb={2}
            justifyContent="space-between"
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 1, sm: 2, md: 4 }}
          >
            <TextField
              id="search"
              type="text"
              size="small"
              variant="outlined"
              placeholder="Search"
              value={searchTerm}
              onChange={handleSearch}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconSearch size={"16"} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Box display="flex" gap={2}>
              {seatingPlan.length > 0 && (
                <Box display="flex" gap={1}>
                  <Box>
                    <Button
                      size="large"
                      aria-label="notifications"
                      className="btn-rounded-circle-40"
                      color="inherit"
                      onClick={handleClick2}
                    >
                      <Box
                        sx={{ position: "relative", display: "inline-flex" }}
                      >
                        <FeedbackIcon
                          width="26"
                          height="26"
                          style={{
                            position: "relative",
                            zIndex: 2,
                            color: "transparent",
                            stroke: "black",
                            strokeWidth: "1.5px",
                            fill: "white",
                          }}
                          sx={{
                            "& path": {
                              fill: "white",
                              stroke: "black",
                              strokeWidth: "1.5px",
                            },
                          }}
                        />

                        {seatingPlan.length > 0 && (
                          <>
                            {/* Green pulse behind chip */}

                            <Box
                              sx={{
                                position: "absolute",
                                top: "-13px",
                                right: "-14px",
                                width: "28px",
                                height: "26px",
                                borderRadius: "50%",
                                border: "1.5px solid #4bd08b",
                                // border: {2px solid : theme.palette.background.paper},
                                //   datafetched[0]?.Filters === "Upcoming"
                                //   ? (theme) => theme.palette.warning.light // yellow
                                //     : datafetched[0]?.Filters === "Today"
                                //     ? (theme) => theme.palette.success.light // green
                                //     : datafetched[0]?.Filters === "Defaulter"
                                //     ? (theme) => theme.palette.error.light // red
                                //     : (theme) => theme.palette.primary.light, // default blue
                                // }
                                animation: "pulse 0.8s ease-in infinite",
                                zIndex: 2,
                              }}
                            />

                            {/* Chip Count */}
                            <Chip
                              label={seatingPlan.length}
                              color="success"
                              size="small"
                              sx={{
                                position: "absolute",
                                borderRadius: "50%",
                                top: "-10px",
                                right: "-10px",
                                height: "22px",
                                minWidth: "20px",
                                fontSize: "11px",
                                fontWeight: "bold",
                                zIndex: 3,
                                // backgroundColor:
                                //   datafetched[0]?.Filters === "Upcoming"
                                //     ? (theme) => theme.palette.warning.light // yellow
                                //     : datafetched[0]?.Filters === "Today"
                                //     ? (theme) => theme.palette.success.light // green
                                //     : datafetched[0]?.Filters === "Defaulter"
                                //     ? (theme) => theme.palette.error.light // red
                                //     : (theme) => theme.palette.primary.light, // default blue
                              }}
                            />
                          </>
                        )}

                        <style>
                          {`
                         @keyframes pulse {
                          0% { transform: scale(1); opacity: 1; }
                          100% { transform: scale(1.6); opacity: 0; }
                            }
                        `}
                        </style>
                      </Box>
                    </Button>

                    <Menu
                      id="msgs-menu"
                      anchorEl={anchorEl2}
                      keepMounted
                      open={Boolean(anchorEl2)}
                      onClose={handleClose2}
                      anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                      transformOrigin={{ horizontal: "right", vertical: "top" }}
                      sx={{
                        "& .MuiMenu-paper": {
                          width: "360px",
                        },
                      }}
                    >
                      <Stack
                        direction="row"
                        py={2}
                        px={4}
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Typography variant="h6">
                          Examination Feedback
                        </Typography>

                        <Chip
                          label={seatingPlan.length}
                          color="primary"
                          size="small"
                        />
                      </Stack>
                      <Divider />
                      <Scrollbar sx={{ height: "385px" }}>
                        {seatingPlan
                          .slice(0, 5)
                          .map((notification: any, index: number) => (
                            <Box key={index}>
                              <MenuItem
                                sx={{ py: 2, px: 3 }}
                                onClick={() => {
                                  setShowFeedBack(true);

                                  setSelectedPlan(notification);
                                  handleExamFeedBack();
                                }}
                              >
                                <Stack direction="row" spacing={2}>
                                  <Avatar
                                    src={notification.CourseCode}
                                    alt={notification.CourseCode}
                                    sx={{ width: 48, height: 48 }}
                                  />

                                  <Box>
                                    <Typography
                                      variant="subtitle2"
                                      color="textPrimary"
                                      fontWeight={700}
                                      noWrap
                                      sx={{ width: "240px" }}
                                    >
                                      {notification.CourseName}
                                    </Typography>

                                    {/* DATE + TIME INLINE IN SAME ROW */}
                                    <Stack
                                      direction="row"
                                      spacing={1}
                                      alignItems="center"
                                      mt={0.5}
                                      sx={{ flexWrap: "nowrap" }}
                                    >
                                      {/* DATE */}
                                      <Stack
                                        direction="row"
                                        spacing={0.5}
                                        alignItems="center"
                                      >
                                        <Box
                                          sx={{
                                            width: 18,
                                            height: 18,
                                            borderRadius: 1.2,
                                            background: (theme) =>
                                              alpha(
                                                theme.palette.info.main,
                                                0.1
                                              ),
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            color: "info.main",
                                          }}
                                        >
                                          <IconCalendar size={15} />
                                        </Box>

                                        <Typography
                                          variant="subtitle2"
                                          fontWeight={600}
                                          sx={{ height: "20px" }}
                                        >
                                          {new Date(
                                            notification.ExamDate
                                          ).toLocaleDateString("en-GB", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                          })}
                                        </Typography>
                                      </Stack>

                                      {/* TIME */}
                                      <Stack
                                        direction="row"
                                        spacing={0.5}
                                        alignItems="center"
                                      >
                                        <Box
                                          sx={{
                                            width: 18,
                                            height: 18,
                                            borderRadius: 1.2,
                                            background: (theme) =>
                                              alpha(
                                                theme.palette.success.main,
                                                0.1
                                              ),
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            color: "success.main",
                                          }}
                                        >
                                          <IconClock size={15} />
                                        </Box>

                                        <Typography
                                          variant="subtitle2"
                                          fontWeight={600}
                                        >
                                          {notification.ExamTiming}
                                        </Typography>
                                      </Stack>
                                    </Stack>
                                  </Box>
                                </Stack>
                              </MenuItem>
                            </Box>
                          ))}
                      </Scrollbar>

                      {seatingPlan.length > 5 && (
                        <Box p={3} pb={1}>
                          <Button
                            variant="outlined"
                            color="primary"
                            fullWidth
                            onClick={() => {
                              // Show all notifications logic here
                              handleClose2();
                              // You can open a dialog or navigate to a full notifications page
                            }}
                          >
                            See all {seatingPlan.length} Notifications
                          </Button>
                        </Box>
                      )}
                    </Menu>
                  </Box>
                </Box>
              )}

              <Box display="flex" gap={1}>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<IconDownload width={18} />}
                  onClick={generatePDF}
                  disabled={originalData.length == 0 ? true : false}
                >
                  Admit Card
                </Button>
              </Box>
            </Box>
          </Stack>
          <Alert severity="error" sx={{ mt: 2, mb: 2 }}>
            Note :: In case an Unfair Means Case (UMC) is registered against
            you, it will lead to permanent cancellation of your scholarship.
          </Alert>

          {datafetched && Object.keys(datafetched).length > 0 ? (
            <Scrollbar sx={{ height: "100vh", pr: { xs: 0, sm: 1 } }}>
              <Grid container spacing={{ xs: 1.5, sm: 2 }}>
                {/* {console.log("datafetched", datafetched)} */}
                {datafetched.map((item, index) => (
                  <Grid size={{ xs: 12 }} key={index}>
                    <Paper
                      elevation={12}
                      variant="outlined"
                      sx={{
                        // border: "none", // ⬅ STOP MUI from adding dark border
                        overflow: "hidden",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <Box
                        p={{ xs: 1.5, sm: 2, md: 2.5 }}
                        sx={{
                          borderLeftWidth: { xs: 4, sm: 6 },
                          borderLeftStyle: "solid",
                          borderWidth: "0 0 0 7px",

                          borderStyle: "solid",
                          borderLeftColor:
                            item.Filters === "Upcoming"
                              ? "warning.main"
                              : item.Filters === "Today"
                                ? "success.main"
                                : item.Filters === "Defaulter"
                                  ? "#E57575"
                                  : "primary.main",
                        }}
                      >
                        <Stack
                          direction={{ xs: "column", sm: "row" }}
                          justifyContent="space-between"
                          alignItems={{ xs: "flex-start", sm: "center" }}
                          spacing={{ xs: 0.75, sm: 1 }}
                          mb={{ xs: 1.5, sm: 2 }}
                        >
                          {/* LEFT SIDE — Course + Download Inline */}
                          <Stack
                            direction="row"
                            alignItems="center"
                            flexWrap="wrap"
                            spacing={1}
                            sx={{ flex: 1 }}
                          >
                            <Typography
                              variant="h6"
                              sx={{
                                textDecoration:
                                  item.Filters === "Defaulter"
                                    ? "line-through"
                                    : "none",
                                fontWeight: 600,
                                fontSize: {
                                  xs: "14px",
                                  sm: "16px",
                                  md: "18px",
                                },
                                wordBreak: "break-word",
                                lineHeight: 1.3,
                              }}
                            >
                              {item.CourseCode} - {item.CourseName}
                            </Typography>
                          </Stack>

                          {/* RIGHT SIDE — FILTER CHIP */}
                          <Chip
                            size="small"
                            label={item.Filters}
                            sx={{
                              backgroundColor: item.Filters
                                ? item.Filters === "Upcoming"
                                  ? (theme) => theme.palette.warning.light
                                  : item.Filters === "Today"
                                    ? (theme) => theme.palette.success.light
                                    : item.Filters === "Defaulter"
                                      ? (theme) => theme.palette.error.light
                                      : (theme) => theme.palette.primary.light
                                : (theme) => theme.palette.primary.light,

                              fontWeight: 600,
                              fontSize: {
                                xs: "10px",
                                sm: "11px",
                                md: "12px",
                              },
                              height: { xs: "22px", sm: "24px" },
                              alignSelf: { xs: "flex-start", sm: "center" },
                            }}
                          />
                        </Stack>
                        <Grid
                          gap={2}
                          sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                          }}
                        >
                          <Stack
                            direction={{ xs: "row", sm: "row" }}
                            spacing={{ xs: 1, sm: 1.5 }}
                            flexWrap="wrap"
                            alignItems="center"
                            mb={{ xs: 0, sm: 1.5 }}
                            sx={{
                              "& > *": {
                                display: "flex",
                                alignItems: "center",
                              },
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.75,
                              }}
                            >
                              <Tooltip title="Exam Date">
                                <Box component="span" sx={{ display: "flex" }}>
                                  <IconCalendar width={16} height={16} />
                                </Box>
                              </Tooltip>
                              <Typography
                                fontWeight={600}
                                sx={{
                                  fontSize: {
                                    xs: "13px",
                                    sm: "14px",
                                    md: "15px",
                                  },
                                  display: "inline",
                                }}
                              >
                                {item.ExamDate}
                              </Typography>
                            </Box>
                          </Stack>
                          <Stack
                            direction={{ xs: "row", sm: "row" }}
                            spacing={{ xs: 1, sm: 1.5 }}
                            flexWrap="wrap"
                            alignItems="center"
                            mb={{ xs: 1.25, sm: 1.5 }}
                            sx={{
                              "& > *": {
                                display: "flex",
                                alignItems: "center",
                              },
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.75,
                              }}
                            >
                              <Tooltip title="Exam Time & Reporting Time">
                                <Box component="span" sx={{ display: "flex" }}>
                                  <IconClock width={16} height={16} />
                                </Box>
                              </Tooltip>
                              <Typography
                                fontWeight={600}
                                sx={{
                                  fontSize: {
                                    xs: "13px",
                                    sm: "14px",
                                    md: "15px",
                                  },
                                  display: "inline",
                                }}
                              >
                                {item.ExamTime}{" "}
                                <Box
                                  component="span"
                                  sx={{
                                    color: "text.secondary",
                                    fontWeight: 400,
                                  }}
                                >
                                  [{item.ReportingTime}]
                                </Box>
                              </Typography>
                            </Box>
                          </Stack>
                        </Grid>
                        {/* ==== ROOM + EXAM TYPE ==== */}{" "}
                        <Grid
                          gap={2}
                          sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                          }}
                        >
                          <Stack
                            direction={{ xs: "row", sm: "row" }}
                            spacing={{ xs: 1, sm: 1.5 }}
                            mb={{ xs: 0, sm: 0 }} // ⬅ remove margin-bottom on large screens
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.75,
                              }}
                            >
                              <Tooltip title="Room Number">
                                <Box component="span" sx={{ display: "flex" }}>
                                  <IconHome width={16} height={16} />
                                </Box>
                              </Tooltip>
                              <Typography
                                component="div"
                                sx={{
                                  fontSize: {
                                    xs: "13px",
                                    sm: "14px",
                                    md: "15px",
                                  },
                                  wordBreak: "break-word",
                                }}
                              >
                                {item.RoomNo.includes("Link") ? (
                                  <Link
                                    href="https://myclass.lpu.in/"
                                    target="_blank"
                                    style={{ textDecoration: "none" }}
                                  >
                                    <Box
                                      component="span"
                                      sx={{
                                        "&:hover": {
                                          textDecoration: "underline",
                                        },
                                      }}
                                    >
                                      Online Exam Link
                                    </Box>
                                  </Link>
                                ) : item.RoomNo.trim() !== "" ? (
                                  item.RoomNo
                                ) : (
                                  <Box
                                    component="span"
                                    sx={{
                                      color: "text.secondary",
                                      fontStyle: "italic",
                                    }}
                                  >
                                    Awaited
                                  </Box>
                                )}
                              </Typography>
                            </Box>
                          </Stack>

                          <Stack
                            direction="row"
                            spacing={{ xs: 1, sm: 1.5 }}
                            mb={{ xs: 1.25, sm: 0 }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 0.75,
                                flexWrap: { xs: "nowrap", sm: "wrap" }, // ⬅ INLINE on mobile
                                width: "100%",
                              }}
                            >
                              <Tooltip title="Exam Type & Category">
                                <Box component="span" sx={{ display: "flex" }}>
                                  <IconInfoHexagon width={16} height={16} />
                                </Box>
                              </Tooltip>

                              <Typography
                                component="div"
                                sx={{
                                  fontSize: {
                                    xs: "13px",
                                    sm: "14px",
                                    md: "15px",
                                  },
                                  display: "flex",
                                  alignItems: "center",
                                  flexWrap: { xs: "wrap", sm: "wrap" }, // ⬅ prevent line break on mobile
                                  gap: 0.75,
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: { xs: "nowrap", sm: "normal" }, // ⬅ keep everything inline in mobile
                                }}
                              >
                                {item.ExamTypeDesc} - {item.PaperType}
                                {item.ExamCategory && (
                                  <Chip
                                    size="small"
                                    label={item.ExamCategory}
                                    sx={(theme) => ({
                                      backgroundColor:
                                        theme.palette.mode === "dark"
                                          ? theme.palette.primary.dark
                                          : theme.palette.primary.light,
                                      color:
                                        theme.palette.mode === "dark"
                                          ? theme.palette.primary.contrastText
                                          : theme.palette.text.primary,
                                      fontSize: { xs: "10px", sm: "11px" },
                                      height: { xs: "20px", sm: "22px" },
                                    })}
                                  />
                                )}
                              </Typography>
                            </Box>
                          </Stack>
                        </Grid>
                        {/* ==== Instructions ==== */}{" "}
                        <Stack
                          direction={{ xs: "row", sm: "row" }}
                          spacing={{ xs: 1.5, sm: 1 }}
                          alignItems={{ xs: "flex-start", sm: "flex-start" }}
                          mt={{ xs: 1.25, sm: 1.5 }}
                          width="100%"
                        >
                          {/* Info Icon */}
                          <Tooltip title="Instructions">
                            <Box sx={{ pt: 0.4 }}>
                              <IconInfoHexagon width={16} height={16} />
                            </Box>
                          </Tooltip>

                          {/* Main Content Container */}
                          <Box
                            sx={{
                              flex: 1,
                              minWidth: 0,
                              display: "flex",
                              flexDirection: { xs: "column", md: "row" },
                              justifyContent: "space-between",
                              alignItems: {
                                xs: "flex-start",
                                md: "flex-start",
                              },
                              gap: 1.5,
                              width: "100%",
                            }}
                          >
                            {/* ================= INSTRUCTIONS ================= */}
                            <Typography
                              component="div"
                              sx={{
                                fontSize: {
                                  xs: "12px",
                                  sm: "13px",
                                  md: "14px",
                                },
                                whiteSpace: "pre-line",
                                wordBreak: "break-word",
                                lineHeight: 1.5,
                                color: "text.secondary",
                                flex: 1,
                                pr: { xs: 0, md: 1 },
                                width: "100%",
                              }}
                            >
                              {item.Instructions?.trim()
                                ? DOMPurify.sanitize(
                                  item.Instructions.replace(
                                    /<br\s*\/?>/gi,
                                    "\n"
                                  ).replace(/<[^>]+>/g, "")
                                )
                                : "Instruction - Awaited"}
                            </Typography>

                            {/* ============= DOWNLOAD BUTTON CARD ============= */}
                            {item.SampleQuestionPaperFileName && (
                              <Box
                                sx={{
                                  width: { xs: "100%", sm: "auto" },
                                  display: "flex",
                                  alignSelf: "flex-start",
                                  bgcolor: "primary.light",
                                  p: 1,
                                  borderRadius: 1,
                                  boxShadow: (theme) =>
                                    theme.palette.mode === "dark"
                                      ? "0 0 6px rgba(255,255,255,0.1)"
                                      : "0 2px 6px rgba(0,0,0,0.08)",
                                  cursor: "pointer",
                                  transition: "all 0.3s ease",
                                  "&:hover": {
                                    transform: "translateY(-2px)",
                                    backgroundColor: "primary.main",
                                    color: "primary.contrastText",
                                  },
                                }}
                                onClick={() =>
                                  handleDownloadSamplePaper(
                                    item.SampleQuestionPaperFileName
                                  )
                                }
                              >
                                <Stack
                                  direction="row"
                                  gap={1.5}
                                  alignItems="center"
                                >
                                  {/* File Icon */}
                                  <Avatar
                                    variant="rounded"
                                    sx={{
                                      width: { xs: 40, sm: 48 },
                                      height: { xs: 40, sm: 48 },
                                      bgcolor: "primary.main",
                                      borderRadius: "12px",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <IconFileText
                                      width={24}
                                      height={24}
                                      color={theme.palette.primary.contrastText}
                                    />
                                  </Avatar>

                                  {/* File Info */}
                                  <Box>
                                    <Typography
                                      variant="subtitle2"
                                      fontWeight={700}
                                      sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.5,
                                        fontSize: { xs: "12.5px", sm: "14px" },
                                      }}
                                    >
                                      Sample Question Paper
                                    </Typography>

                                    <Typography
                                      variant="body2"
                                      sx={{
                                        opacity: 0.8,
                                        fontSize: { xs: "11.5px", sm: "13px" },
                                        pr: 1,
                                      }}
                                    >
                                      Click to download the sample question
                                      paper
                                    </Typography>
                                  </Box>
                                </Stack>
                              </Box>
                            )}
                          </Box>
                        </Stack>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Scrollbar>
          ) : null}

          {(state.loading || state.error) && (
            <Grid size={{ xs: 12 }}>
              <Paper
                elevation={9}
                variant="outlined"
                sx={{ m: { xs: 1, sm: 2 } }}
              >
                <Box
                  p={{ xs: 2, sm: 3 }}
                  sx={{
                    // borderLeft: { xs: 4, sm: 5 },
                    // borderColor: "primary.main",
                    // borderLeftColor: "white",
                    borderLeftWidth: { xs: 4, sm: 6 },
                    borderLeftStyle: "solid",
                    borderWidth: "0 0 0 7px",

                    borderStyle: "solid",
                    borderLeftColor: "warning.main",
                  }}
                >
                  <Typography
                    variant="h6"
                    align="center"
                    fontWeight="bold"
                    fontSize={{ xs: "16px", sm: "20px", md: "25px" }}
                    color="textSecondary"
                    sx={{ lineHeight: { xs: 1.4, sm: 1.5 } }}
                  >
                    {state.loading
                      ? "Just a moment! Retrieving your exam schedule..."
                      : state.error}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          )}

          <Dialog
            open={showFeedBack}
            onClose={() => setShowFeedBack(false)}
            maxWidth="md"
            fullWidth
            sx={{
              "& .MuiBackdrop-root": {
                backgroundColor: "rgba(0, 0, 0, 0.2)",
              },
              "& .MuiDialog-paper": {
                backgroundColor: (theme) => theme.palette.background.paper,
                maxHeight: "85vh",
                borderRadius: 1,
                boxShadow: 24,
              },
            }}
          >
            <DialogTitle
              sx={{
                pb: 2,
                background: (theme) =>
                  `linear-gradient(135deg, ${alpha(
                    theme.palette.primary.main,
                    0.05
                  )} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
                borderBottom: "1px solid",
                borderColor: "divider",
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
              >
                <Box>
                  <Typography variant="h5" fontWeight={700} color="primary">
                    Examination Feedback
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                  >
                    Your feedback helps us improve the examination process
                  </Typography>
                </Box>
                <IconButton
                  aria-label="close"
                  onClick={() => setShowFeedBack(false)}
                  sx={{
                    color: "text.secondary",
                    "&:hover": {
                      color: "error.main",
                      backgroundColor: (theme) =>
                        alpha(theme.palette.error.main, 0.1),
                    },
                  }}
                >
                  <IconX />
                </IconButton>
              </Stack>
            </DialogTitle>

            <DialogContent sx={{ pt: 3 }}>
              <Stack spacing={3}>
                {getSeatingPlanQuestion.map((item: any, key: number) => (
                  <Paper
                    key={key}
                    elevation={0}
                    sx={{
                      p: 3,
                      border: "1px solid",
                      borderColor: "divider",
                      borderRadius: 1,
                      transition: "all 0.2s ease",
                      "&:hover": {
                        borderColor: "primary.main",
                        backgroundColor: (theme) =>
                          alpha(theme.palette.primary.main, 0.02),
                      },
                    }}
                  >
                    <Stack direction="row" spacing={2} mb={2}>
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: 1,
                          background: (theme) =>
                            `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "white",
                          fontWeight: 700,
                          fontSize: "0.875rem",
                          flexShrink: 0,
                        }}
                      >
                        {key + 1}
                      </Box>
                      <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        color="text.primary"
                        sx={{ lineHeight: 1.6 }}
                      >
                        {item.Question}
                      </Typography>
                    </Stack>

                    <RadioGroup
                      row
                      name={`question-${item.ID}`}
                      sx={{
                        mt: 2,
                        pl: 5,
                        gap: 1,
                        flexWrap: "wrap",
                      }}
                    >
                      {Object.entries(item)
                        .filter(
                          ([key, val]) =>
                            key.toLowerCase().startsWith("option") && val
                        )
                        .map(([key, val]) => (
                          <FormControlLabel
                            key={key}
                            value={key}
                            control={<Radio />}
                            label={val as string}
                            onChange={() => {
                              setAnswers((prev) => ({
                                ...prev,
                                [item.ID]: val,
                              }));
                            }}
                          />
                        ))}
                    </RadioGroup>
                  </Paper>
                ))}
              </Stack>
            </DialogContent>

            <DialogActions
              sx={{
                p: 3,
                gap: 1.5,
                borderTop: "1px solid",
                borderColor: "divider",
                background: (theme) =>
                  alpha(theme.palette.background.default, 0.5),
              }}
            >
              <Button
                onClick={() => setShowFeedBack(false)}
                variant="outlined"
                sx={{
                  minWidth: 120,
                  borderRadius: 1,
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={() => handleInsertExamFeedback()}
                sx={{
                  minWidth: 120,
                  borderRadius: 1,
                  textTransform: "none",
                  fontWeight: 600,
                  background: (theme) =>
                    `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                  boxShadow: (theme) =>
                    `0 4px 12px ${alpha(theme.palette.primary.main, 0.4)}`,
                  "&:hover": {
                    boxShadow: (theme) =>
                      `0 6px 16px ${alpha(theme.palette.primary.main, 0.5)}`,
                  },
                }}
              >
                Submit Feedback
              </Button>
            </DialogActions>
          </Dialog>
          <Snackbar
            open={snack.open}
            autoHideDuration={3000}
            onClose={() => setSnack({ ...snack, open: false })}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert
              onClose={() => setSnack({ ...snack, open: false })}
              severity={snack.severity as any}
              variant="filled"
              sx={{
                width: "100%",
                minWidth: 400,
                boxShadow: (theme) =>
                  `0 8px 24px ${alpha(
                    snack.severity === "success"
                      ? theme.palette.success.main
                      : theme.palette.error.main,
                    0.3
                  )}`,
                borderRadius: 2,
                fontWeight: 600,
                "& .MuiAlert-icon": {
                  fontSize: "1.5rem",
                },
              }}
            >
              {snack.message}
            </Alert>
          </Snackbar>
        </CardContent>
      </BlankCard>
    </>
  );
};

export default SeatingPlanView;
