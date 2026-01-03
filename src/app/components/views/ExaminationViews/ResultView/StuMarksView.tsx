"use client";
import PageContainer from "@/app/components/container/PageContainer";
import {
  IconCalendar,
  IconChevronDown,
  IconInfoCircle,
  IconMapPin,
  IconMedal,
  IconReportAnalytics,
} from "@tabler/icons-react";
import React, { useEffect, useState } from "react";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Avatar,
  Box,
  Chip,
  CircularProgress,
  Dialog,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import ResultTabs from "./ResultTabs";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import BlankCard from "@/app/components/shared/BlankCard";
import ChildCard from "@/app/components/shared/ChildCard";
import { useTheme } from "@mui/material/styles";
import StuOMRScrutiny from "./popUp/StuOMRScrutiny";
import Link from "next/link";
import StuSubjectiveScrutiny from "./popUp/StuSubjectiveScrutiny";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { getStudentMarksDetailAction } from "@/app/actions/examination/student result/getstumarksdetailAction";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import {
  StudentMarksDetails,
  StudentTermId,
} from "@/app/api/interfaces/Examination/stumarksdetails";
import { getStudentTermIdAction } from "@/app/actions/examination/student result/getstudenttermidAction";
import { StudentDefaulterStatus } from "@/app/api/interfaces/Examination/stutgpasummary";
import { getStudentDefaulterStatusAction } from "@/app/actions/examination/student result/getstudentdefaulterstatusAction";
import StudentDefaulter from "./StudentDefaulter";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";

const StuMarksView = () => {
  const { data: session } = useSession();
  const [courseCode, setCourseCode] = useState<string>();
  const [examAttendance, setExamAttendance] = useState<string>();
  const [roomNo, setRoomNo] = useState<string>();
  const [examType, setExamType] = useState<string>();
  const [examTypeDesc, setExamTypeDesc] = useState<string>();

  const [open, setOpen] = useState(false);
  const [courses, setcourses] = useState<StudentMarksDetails[]>([]);
  const [termId, setTermId] = useState<StudentTermId[]>([]);
  const [selectTermId, setSelectTermId] = useState<string>();
  const [state, setState] = useState<{
    loading: boolean;
    success: boolean;
    error: boolean | null;
  }>({
    loading: false,
    success: false,
    error: null,
  });
  const [examTiming, setExamTiming] = useState<string>();
  const [examDate, setExamDate] = useState<string>();
  // const [praticalMarksData, setPracticalMarksData] = useState<boolean>(false);

  // const [expandedPanel, setExpandedPanel] = useState<string | false>(
  //   courses.length > 0 ? courses[0].CourseCode : false
  // );
  const [expandedPanels, setExpandedPanels] = useState<string[]>([]);

  // Filter valid semesters
  const filteredSem = termId
    .map((semester) => Number(semester.Sem)) // get only Sem as numbers
    .filter((semNum) => !isNaN(semNum) && semNum > 0);

  console.log("Filtered Semesters:", filteredSem);

  // Find the highest semester
  const currentSem = Math.max(...filteredSem);

  console.log("Current Semester:", currentSem);

  const [checkR, setRegular] = useState(true);
  const [selectedTerms, setSelectedTerms] = useState<any>([null]); // stores group of terms
  const [selectSemId, setSelectSemId] = useState<string>("");
  const [studentDefaulter, setStudentDefaulter] = useState<
    StudentDefaulterStatus[] | null
  >(null);

  // controlled accodion
  const [expanded, setExpanded] = useState<string[]>(
    courses.map((_, i) => `panel${i}`)
  );
  //PopUp
  const handleOpen = (Component: React.ElementType) => {
    setDialogComponent(() => Component);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const [DialogComponent, setDialogComponent] =
    useState<React.ElementType | null>(null);

  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      cgpa: string;
      gender: string;
    }[];
  };

  useEffect(() => {
    const fetchStudentDefaulterStatus = async () => {
      try {
        setState({ loading: true, success: false, error: null });
        const res = await getStudentDefaulterStatusAction();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decData);
        if (parsedData && Array.isArray(parsedData) && parsedData.length > 0) {
          setStudentDefaulter(parsedData);
        } else {
          fetchStudentTermId();
        }
      } catch (error) {
        setState({ loading: false, success: false, error: true });
      } finally {
        setState({ loading: false, success: false, error: null });
      }
    };

    fetchStudentDefaulterStatus();
  }, []);

  const fetchStudentTermId = async () => {
    try {
      setState({ loading: true, success: false, error: null });
      const res = await getStudentTermIdAction();
      let splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decryptData = decryptDataforResponse(res.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decryptData);
      console.log("Term Id Data:", parsedData);
      setTermId(parsedData);
      // if (parsedData.length > 0) {
      //   setSelectTermId(parsedData[parsedData.length - 1].TermId);
      //   fetchData(parsedData[parsedData.length - 1].TermId);
      // }
    } catch (error) {
      setState({ loading: false, success: false, error: true });
    } finally {
      setState({ loading: false, success: false, error: null });
    }
  };

  useEffect(() => {
    if (termId && termId.length > 0) {
      const numericTerms = termId
        .filter(
          (semester) => !isNaN(Number(semester.Sem)) && Number(semester.Sem) > 0
        )
        .sort((a, b) => Number(a.Sem) - Number(b.Sem));

      if (numericTerms.length > 0) {
        const lastTerm = numericTerms[numericTerms.length - 1];

        setSelectTermId(lastTerm.TermId);
        setSelectSemId(String(lastTerm.Sem));
        fetchData(lastTerm.TermId);
      }
    }
  }, [termId]);

  //  const handleTypeSelect = (type) => {
  //   setSelectedType(type);

  //   const relatedTerms = termId
  //     .filter((t) =>
  //       type === "RPL"
  //         ? t.Sem === "RPL"
  //         : t.Sem === "Reappear/Improvement"
  //     )
  //     .map((t) => t.TermId);

  //   setSelectTermId(relatedTerms);
  //   fetchData(relatedTerms);
  // };

  const fetchData = async (TermId: string) => {
    console.log("fetch termid check", TermId);
    try {
      const formfields = {
        Vid: 0,
        TermId: TermId || null,
        courseCode: courseCode || null,
      };
      console.log("Formfields:", formfields);
      if (!session?.user?.token) {
        throw new Error("Token is undefined");
      }
      let splitValue = session.user.token.split("NEXT2121ANG");
      const credentialsJson = JSON.stringify(formfields);
      //EncrytData
      const { Data } = encryptData(credentialsJson, splitValue[1]);
      const res = await getStudentMarksDetailAction(Data);
      console.log("Response: ", res);
      console.log("Data: ", Data);
      const parseData = JSON.parse(
        decryptDataforResponse(res.ApiData, splitValue[1])
      );
      console.log("Data in fetchData: ", parseData);
      setcourses(parseData);
      setExpanded(parseData.map((_: any, i: number) => `panel${i}`));
      setExpandedPanels(parseData.map((c: any) => c.CourseCode));
      console.log(parseData);
    } catch (error) {
      setState({ loading: false, success: false, error: true });
    }
  };

  const handleChange =
    (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded((prev) =>
        isExpanded ? [...prev, panel] : prev.filter((p) => p !== panel)
      );
    };

  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const [activeCategory, setActiveCategory] = useState<string>("REGULAR");
  const [renderedTerms, setRenderedTerms] = useState<StudentTermId[]>([]);
  useEffect(() => {
    if (termId.length === 0) return;

    // ⭐ Identify REGULAR (numeric) semesters
    const regularTerms = termId
      .filter((t) => !isNaN(Number(t.Sem)) && Number(t.Sem) > 0)
      .sort((a, b) => Number(a.Sem) - Number(b.Sem));

    if (regularTerms.length > 0) {
      setRenderedTerms(regularTerms); // Show regular terms in scroll wrapper

      const lastTerm = regularTerms[regularTerms.length - 1]; // Highest sem
      setSelectTermId(lastTerm.TermId); // Highlight chip
      fetchData(lastTerm.TermId); // Fetch marks immediately
      setRegular(true);
    }
  }, [termId]);

  setTimeout(() => {
    const scrollBox = document.getElementById("scroll-terms");
    if (scrollBox) scrollBox.scrollLeft = scrollBox.scrollWidth;
  }, 150);

  return (
    <>
      {state.loading ? (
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
        <PageContainer title="Result Summary" description="Result Summary">
          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              {/* <ResultTabs isVisible={studentDefaulter ? false : true} /> */}
            </Grid>
          </Grid>
          {studentDefaulter ? (
            <StudentDefaulter
              Defaulter={studentDefaulter}

              // OfficeAddress={studentDefaulter[0].OfficeAddress}
              // gender={profilee.profileData[0]?.gender}
            />
          ) : (
            <Grid container spacing={3}>
              {/* ⭐ CATEGORY CHIPS WRAPPER */}

              {courses.length > 0 && (
                <>
                  <Grid size={{ xs: 12 }}>
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: { xs: "wrap", sm: "nowrap" },
                        overflowX: { xs: "visible", sm: "auto" },
                        gap: 1.2,
                        p: 1.2,
                        bgcolor: "background.paper",
                        borderRadius: "12px",
                        boxShadow: 1,
                        whiteSpace: { xs: "normal", sm: "nowrap" },
                        scrollBehavior: "smooth",
                        "&::-webkit-scrollbar": { display: "none" },
                      }}
                    >
                      {/* ⭐ REGULAR CHIP */}
                      <Chip
                        label="Regular"
                        icon={<IconMedal size={18} />}
                        onClick={() => {
                          setActiveCategory("REGULAR");
                          setRegular(true);

                          const regularTerms = termId
                            .filter(
                              (t) => !isNaN(Number(t.Sem)) && Number(t.Sem) > 0
                            )
                            .sort((a, b) => Number(a.Sem) - Number(b.Sem));

                          setRenderedTerms(regularTerms);

                          // ✅ Pick the LAST term (Latest/Highest semester)
                          const last = regularTerms[regularTerms.length - 1];
                          setSelectTermId(last.TermId);
                          setSelectSemId(String(last.Sem));
                          fetchData(last.TermId);
                        }}
                        sx={(theme) => ({
                          fontSize: { xs: "0.75rem", sm: "0.9rem" },
                          fontWeight: 600,
                          px: { xs: 1, sm: 2 },
                          flexShrink: 0,
                          bgcolor:
                            activeCategory === "REGULAR"
                              ? theme.palette.primary.light
                              : theme.palette.secondary.light,
                          color:
                            activeCategory === "REGULAR"
                              ? theme.palette.primary.main
                              : theme.palette.secondary.main,
                        })}
                      />

                      {/* ⭐ DYNAMIC RPL / IMPROVEMENT / OTHERS */}
                      {[...new Set(termId.map((t) => t.Sem))]
                        .filter(
                          (sem) =>
                            typeof sem === "string" && /[A-Za-z]/.test(sem)
                        )
                        .map((sem, i) => (
                          <Chip
                            key={i}
                            label={sem}
                            icon={<IconMedal size={18} />}
                            onClick={() => {
                              setActiveCategory(sem as string);
                              setRegular(false);

                              const categoryTerms = termId.filter(
                                (t) => t.Sem === sem
                              );

                              setRenderedTerms(categoryTerms);

                              // ✅ Pick the LAST term (Latest)
                              const last =
                                categoryTerms[categoryTerms.length - 1];

                              setSelectTermId(last.TermId);
                              setSelectSemId(String(last.Sem));
                              fetchData(last.TermId);
                            }}
                            sx={(theme) => ({
                              fontSize: { xs: "0.75rem", sm: "0.9rem" },
                              fontWeight: 600,
                              px: { xs: 1, sm: 2 },
                              flexShrink: 0,
                              bgcolor:
                                activeCategory === sem
                                  ? theme.palette.primary.light
                                  : theme.palette.secondary.light,
                              color:
                                activeCategory === sem
                                  ? theme.palette.primary.main
                                  : theme.palette.secondary.main,
                            })}
                          />
                        ))}
                    </Box>
                  </Grid>

                  <Grid size={{ xs: 12 }} sx={{ mt: 0 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        position: "relative",
                        width: "100%",
                        boxShadow: 1,
                      }}
                    >
                      {/* ⭐ LEFT ARROW — NO WHITE BG */}
                      <Box
                        sx={{
                          position: "absolute",
                          left: -2,
                          zIndex: 10,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          p: 0.2,
                          color: "text.secondary", // auto theme friendly
                          opacity: 0.8,
                          "&:hover": { opacity: 1, transform: "scale(1.05)" },
                          transition: "0.2s",
                        }}
                        onClick={() =>
                          document
                            .getElementById("scroll-terms")
                            ?.scrollBy({ left: -150, behavior: "smooth" })
                        }
                      >
                        <IconChevronDown
                          style={{ transform: "rotate(90deg)" }}
                        />
                      </Box>

                      {/* ⭐ TERM CHIPS — SCROLLABLE */}
                      <Box
                        id="scroll-terms"
                        sx={{
                          display: "flex",
                          overflowX: "auto",
                          gap: 1.2,
                          px: 5,
                          py: { xs: 1, sm: 1.5 },
                          whiteSpace: "nowrap",
                          scrollBehavior: "smooth",
                          "&::-webkit-scrollbar": { display: "none" },
                        }}
                      >
                        {renderedTerms.map((t, i) => (
                          <Chip
                            key={i}
                            label={
                              isNaN(Number(t.Sem)) ? t.TermId : `Term ${t.Sem}`
                            }
                            icon={<IconMedal size={17} />}
                            onClick={() => {
                              setSelectTermId(t.TermId);
                              setSelectSemId(String(t.Sem));
                              fetchData(t.TermId);
                            }}
                            sx={(theme) => ({
                              fontSize: { xs: "0.75rem", sm: "0.9rem" },
                              fontWeight: 600,
                              px: { xs: 1, sm: 2 },
                              minWidth: { xs: 90, sm: 120 },
                              flexShrink: 0,
                              bgcolor:
                                selectTermId === t.TermId
                                  ? theme.palette.primary.light
                                  : theme.palette.grey[100],
                              color:
                                selectTermId === t.TermId
                                  ? theme.palette.primary.main
                                  : theme.palette.secondary.main,
                              boxShadow:
                                selectTermId === t.TermId
                                  ? 3
                                  : "0px 1px 3px rgba(0,0,0,0.12)",
                            })}
                          />
                        ))}
                      </Box>

                      {/* ⭐ RIGHT ARROW — NO WHITE BG */}
                      <Box
                        sx={{
                          position: "absolute",
                          right: -2,
                          zIndex: 10,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          p: 0.2,
                          color: "text.secondary",
                          opacity: 0.8,
                          "&:hover": { opacity: 1, transform: "scale(1.05)" },
                          transition: "0.2s",
                        }}
                        onClick={() =>
                          document
                            .getElementById("scroll-terms")
                            ?.scrollBy({ left: 150, behavior: "smooth" })
                        }
                      >
                        <IconChevronDown
                          style={{ transform: "rotate(-90deg)" }}
                        />
                      </Box>
                    </Box>
                  </Grid>
                </>
              )}
              {checkR ? (
                <Grid size={{ xs: 12 }}>
                  <ChildCard
                    title={`Marks Distribution of Term:  ${
                      selectSemId ? selectSemId : ""
                    }`}
                  >
                    {Array.isArray(courses) && courses.length > 0 ? (
                      courses.map((exam, index) => (
                        // <BlankCard key={index}>
                          <Box key = {index} mb={1}>
                          <Accordion
                            expanded={expanded.includes(`panel${index}`)}
                            onChange={handleChange(`panel${index}`)}
                            key={index}
                            sx={{
                              mb: 2, // Adds margin-bottom spacing between accordions
                            }}
                          >
                            <AccordionSummary
                              expandIcon={<IconChevronDown />}
                              aria-controls="panel1bh-content"
                              id="panel1bh-header"
                              sx={{
                                flexDirection: "row-reverse",
                                display: "flex",
                                alignItems: "center",
                                width: "100%",
                              }}
                            >
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                }}
                              >
                                <Avatar
                                  sx={(theme) => ({
                                    bgcolor:
                                      theme.palette.mode === "dark"
                                        ? theme.palette.background.paper // light background in dark mode
                                        : "#ffffffff",
                                    color:
                                      theme.palette.mode === "dark"
                                        ? theme.palette.primary.light
                                        : theme.palette.primary.main,
                                    width: 36,
                                    height: 36,
                                    fontSize: "1rem",
                                    boxShadow: theme.shadows[2], // optional for better depth
                                  })}
                                >
                                  📚
                                </Avatar>
                                {/* <Avatar
                                  sx={{
                                    bgcolor: "white",
                                    color: "white",
                                    width: 36,
                                    height: 36,
                                    fontSize: "1rem",
                                  }}
                                >
                                  📚
                                </Avatar> */}

                                <Typography variant="h6" fontWeight="bold">
                                  {exam.CourseCode + ":" + exam.CourseName}
                                </Typography>
                              </Box>
                            </AccordionSummary>
                            <AccordionDetails>
                              <Grid container spacing={2}>
                                {Array.isArray(exam.Assessment) &&
                                exam.Assessment.length > 0 ? (
                                  exam.Assessment.map((item, i) => (
                                    <Grid
                                      key={i}
                                      // gap={2}
                                      size={{ sm: 6, md: 3, xs: 12, lg: 3 }}
                                    >
                                      <Stack
                                        direction="row"
                                        alignItems="flex-start"
                                        spacing={1}
                                      >
                                        <Avatar
                                          variant="rounded"
                                          // sx={{

                                          //   color: "#1976D2",
                                          //   width: 40,
                                          //   height: 40,
                                          //   marginTop: "4px",
                                          // }}

                                          sx={(theme) => ({
                                            bgcolor:
                                              theme.palette.mode === "dark"
                                                ? theme.palette.background.paper // light background in dark mode
                                                : "#E3F2FD",
                                            color:
                                              theme.palette.mode === "dark"
                                                ? theme.palette.primary.main
                                                : "#1976D2",
                                            width: 40,
                                            height: 40,
                                            marginTop: "4px",
                                          })}
                                        >
                                          {/* #E3F2FD */}
                                          <IconReportAnalytics width={25} />
                                        </Avatar>
                                        <Box>
                                          <Typography
                                            variant="subtitle1"
                                            fontWeight="bold"
                                          >
                                            {item.ExamTypeDesc ===
                                            "Attendance Marks"
                                              ? "Attendance"
                                              : item.ExamTypeDesc}
                                          </Typography>
                                          <Typography
                                            variant="body2"
                                            color="textSecondary"
                                          >
                                            Marks Obtained:{" "}
                                            <strong>
                                              {item.ExamType === "141"
                                                ? item.MarksObt
                                                : item.MarksObt === "Absent"
                                                ? "AB"
                                                : item.MarksObt}
                                            </strong>
                                            {item.ExamType === "141"
                                              ? ""
                                              : " / "}
                                            {item.ExamType === "141"
                                              ? ""
                                              : item.MaxMarks}
                                          </Typography>
                                          <Typography
                                            variant="body2"
                                            color="textSecondary"
                                          >
                                            Weighted Marks:{" "}
                                            <strong>
                                              {item.ExamType === "141"
                                                ? item.WMarksObt
                                                : item.WMarksObt === "Absent"
                                                ? "AB"
                                                : item.WMarksObt}
                                            </strong>
                                            {item.ExamType === "141"
                                              ? ""
                                              : " / "}
                                            {item.ExamType === "141"
                                              ? ""
                                              : item.wMaxMarks}
                                          </Typography>

                                          {item.ExamTypeDesc ===
                                            "Objective Type End Term" && (
                                            <Stack
                                              direction="row"
                                              alignItems="center"
                                              spacing={0.5}
                                              mt={0.2}
                                            >
                                              <Chip
                                                label={
                                                  item.ExamAttendance ===
                                                  "Absent"
                                                    ? "Absent"
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? "Awaited"
                                                    : item.ExamAttendance
                                                }
                                                size="small"
                                                icon={
                                                  item.ExamAttendance ===
                                                  "Absent" ? (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#d32f2f", // error color
                                                      }}
                                                    />
                                                  ) : item.MarksObt ===
                                                    "Awaited" ? (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#ed6c02", // warning color
                                                      }}
                                                    />
                                                  ) : (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#2e7d32",
                                                      }}
                                                    />
                                                  )
                                                }
                                                // sx= {{
                                                //   backgroundColor:
                                                //     item.ExamAttendance === "Absent"
                                                //       ? "#ffebee"
                                                //       : item.MarksObt === "Awaited"
                                                //       ? "#fff3e0"
                                                //       : "#e8f5e9",
                                                //   color:
                                                //     item.ExamAttendance === "Absent"
                                                //       ? "#d32f2f"
                                                //       : item.MarksObt === "Awaited"
                                                //       ? "#ed6c02"
                                                //       : "#388e3c",
                                                //   fontWeight: 600,
                                                //   height: "24px",
                                                //   padding: "2px 6px",
                                                //   fontSize: "12px",
                                                //   borderRadius: "10px",
                                                //   "& .MuiChip-icon": {
                                                //     marginLeft: "-2px",
                                                //   },
                                                // }}
                                                sx={(theme) => ({
                                                  backgroundColor:
                                                    item.ExamAttendance ===
                                                    "Absent"
                                                      ? theme.palette.error
                                                          .light
                                                      : item.MarksObt ===
                                                        "Awaited"
                                                      ? theme.palette.warning
                                                          .light
                                                      : theme.palette.success
                                                          .light,
                                                  color:
                                                    item.ExamAttendance ===
                                                    "Absent"
                                                      ? theme.palette.error.main
                                                      : item.MarksObt ===
                                                        "Awaited"
                                                      ? theme.palette.warning
                                                          .main
                                                      : theme.palette.success
                                                          .main,
                                                  fontWeight: 600,
                                                  height: "24px",

                                                  padding: "2px 6px",
                                                  fontSize: "12px",
                                                  borderRadius: "10px",
                                                  "& .MuiChip-icon": {
                                                    marginLeft: "-2px",
                                                  },
                                                })}
                                              />
                                              <Typography variant="caption">
                                                |
                                              </Typography>
                                              <Box
                                                sx={{
                                                  display: "flex",
                                                  alignItems: "center",
                                                  gap: 0.5,
                                                }}
                                              >
                                                <Typography
                                                  variant="body2"
                                                  color="textSecondary"
                                                >
                                                  <Link
                                                    href={"#"}
                                                    style={{
                                                      color: primary,
                                                      textDecoration:
                                                        "underline",
                                                    }}
                                                    onClick={() => {
                                                      setCourseCode(
                                                        exam.CourseCode +
                                                          ":" +
                                                          exam.CourseName
                                                      );
                                                      setExamAttendance(
                                                        item.ExamAttendance
                                                      );
                                                      setExamTypeDesc(
                                                        item.ExamTypeDesc
                                                      );
                                                      setExamTiming(
                                                        item.ExamTiming
                                                      );
                                                      setExamDate(
                                                        item.ExamDate
                                                      );

                                                      setRoomNo(item.RoomNo);
                                                      setExamType(
                                                        item.ExamType
                                                      );
                                                      handleOpen(
                                                        StuOMRScrutiny
                                                      );
                                                    }}
                                                  >
                                                    View Marks Details...
                                                  </Link>
                                                </Typography>
                                              </Box>
                                            </Stack>
                                          )}

                                          {/* {item.ExamTypeDesc === "Others" ||
                                      item.ExamType === "141" ? (
                                        <Stack
                                          direction="row"
                                          alignItems="center"
                                          spacing={0.5}
                                          mt={0.2}
                                        >
                                          <Chip
                                            label={
                                              item.ExamAttendance === "Absent"
                                                ? "Absent"
                                                : item.MarksObt === "Awaited"
                                                ? "Awaited"
                                                : item.ExamAttendance
                                            }
                                            size="small"
                                            icon={
                                              item.ExamAttendance ===
                                              "Absent" ? (
                                                <CheckCircleIcon
                                                  style={{
                                                    fontSize: 16,
                                                    color: "#d32f2f", // error color
                                                  }}
                                                />
                                              ) : item.MarksObt ===
                                                "Awaited" ? (
                                                <CheckCircleIcon
                                                  style={{
                                                    fontSize: 16,
                                                    color: "#ed6c02", // warning color
                                                  }}
                                                />
                                              ) : (
                                                <CheckCircleIcon
                                                  style={{
                                                    fontSize: 16,
                                                    color: "#2e7d32",
                                                  }}
                                                />
                                              )
                                            }
                                            sx={(theme) => ({
                                              backgroundColor:
                                                item.ExamAttendance === "Absent"
                                                  ? theme.palette.error.light
                                                  : item.MarksObt === "Awaited"
                                                  ? theme.palette.warning.light
                                                  : theme.palette.success.light,
                                              color:
                                                item.ExamAttendance === "Absent"
                                                  ? theme.palette.error.main
                                                  : item.MarksObt === "Awaited"
                                                  ? theme.palette.warning.main
                                                  : theme.palette.success.main,
                                              fontWeight: 600,
                                              height: "24px",

                                              padding: "2px 6px",
                                              fontSize: "12px",
                                              borderRadius: "10px",
                                              "& .MuiChip-icon": {
                                                marginLeft: "-2px",
                                              },
                                            })}
                                          />
                                          <Typography variant="caption">
                                            |
                                          </Typography>
                                          <Box
                                            sx={{
                                              display: "flex",
                                              alignItems: "center",
                                              gap: 0.5,
                                            }}
                                          >
                                            <Typography
                                              variant="body2"
                                              color="textSecondary"
                                            >
                                              <Link
                                                href={"#"}
                                                style={{
                                                  color: primary,
                                                  textDecoration: "underline",
                                                }}
                                                onClick={() => {
                                                  setCourseCode(
                                                    exam.CourseCode +
                                                      ":" +
                                                      exam.CourseName
                                                  );
                                                  setExamAttendance(
                                                    item.ExamAttendance
                                                  );
                                                  setExamTypeDesc(
                                                    item.ExamTypeDesc
                                                  );
                                                  setExamTiming(
                                                    item.ExamTiming
                                                  );
                                                  setExamDate(item.ExamDate);

                                                  setRoomNo(item.RoomNo);
                                                  setExamType(item.ExamType);
                                                  handleOpen(StuOMRScrutiny);
                                                }}
                                              >
                                                View Marks Details...
                                              </Link>
                                            </Typography>
                                          </Box>
                                        </Stack>
                                      ) : null} */}
                                          {item.ExamTypeDesc ===
                                            "Objective Type Mid Term" && (
                                            <Stack
                                              direction="row"
                                              alignItems="center"
                                              spacing={0.5}
                                              mt={0.2}
                                            >
                                              <Chip
                                                label={
                                                  item.ExamAttendance ===
                                                  "Absent"
                                                    ? "Absent"
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? "Awaited"
                                                    : item.ExamAttendance
                                                }
                                                size="small"
                                                icon={
                                                  item.ExamAttendance ===
                                                  "Absent" ? (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#d32f2f", // error color
                                                      }}
                                                    />
                                                  ) : item.MarksObt ===
                                                    "Awaited" ? (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#ed6c02", // warning color
                                                      }}
                                                    />
                                                  ) : (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#2e7d32",
                                                      }}
                                                    />
                                                  )
                                                }
                                                sx={(theme) => ({
                                                  backgroundColor:
                                                    item.ExamAttendance ===
                                                    "Absent"
                                                      ? theme.palette.error
                                                          .light
                                                      : item.MarksObt ===
                                                        "Awaited"
                                                      ? theme.palette.warning
                                                          .light
                                                      : theme.palette.success
                                                          .light,
                                                  color:
                                                    item.ExamAttendance ===
                                                    "Absent"
                                                      ? theme.palette.error.main
                                                      : item.MarksObt ===
                                                        "Awaited"
                                                      ? theme.palette.warning
                                                          .main
                                                      : theme.palette.success
                                                          .main,
                                                  fontWeight: 600,
                                                  height: "24px",
                                                  padding: "2px 6px",
                                                  fontSize: "12px",
                                                  borderRadius: "10px",
                                                  "& .MuiChip-icon": {
                                                    marginLeft: "-2px",
                                                  },
                                                })}
                                              />
                                              <Typography variant="caption">
                                                |
                                              </Typography>
                                              <Box
                                                sx={{
                                                  display: "flex",
                                                  alignItems: "center",
                                                  gap: 0.5,
                                                }}
                                              >
                                                <Typography
                                                  variant="body2"
                                                  color="textSecondary"
                                                >
                                                  <Link
                                                    href={"#"}
                                                    style={{
                                                      color: primary,
                                                      textDecoration:
                                                        "underline",
                                                    }}
                                                    onClick={() => {
                                                      setCourseCode(
                                                        exam.CourseCode +
                                                          ":" +
                                                          exam.CourseName
                                                      );
                                                      setExamAttendance(
                                                        item.ExamAttendance
                                                      );
                                                      setExamTypeDesc(
                                                        item.ExamTypeDesc
                                                      );
                                                      setExamDate(
                                                        item.ExamDate
                                                      );
                                                      setExamTiming(
                                                        item.ExamTiming
                                                      );
                                                      setRoomNo(item.RoomNo);
                                                      setExamType(
                                                        item.ExamType
                                                      );
                                                      handleOpen(
                                                        StuOMRScrutiny
                                                      );
                                                    }}
                                                  >
                                                    View Marks Details...
                                                  </Link>
                                                </Typography>
                                              </Box>
                                            </Stack>
                                          )}

                                          {item.ExamTypeDesc ===
                                            "Theory End Term" && (
                                            <Stack
                                              direction="row"
                                              alignItems="center"
                                              spacing={0.5}
                                              mt={0.2}
                                            >
                                              <Chip
                                                label={
                                                  item.MarksObt === "Absent"
                                                    ? "Absent"
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? "Awaited"
                                                    : item.ExamAttendance
                                                }
                                                size="small"
                                                icon={
                                                  item.MarksObt === "Absent" ? (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#d32f2f", // error color
                                                      }}
                                                    />
                                                  ) : item.MarksObt ===
                                                    "Awaited" ? (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#ed6c02", // warning color
                                                      }}
                                                    />
                                                  ) : (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#2e7d32",
                                                      }}
                                                    />
                                                  )
                                                }
                                                sx={() => ({
                                                  backgroundColor:
                                                    item.MarksObt === "Absent"
                                                      ? theme.palette.error
                                                          .light
                                                      : item.MarksObt ===
                                                        "Awaited"
                                                      ? theme.palette.warning
                                                          .light
                                                      : theme.palette.success
                                                          .light,
                                                  color:
                                                    item.MarksObt === "Absent"
                                                      ? theme.palette.error.main
                                                      : item.MarksObt ===
                                                        "Awaited"
                                                      ? theme.palette.warning
                                                          .main
                                                      : theme.palette.success
                                                          .main,
                                                  fontWeight: 600,
                                                  height: "24px",
                                                  padding: "2px 6px",
                                                  fontSize: "12px",
                                                  borderRadius: "10px",
                                                  "& .MuiChip-icon": {
                                                    marginLeft: "-2px",
                                                  },
                                                })}
                                              />
                                              <Typography variant="caption">
                                                |
                                              </Typography>
                                              <Box
                                                sx={{
                                                  display: "flex",
                                                  alignItems: "center",
                                                  gap: 0.5,
                                                }}
                                              >
                                                <Typography
                                                  variant="body2"
                                                  color="textSecondary"
                                                >
                                                  <Link
                                                    href={"#"}
                                                    style={{
                                                      color: primary,
                                                      textDecoration:
                                                        "underline",
                                                    }}
                                                    onClick={() => {
                                                      setCourseCode(
                                                        exam.CourseCode +
                                                          ":" +
                                                          exam.CourseName
                                                      );
                                                      setExamAttendance(
                                                        item.ExamAttendance
                                                      );
                                                      setExamDate(
                                                        item.ExamDate
                                                      );
                                                      setExamTiming(
                                                        item.ExamTiming
                                                      );

                                                      setRoomNo(item.RoomNo);
                                                      setExamType(
                                                        item.ExamType
                                                      );
                                                      setExamTypeDesc(
                                                        item.ExamTypeDesc
                                                      );
                                                      handleOpen(
                                                        StuSubjectiveScrutiny
                                                      ); //StuSubjectiveScrutiny //StuOMRScrutiny
                                                    }}
                                                  >
                                                    View Marks Details...
                                                  </Link>
                                                </Typography>
                                              </Box>
                                            </Stack>
                                          )}
                                          {item.ExamTypeDesc ===
                                            "Theory Mid Term" && (
                                            <Stack
                                              direction="row"
                                              alignItems="center"
                                              spacing={0.5}
                                              mt={0.2}
                                            >
                                              <Chip
                                                label={
                                                  item.ExamAttendance ===
                                                  "Absent"
                                                    ? "Absent"
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? "Awaited"
                                                    : item.ExamAttendance
                                                }
                                                size="small"
                                                icon={
                                                  item.ExamAttendance ===
                                                  "Absent" ? (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#d32f2f", // error color
                                                      }}
                                                    />
                                                  ) : item.MarksObt ===
                                                    "Awaited" ? (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#ed6c02", // warning color
                                                      }}
                                                    />
                                                  ) : (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#2e7d32",
                                                      }}
                                                    />
                                                  )
                                                }
                                                sx={(theme) => ({
                                                  backgroundColor:
                                                    item.ExamAttendance ===
                                                    "Absent"
                                                      ? theme.palette.error
                                                          .light
                                                      : item.MarksObt ===
                                                        "Awaited"
                                                      ? theme.palette.warning
                                                          .light
                                                      : theme.palette.success
                                                          .light,
                                                  color:
                                                    item.ExamAttendance ===
                                                    "Absent"
                                                      ? theme.palette.error.main
                                                      : item.MarksObt ===
                                                        "Awaited"
                                                      ? theme.palette.warning
                                                          .main
                                                      : theme.palette.success
                                                          .main,
                                                  fontWeight: 600,
                                                  height: "24px",
                                                  padding: "2px 6px",
                                                  fontSize: "12px",
                                                  borderRadius: "10px",
                                                  "& .MuiChip-icon": {
                                                    marginLeft: "-2px",
                                                  },
                                                })}
                                              />
                                              <Typography variant="caption">
                                                |
                                              </Typography>
                                              <Box
                                                sx={{
                                                  display: "flex",
                                                  alignItems: "center",
                                                  gap: 0.5,
                                                }}
                                              >
                                                <Typography
                                                  variant="body2"
                                                  color="textSecondary"
                                                >
                                                  <Link
                                                    href={"#"}
                                                    style={{
                                                      color: primary,
                                                      textDecoration:
                                                        "underline",
                                                    }}
                                                    onClick={() => {
                                                      setCourseCode(
                                                        exam.CourseCode +
                                                          ":" +
                                                          exam.CourseName
                                                      );
                                                      setExamAttendance(
                                                        item.ExamAttendance
                                                      );
                                                      setExamDate(
                                                        item.ExamDate
                                                      );
                                                      setExamTiming(
                                                        item.ExamTiming
                                                      );
                                                      setRoomNo(item.RoomNo);
                                                      setExamType(
                                                        item.ExamType
                                                      );
                                                      handleOpen(
                                                        StuSubjectiveScrutiny
                                                      );
                                                    }}
                                                  >
                                                    View Marks Details...
                                                  </Link>
                                                </Typography>
                                              </Box>
                                            </Stack>
                                          )}

                                          {item.ExamTypeDesc ===
                                            "Practical End Term" && (
                                            <Stack
                                              direction="row"
                                              alignItems="center"
                                              spacing={0.5}
                                              mt={0.2}
                                            >
                                              {/* ✅ Show Chip only if attendance exists */}
                                              {item.ExamAttendance !== "" && (
                                                <Chip
                                                  label={
                                                    item.ExamAttendance ===
                                                    "Absent"
                                                      ? "Absent"
                                                      : item.ExamAttendance ===
                                                        "Awaited"
                                                      ? "Awaited"
                                                      : item.ExamAttendance
                                                  }
                                                  size="small"
                                                  icon={
                                                    item.ExamAttendance ===
                                                    "Absent" ? (
                                                      <CheckCircleIcon
                                                        style={{
                                                          fontSize: 16,
                                                          color: "#d32f2f", // error color
                                                        }}
                                                      />
                                                    ) : item.ExamAttendance ===
                                                      "Awaited" ? (
                                                      <CheckCircleIcon
                                                        style={{
                                                          fontSize: 16,
                                                          color: "#ed6c02", // warning color
                                                        }}
                                                      />
                                                    ) : (
                                                      <CheckCircleIcon
                                                        style={{
                                                          fontSize: 16,
                                                          color: "#2e7d32", // success color
                                                        }}
                                                      />
                                                    )
                                                  }
                                                  sx={(theme) => {
                                                    const isAbsent =
                                                      item.ExamAttendance ===
                                                      "Absent";
                                                    const isAwaited =
                                                      item.ExamAttendance ===
                                                      "Awaited";
                                                    const isPresent =
                                                      item.ExamAttendance !==
                                                        "" &&
                                                      !isAbsent &&
                                                      !isAwaited;

                                                    return {
                                                      backgroundColor: isAbsent
                                                        ? theme.palette.error
                                                            .light
                                                        : isAwaited
                                                        ? theme.palette.warning
                                                            .light
                                                        : isPresent
                                                        ? theme.palette.success
                                                            .light
                                                        : "transparent",

                                                      color: isAbsent
                                                        ? theme.palette.error
                                                            .main
                                                        : isAwaited
                                                        ? theme.palette.warning
                                                            .main
                                                        : isPresent
                                                        ? theme.palette.success
                                                            .main
                                                        : theme.palette.text
                                                            .primary,

                                                      fontWeight: 600,
                                                      height: "24px",
                                                      padding: "2px 6px",
                                                      fontSize: "12px",
                                                      borderRadius: "10px",
                                                      "& .MuiChip-icon": {
                                                        marginLeft: "-2px",
                                                      },
                                                    };
                                                  }}
                                                />
                                              )}

                                              {/* Divider only if Chip is shown */}
                                              {item.ExamAttendance !== "" && (
                                                <Typography variant="caption">
                                                  |
                                                </Typography>
                                              )}

                                              {/* ✅ View more always visible */}
                                              <Box
                                                sx={{
                                                  display: "flex",
                                                  alignItems: "center",
                                                  gap: 0.5,
                                                }}
                                              >
                                                <Typography
                                                  variant="body2"
                                                  color="textSecondary"
                                                >
                                                  <Link
                                                    href="#"
                                                    style={{
                                                      color: primary,
                                                      textDecoration:
                                                        "underline",
                                                    }}
                                                    onClick={() => {
                                                      setCourseCode(
                                                        exam.CourseCode +
                                                          ":" +
                                                          exam.CourseName
                                                      );

                                                      setExamAttendance(
                                                        item.ExamAttendance
                                                      );
                                                      console.log(
                                                        "item.RoomNo",
                                                        item.ExamTypeDesc
                                                      );

                                                      setExamTypeDesc(
                                                        item.ExamTypeDesc
                                                      );
                                                      setExamDate(
                                                        item.ExamDate
                                                      );
                                                      setExamTiming(
                                                        item.ExamTiming
                                                      );
                                                      setRoomNo(item.RoomNo);
                                                      setExamType(
                                                        item.ExamType
                                                      );

                                                      handleOpen(
                                                        StuOMRScrutiny
                                                      );
                                                    }}
                                                  >
                                                    View Marks Details...
                                                  </Link>
                                                </Typography>
                                              </Box>
                                            </Stack>
                                          )}
                                        </Box>
                                      </Stack>
                                    </Grid>
                                  ))
                                ) : (
                                  <Typography textAlign="center" p={2}>
                                    No assessment data available
                                  </Typography>
                                )}
                              </Grid>
                            </AccordionDetails>
                          </Accordion>
                          </Box>
                        // </BlankCard>
                      ))
                    ) : (
                      <>
                        <Typography textAlign="center" p={2}>
                          No courses available
                        </Typography>
                      </>
                    )}
                  </ChildCard>
                </Grid>
              ) : (
                <Grid size={{ xs: 12 }}>
                  {Object.entries(
                    courses.reduce((acc, course) => {
                      if (!acc[course.TermId]) acc[course.TermId] = [];
                      acc[course.TermId].push(course);
                      return acc;
                    }, {} as Record<string, typeof courses>)
                  ).map(([termId, termCourses]) => (
                    <ChildCard
                      key={termId}
                      title={`Marks Distribution for: ${
                        selectTermId || termId
                      }`}
                    >
                      {termCourses.map((exam, index) => (
                        <BlankCard key={exam.CourseCode}>
                          <Accordion
                            // expanded={expandedPanels.includes(exam.CourseCode)}
                            // onChange={() => {
                            //   setExpandedPanels(
                            //     (prev) =>
                            //       prev.includes(exam.CourseCode)
                            //         ? prev.filter(
                            //             (id) => id !== exam.CourseCode
                            //           ) // close
                            //         : [...prev, exam.CourseCode] // open
                            //   );
                            // }}
                            expanded={expanded.includes(`panel${index}`)}
                            onChange={handleChange(`panel${index}`)}
                          >
                            <AccordionSummary
                              expandIcon={<IconChevronDown />}
                              aria-controls="panel-content"
                              id={`panel-${exam.CourseCode}`}
                              sx={{
                                flexDirection: "row-reverse",
                                display: "flex",
                                alignItems: "center",
                                width: "100%",
                              }}
                            >
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                }}
                              >
                                <Avatar
                                  sx={(theme) => ({
                                    bgcolor:
                                      theme.palette.mode === "dark"
                                        ? theme.palette.background.paper // light background in dark mode
                                        : "#ffffffff",
                                    color:
                                      theme.palette.mode === "dark"
                                        ? theme.palette.primary.light
                                        : theme.palette.primary.main,
                                    width: 36,
                                    height: 36,
                                    fontSize: "1rem",
                                    boxShadow: theme.shadows[2], // optional for better depth
                                  })}
                                >
                                  📚
                                </Avatar>
                                <Typography variant="h6" fontWeight="bold">
                                  {exam.CourseCode + ": " + exam.CourseName}
                                </Typography>
                              </Box>
                            </AccordionSummary>

                            <AccordionDetails>
                              <Grid container spacing={2}>
                                {exam.Assessment.map((item, i) => (
                                  <Grid
                                    key={i}
                                    size={{ sm: 6, md: 3, xs: 12, lg: 3 }}
                                  >
                                    <Stack
                                      direction="row"
                                      alignItems="flex-start"
                                      spacing={1}
                                    >
                                      <Avatar
                                        variant="rounded"
                                        sx={(theme) => ({
                                          bgcolor:
                                            theme.palette.mode === "dark"
                                              ? theme.palette.background.paper // light background in dark mode
                                              : "#E3F2FD",
                                          color:
                                            theme.palette.mode === "dark"
                                              ? theme.palette.primary.main
                                              : "#1976D2",
                                          width: 40,
                                          height: 40,
                                          marginTop: "4px",
                                        })}
                                      >
                                        {/* #E3F2FD */}
                                        <IconReportAnalytics width={25} />
                                      </Avatar>
                                      <Box>
                                        <Typography
                                          variant="subtitle1"
                                          fontWeight="bold"
                                        >
                                          {item.ExamTypeDesc}
                                        </Typography>
                                        <Typography
                                          variant="body2"
                                          color="textSecondary"
                                        >
                                          Marks Obtained:{" "}
                                          <strong>
                                            {item.MarksObt === "Absent"
                                              ? "AB"
                                              : item.MarksObt}
                                          </strong>
                                          {item.ExamType === "141" ? "" : " / "}
                                          {item.ExamType === "141"
                                            ? ""
                                            : item.MaxMarks}
                                        </Typography>
                                        <Typography
                                          variant="body2"
                                          color="textSecondary"
                                        >
                                          Weighted Marks:{" "}
                                          <strong>
                                            {item.ExamType === "141"
                                              ? item.WMarksObt
                                              : item.WMarksObt === "Absent"
                                              ? "AB"
                                              : item.WMarksObt}
                                          </strong>
                                          {item.ExamType === "141" ? "" : " / "}
                                          {item.ExamType === "141"
                                            ? ""
                                            : item.wMaxMarks}
                                        </Typography>

                                        {/* Attendance/Status Chip + View more link */}
                                        {item.ExamTypeDesc ===
                                          "Objective Type End Term" && (
                                          <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={0.5}
                                            mt={0.2}
                                          >
                                            <Chip
                                              label={
                                                item.ExamAttendance === "Absent"
                                                  ? "Absent"
                                                  : item.MarksObt === "Awaited"
                                                  ? "Awaited"
                                                  : item.ExamAttendance
                                              }
                                              size="small"
                                              icon={
                                                item.ExamAttendance ===
                                                "Absent" ? (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#d32f2f", // error color
                                                    }}
                                                  />
                                                ) : item.MarksObt ===
                                                  "Awaited" ? (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#ed6c02", // warning color
                                                    }}
                                                  />
                                                ) : (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#2e7d32",
                                                    }}
                                                  />
                                                )
                                              }
                                              sx={(theme) => ({
                                                backgroundColor:
                                                  item.ExamAttendance ===
                                                  "Absent"
                                                    ? theme.palette.error.light
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? theme.palette.warning
                                                        .light
                                                    : theme.palette.success
                                                        .light,
                                                color:
                                                  item.ExamAttendance ===
                                                  "Absent"
                                                    ? theme.palette.error.main
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? theme.palette.warning.main
                                                    : theme.palette.success
                                                        .main,
                                                fontWeight: 600,
                                                height: "24px",

                                                padding: "2px 6px",
                                                fontSize: "12px",
                                                borderRadius: "10px",
                                                "& .MuiChip-icon": {
                                                  marginLeft: "-2px",
                                                },
                                              })}
                                            />
                                            <Typography variant="caption">
                                              |
                                            </Typography>
                                            <Box
                                              sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 0.5,
                                              }}
                                            >
                                              <Typography
                                                variant="body2"
                                                color="textSecondary"
                                              >
                                                <Link
                                                  href={"#"}
                                                  style={{
                                                    color: primary,
                                                    textDecoration: "underline",
                                                  }}
                                                  onClick={() => {
                                                    setCourseCode(
                                                      exam.CourseCode +
                                                        ":" +
                                                        exam.CourseName
                                                    );
                                                    setExamAttendance(
                                                      item.ExamAttendance
                                                    );
                                                    setExamTypeDesc(
                                                      item.ExamTypeDesc
                                                    );
                                                    setExamDate(item.ExamDate);
                                                    setExamTiming(
                                                      item.ExamTiming
                                                    );
                                                    setRoomNo(item.RoomNo);
                                                    setExamType(item.ExamType);
                                                    handleOpen(StuOMRScrutiny);
                                                  }}
                                                >
                                                  View Marks Details...
                                                </Link>
                                              </Typography>
                                            </Box>
                                          </Stack>
                                        )}
                                        {item.ExamTypeDesc ===
                                          "Objective Type Mid Term" && (
                                          <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={0.5}
                                            mt={0.2}
                                          >
                                            <Chip
                                              label={
                                                item.ExamAttendance === "Absent"
                                                  ? "Absent"
                                                  : item.MarksObt === "Awaited"
                                                  ? "Awaited"
                                                  : item.ExamAttendance
                                              }
                                              size="small"
                                              icon={
                                                item.ExamAttendance ===
                                                "Absent" ? (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#d32f2f", // error color
                                                    }}
                                                  />
                                                ) : item.MarksObt ===
                                                  "Awaited" ? (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#ed6c02", // warning color
                                                    }}
                                                  />
                                                ) : (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#2e7d32",
                                                    }}
                                                  />
                                                )
                                              }
                                              sx={(theme) => ({
                                                backgroundColor:
                                                  item.ExamAttendance ===
                                                  "Absent"
                                                    ? theme.palette.error.light
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? theme.palette.warning
                                                        .light
                                                    : theme.palette.success
                                                        .light,
                                                color:
                                                  item.ExamAttendance ===
                                                  "Absent"
                                                    ? theme.palette.error.main
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? theme.palette.warning.main
                                                    : theme.palette.success
                                                        .main,
                                                fontWeight: 600,
                                                height: "24px",
                                                padding: "2px 6px",
                                                fontSize: "12px",
                                                borderRadius: "10px",
                                                "& .MuiChip-icon": {
                                                  marginLeft: "-2px",
                                                },
                                              })}
                                            />
                                            <Typography variant="caption">
                                              |
                                            </Typography>
                                            <Box
                                              sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 0.5,
                                              }}
                                            >
                                              <Typography
                                                variant="body2"
                                                color="textSecondary"
                                              >
                                                <Link
                                                  href={"#"}
                                                  style={{
                                                    color: primary,
                                                    textDecoration: "underline",
                                                  }}
                                                  onClick={() => {
                                                    setCourseCode(
                                                      exam.CourseCode +
                                                        ":" +
                                                        exam.CourseName
                                                    );
                                                    setExamAttendance(
                                                      item.ExamAttendance
                                                    );
                                                    setExamTypeDesc(
                                                      item.ExamTypeDesc
                                                    );
                                                    setExamDate(item.ExamDate);
                                                    setExamTiming(
                                                      item.ExamTiming
                                                    );
                                                    setRoomNo(item.RoomNo);
                                                    setExamType(item.ExamType);
                                                    handleOpen(StuOMRScrutiny);
                                                  }}
                                                >
                                                  View Marks Details...
                                                </Link>
                                              </Typography>
                                            </Box>
                                          </Stack>
                                        )}

                                        {item.ExamTypeDesc ===
                                          "Theory End Term" && (
                                          <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={0.5}
                                            mt={0.2}
                                          >
                                            <Chip
                                              label={
                                                item.MarksObt === "Absent"
                                                  ? "Absent"
                                                  : item.MarksObt === "Awaited"
                                                  ? "Awaited"
                                                  : item.ExamAttendance
                                              }
                                              size="small"
                                              icon={
                                                item.MarksObt === "Absent" ? (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#d32f2f", // error color
                                                    }}
                                                  />
                                                ) : item.MarksObt ===
                                                  "Awaited" ? (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#ed6c02", // warning color
                                                    }}
                                                  />
                                                ) : (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#2e7d32",
                                                    }}
                                                  />
                                                )
                                              }
                                              sx={() => ({
                                                backgroundColor:
                                                  item.MarksObt === "Absent"
                                                    ? theme.palette.error.light
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? theme.palette.warning
                                                        .light
                                                    : theme.palette.success
                                                        .light,
                                                color:
                                                  item.MarksObt === "Absent"
                                                    ? theme.palette.error.main
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? theme.palette.warning.main
                                                    : theme.palette.success
                                                        .main,
                                                fontWeight: 600,
                                                height: "24px",
                                                padding: "2px 6px",
                                                fontSize: "12px",
                                                borderRadius: "10px",
                                                "& .MuiChip-icon": {
                                                  marginLeft: "-2px",
                                                },
                                              })}
                                            />
                                            <Typography variant="caption">
                                              |
                                            </Typography>
                                            <Box
                                              sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 0.5,
                                              }}
                                            >
                                              <Typography
                                                variant="body2"
                                                color="textSecondary"
                                              >
                                                <Link
                                                  href={"#"}
                                                  style={{
                                                    color: primary,
                                                    textDecoration: "underline",
                                                  }}
                                                  onClick={() => {
                                                    setCourseCode(
                                                      exam.CourseCode +
                                                        ":" +
                                                        exam.CourseName
                                                    );
                                                    setExamAttendance(
                                                      item.ExamAttendance
                                                    );
                                                    setExamTypeDesc(
                                                      item.ExamTypeDesc
                                                    );
                                                    setExamTiming(
                                                      item.ExamTiming
                                                    );

                                                    setExamDate(item.ExamDate);
                                                    setRoomNo(item.RoomNo);
                                                    setExamType(item.ExamType);
                                                    handleOpen(
                                                      StuSubjectiveScrutiny
                                                    ); //StuSubjectiveScrutiny //StuOMRScrutiny
                                                  }}
                                                >
                                                  View Marks Details...
                                                </Link>
                                              </Typography>
                                            </Box>
                                          </Stack>
                                        )}
                                        {item.ExamTypeDesc ===
                                          "Theory Mid Term" && (
                                          <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={0.5}
                                            mt={0.2}
                                          >
                                            <Chip
                                              label={
                                                item.ExamAttendance === "Absent"
                                                  ? "Absent"
                                                  : item.MarksObt === "Awaited"
                                                  ? "Awaited"
                                                  : item.ExamAttendance
                                              }
                                              size="small"
                                              icon={
                                                item.ExamAttendance ===
                                                "Absent" ? (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#d32f2f", // error color
                                                    }}
                                                  />
                                                ) : item.MarksObt ===
                                                  "Awaited" ? (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#ed6c02", // warning color
                                                    }}
                                                  />
                                                ) : (
                                                  <CheckCircleIcon
                                                    style={{
                                                      fontSize: 16,
                                                      color: "#2e7d32",
                                                    }}
                                                  />
                                                )
                                              }
                                              sx={(theme) => ({
                                                backgroundColor:
                                                  item.ExamAttendance ===
                                                  "Absent"
                                                    ? theme.palette.error.light
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? theme.palette.warning
                                                        .light
                                                    : theme.palette.success
                                                        .light,
                                                color:
                                                  item.ExamAttendance ===
                                                  "Absent"
                                                    ? theme.palette.error.main
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? theme.palette.warning.main
                                                    : theme.palette.success
                                                        .main,
                                                fontWeight: 600,
                                                height: "24px",
                                                padding: "2px 6px",
                                                fontSize: "12px",
                                                borderRadius: "10px",
                                                "& .MuiChip-icon": {
                                                  marginLeft: "-2px",
                                                },
                                              })}
                                            />
                                            <Typography variant="caption">
                                              |
                                            </Typography>
                                            <Box
                                              sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 0.5,
                                              }}
                                            >
                                              <Typography
                                                variant="body2"
                                                color="textSecondary"
                                              >
                                                <Link
                                                  href={"#"}
                                                  style={{
                                                    color: primary,
                                                    textDecoration: "underline",
                                                  }}
                                                  onClick={() => {
                                                    setCourseCode(
                                                      exam.CourseCode +
                                                        ":" +
                                                        exam.CourseName
                                                    );
                                                    setExamAttendance(
                                                      item.ExamAttendance
                                                    );
                                                    setExamDate(item.ExamDate);
                                                    setExamTiming(
                                                      item.ExamTiming
                                                    );
                                                    setRoomNo(item.RoomNo);
                                                    setExamType(item.ExamType);
                                                    handleOpen(
                                                      StuSubjectiveScrutiny
                                                    );
                                                  }}
                                                >
                                                  View Marks Details...
                                                </Link>
                                              </Typography>
                                            </Box>
                                          </Stack>
                                        )}
                                        {item.ExamTypeDesc ===
                                          "Practical End Term" && (
                                          <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={0.5}
                                            mt={0.2}
                                          >
                                            {/* ✅ Show Chip only if attendance exists */}
                                            {item.ExamAttendance !== "" && (
                                              <Chip
                                                label={
                                                  item.MarksObt === "Absent"
                                                    ? "Absent"
                                                    : item.MarksObt ===
                                                      "Awaited"
                                                    ? "Awaited"
                                                    : item.ExamAttendance
                                                }
                                                size="small"
                                                icon={
                                                  item.MarksObt === "Absent" ? (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#d32f2f", // error color
                                                      }}
                                                    />
                                                  ) : item.MarksObt ===
                                                    "Awaited" ? (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#ed6c02", // warning color
                                                      }}
                                                    />
                                                  ) : (
                                                    <CheckCircleIcon
                                                      style={{
                                                        fontSize: 16,
                                                        color: "#2e7d32", // success color
                                                      }}
                                                    />
                                                  )
                                                }
                                                sx={(theme) => {
                                                  const isAbsent =
                                                    item.ExamAttendance ===
                                                    "Absent";
                                                  const isAwaited =
                                                    item.MarksObt === "Awaited";
                                                  const isPresent =
                                                    item.ExamAttendance !==
                                                      "" &&
                                                    !isAbsent &&
                                                    !isAwaited;

                                                  return {
                                                    backgroundColor: isAbsent
                                                      ? theme.palette.error
                                                          .light
                                                      : isAwaited
                                                      ? theme.palette.warning
                                                          .light
                                                      : isPresent
                                                      ? theme.palette.success
                                                          .light
                                                      : "transparent",

                                                    color: isAbsent
                                                      ? theme.palette.error.main
                                                      : isAwaited
                                                      ? theme.palette.warning
                                                          .main
                                                      : isPresent
                                                      ? theme.palette.success
                                                          .main
                                                      : theme.palette.text
                                                          .primary,

                                                    fontWeight: 600,
                                                    height: "24px",
                                                    padding: "2px 6px",
                                                    fontSize: "12px",
                                                    borderRadius: "10px",
                                                    "& .MuiChip-icon": {
                                                      marginLeft: "-2px",
                                                    },
                                                  };
                                                }}
                                              />
                                            )}

                                            {/* Divider only if Chip is shown */}
                                            {item.ExamAttendance !== "" && (
                                              <Typography variant="caption">
                                                |
                                              </Typography>
                                            )}

                                            {/* ✅ View more always visible */}
                                            <Box
                                              sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 0.5,
                                              }}
                                            >
                                              <Typography
                                                variant="body2"
                                                color="textSecondary"
                                              >
                                                <Link
                                                  href="#"
                                                  style={{
                                                    color: primary,
                                                    textDecoration: "underline",
                                                  }}
                                                  onClick={() => {
                                                    setCourseCode(
                                                      exam.CourseCode +
                                                        ":" +
                                                        exam.CourseName
                                                    );
                                                    setExamAttendance(
                                                      item.ExamAttendance
                                                    );
                                                    setExamTypeDesc(
                                                      item.ExamTypeDesc
                                                    );
                                                    setExamTypeDesc(
                                                      item.ExamTypeDesc
                                                    );
                                                    setExamDate(item.ExamDate);
                                                    setExamTiming(
                                                      item.ExamTiming
                                                    );

                                                    setRoomNo(item.RoomNo);
                                                    setExamType(item.ExamType);
                                                    handleOpen(StuOMRScrutiny);
                                                  }}
                                                >
                                                  View Marks Details...
                                                </Link>
                                              </Typography>
                                            </Box>
                                          </Stack>
                                        )}
                                      </Box>
                                    </Stack>
                                  </Grid>
                                ))}
                              </Grid>
                            </AccordionDetails>
                          </Accordion>
                        </BlankCard>
                      ))}
                    </ChildCard>
                  ))}
                </Grid>
              )}
            </Grid>
          )}

          <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            {DialogComponent && (
              <DialogComponent
                open={open}
                handleClose={handleClose}
                courseCode={courseCode}
                roomNo={roomNo}
                examAttendance={examAttendance}
                examType={examType}
                termId={selectTermId}
                examTypeDesc={examTypeDesc}
                examTiming={examTiming}
                examDate={examDate}
              />
            )}
          </Dialog>
        </PageContainer>
      )}
    </>
  );
};

export default StuMarksView;
