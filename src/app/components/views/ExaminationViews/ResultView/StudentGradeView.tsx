"use client";
import PageContainer from "@/app/components/container/PageContainer";
import BlankCard from "@/app/components/shared/BlankCard";
import ChildCard from "@/app/components/shared/ChildCard";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Avatar,
  Badge,
  Box,
  Chip,
  CircularProgress,
  Dialog,
  Divider,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { useTheme } from "@mui/material/styles";
import {
  IconAlertTriangle,
  IconAward,
  IconBook,
  IconBookmark,
  IconCertificate,
  IconCertificate2,
  IconCheck,
  IconChevronDown,
  IconFlag,
  IconHelpCircle,
  IconMedal,
  IconMinus,
  IconMoodCry,
  IconRepeat,
  IconStar,
  IconTrophy,
  IconX,
} from "@tabler/icons-react";
import React, { useEffect, useState } from "react";
import ResultTabs from "./ResultTabs";
import StuGradeInfoPopUp from "./popUp/StuGradeInfoPopUp";
import Link from "next/link";
import { getStudentGradeCountAction } from "@/app/actions/examination/student result/getstudentgardecountAction";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import {
  StudentDefaulterStatus,
  StudentGradeCount,
  StudentGrades,
} from "@/app/api/interfaces/Examination/stutgpasummary";
import { useSession } from "next-auth/react";
import { IconRefresh } from "@tabler/icons-react";
import { getStudentGradeDetailsAction } from "@/app/actions/examination/student result/getstudentgradedetailsAction";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { getStudentDefaulterStatusAction } from "@/app/actions/examination/student result/getstudentdefaulterstatusAction";
import StudentDefaulter from "./StudentDefaulter";
import { getStudentRplResultAction } from "@/app/actions/examination/student result/getStudentRplResultAction";
import StuRplGradeInfoPopUp from "./popUp/StuRplGradeInfoPopUp";
import StuReappearChances from "./popUp/StuReappearChances";

type GradeRecord = {
  GradeNum: number;
  Grade: string;
  RecordCount: number;
};
const StudentGradeView = () => {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const [termCount, setTermCount] = useState<any>(null);

  //PopUp
  const [CourseCode, setCourseCode] = useState("");
  const [CourseName, setCouseName] = useState("");
  // Reappear Chances PopUp
  const [open2, setOpen2] = useState(false);
  const handleOpen2 = () => setOpen2(true);
  const handleClose2 = () => setOpen2(false);
  // Grade Info PopUp
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  // RPL Chances PopUp
  const [open1, setOpen1] = useState(false);
  const handleOpen1 = () => setOpen1(true);
  const handleClose1 = () => setOpen1(false);
  const [selectedTermId, setSelectedTermId] = useState<any | null>();

  const [grade, setGrade] = useState<StudentGradeCount[]>([]);
  const [coursewiseGrade, setCoursewiseGrade] = useState<StudentGrades[]>([]);
  const [filterGrade, setFilterGrade] = useState<StudentGrades[]>([]);
  const { data: session } = useSession();
  const [studentDefaulter, setStudentDefaulter] = useState<
    StudentDefaulterStatus[] | null
  >(null);
  const [rplResult, setRplResult] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  // controlled accodion
  const [expanded, setExpanded] = useState<string[]>(
    coursewiseGrade.map((_, i) => `panel${i}`)
  );
  const [expanded2, setExpanded2] = useState([`rpl0`]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [gradeCode, setGradeCode] = useState("");

  const Pharmacy = coursewiseGrade.filter(
    (course) => course.RFType === "Pharmacy"
  );

  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      cgpa: string;
      gender: string;
    }[];
  };
  useEffect(() => {
    if (rplResult && rplResult.length > 0) {
      // Expand ALL accordion items by default
      setExpanded2(rplResult.map((_, index) => `rpl${index}`));
    }
  }, [rplResult]);

  useEffect(() => {
    const fetchStudentRplResult = async () => {
      try {
        setLoading(true);
        const res = await getStudentRplResultAction();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decData);
        console.log("RPLResult", parsedData);
        if (parsedData && Array.isArray(parsedData) && parsedData.length > 0) {
          setRplResult(parsedData);
          console.log("setRplResult", parsedData);
        }
      } catch (error) {
        console.error("Error fetching RPL Result:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudentRplResult();
  }, []);

  console.log("RPL Result state", rplResult);

  useEffect(() => {
    const fetchStudentDefaulterStatus = async () => {
      try {
        setLoading(true);
        const res = await getStudentDefaulterStatusAction();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decData);
        console.log("DefaulterStatusfdnf", parsedData);
        if (parsedData && Array.isArray(parsedData) && parsedData.length > 0) {
          setStudentDefaulter(parsedData);
          console.log("DefaulterStatus with filteration", parsedData);
        } else {
          fetchGradeCount();
          fetchGradeDetails();
        }
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };
    fetchStudentDefaulterStatus();
  }, []);

  console.log("DefaulterStatus state", studentDefaulter);

  const fetchGradeCount = async () => {
    try {
      setLoading(true);
      const res = await getStudentGradeCountAction();
      let splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decData);
      setGrade(parsedData);
      console.log("GradeCount", parsedData);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setLoading(false);
    }
  };
  const fetchGradeDetails = async () => {
    try {
      setLoading(true);
      const res = await getStudentGradeDetailsAction();
      let splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decData);

      setCoursewiseGrade(parsedData);
      console.log("CoursewiseGrade", parsedData);
      setFilterGrade(parsedData);
      setExpanded(parsedData.map((_: any, i: number) => `panel${i}`));
      console.log("Expanded data", parsedData);
    } catch (error) {
      console.info("Error", error);
    } finally {
      setLoading(false);
    }
  };

  const gradeIcons = [
    { label: "O", icon: <IconStar size={18} /> },
    { label: "A+", icon: <IconAward size={18} /> },
    { label: "A", icon: <IconTrophy size={18} /> },
    { label: "B+", icon: <IconMedal size={18} /> },
    { label: "B", icon: <IconCertificate size={18} /> },
    { label: "B-", icon: <IconCertificate size={18} /> },
    { label: "C", icon: <IconBook size={18} /> },
    { label: "C-", icon: <IconBook size={18} /> },
    { label: "D", icon: <IconBookmark size={18} /> },
    { label: "E", icon: <IconAlertTriangle size={18} /> },
    { label: "F", icon: <IconMoodCry size={18} /> },
    { label: "FAIL", icon: <IconX size={18} /> },
    { label: "G", icon: <IconMinus size={18} /> },
    { label: "I", icon: <IconHelpCircle size={18} /> },
    { label: "M", icon: <IconFlag size={18} /> },
    { label: "PASS", icon: <IconCheck size={18} /> },
    { label: "R", icon: <IconRepeat size={18} /> },
    { label: "ReApp", icon: <IconRefresh size={18} /> },
    { label: "S", icon: <IconCertificate size={18} /> },
    { label: "U", icon: <IconCertificate size={18} /> },
  ];

  const gradeIconMap = new Map(
    gradeIcons.map(({ label, icon }) => [label, icon])
  );
  const filteredGrades = grade
    .filter((grade) => gradeIconMap.has(grade.Grade))
    .map((grade) => ({
      label: grade.Grade,
      count: grade.RecordCount,
      icon: gradeIconMap.get(grade.Grade),
    }));
  const totalCount = grade.reduce((sum, grade) => sum + grade.RecordCount, 0);

  const filteredGradesAgriculture = grade
    .filter((grade) => gradeIconMap.has(grade.Grade))
    .map((grade) => ({
      label: grade.Grade,
      count: grade.RecordCount,
      icon: gradeIconMap.get(grade.Grade),
    }));
  const totalCountAgriculture = grade.reduce(
    (sum, grade) => sum + grade.RecordCount,
    0
  );

  const handleChange =
    (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded((prev) =>
        isExpanded ? [...prev, panel] : prev.filter((p) => p !== panel)
      );
    };

  const handleFilter = (grade: string) => {
    setActiveFilter(grade);

    // Reset to full data
    if (grade === "All") {
      setCoursewiseGrade(filterGrade);
      return;
    }

    const filteredData = filterGrade
      .map((item) => {
        const filteredCourses = item.Courses.filter((course) => {
          // 1️⃣ Agriculture Rule — always use Status
          // if (item.RFType === "Agriculture") {

          //   return course.Status?.toLowerCase() === grade.toLowerCase();
          // }

          return course.Grade?.toLowerCase() === grade.toLowerCase();
        });

        return {
          ...item,
          Courses: filteredCourses,
        };
      })

      // Remove empty terms
      .filter((item) => item.Courses.length > 0);

    setCoursewiseGrade(filteredData);
  };

  const primarylight = theme.palette.primary.light;
  const error = theme.palette.error.main;
  const errorlight = theme.palette.error.light;
  const warning = theme.palette.warning.main;
  const warninglight = theme.palette.warning.light;
  const secondary = theme.palette.secondary.main;
  const secondarylight = theme.palette.secondary.light;
  const sucess = theme.palette.success.main;
  const sucesslight = theme.palette.success.light;
  // A Grade Colors
  const aGradeLight = "#C8F7DC";
  const aGradeDark = "#03804A";

  // B Grade Colors
  const bGradeLight = "#D0E8FF";
  const bGradeDark = "#005A9E";

  const getGradeColor = (grade: string, theme: any) => {
    switch (grade) {
      case "O":
      case "PASS":
      case "S":
      case "A+":
      case "A":
      case "B+":
      case "B":
      case "B-":
      case "C":
      case "C-":
      case "D":
        return theme.palette.success.main;
      case "E":
      case "F":
      case "G":
      case "FAIL":
      case "R":
      case "ReApp":
      case "U":
      case "X":
      case "R":
      case "M":
        return theme.palette.error.main;

      default:
        return theme.palette.secondary.main;
    }
  };

  return (
    <>
      {loading ? (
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
          <PageContainer title="Result Summary" description="Result Summary">
            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                {/* <ResultTabs isVisible={studentDefaulter ? false : true} /> */}
              </Grid>
            </Grid>
            {console.log("RPL Result state in return", studentDefaulter)}
            {studentDefaulter ? (
              <StudentDefaulter Defaulter={studentDefaulter} />
            ) : (
              <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                  <Stack
                    direction="row"
                    spacing={{ xs: 1, sm: 1, md: 0.5 }}
                    alignItems="left"
                    justifyContent="left"
                    sx={{
                      p: { xs: 1, sm: 1, md: 2 },
                      bgcolor: "background.paper",
                      borderRadius: "12px",
                      boxShadow: 2,
                      flexWrap: "wrap",
                      width: "100%",
                      gap: { xs: 1, sm: 2 },
                    }}
                  >
                    {/* 🔹 “All” Chip */}
                    <Badge
                      badgeContent={totalCount}
                      onClick={() => handleFilter("All")}
                      sx={{
                        "& .MuiBadge-badge": {
                          fontSize: { xs: "0.75rem", sm: "1rem" },
                          fontWeight: "bold",
                          bgcolor: (theme) => theme.palette.primary.light,
                          color: (theme) => theme.palette.primary.main,
                          width: { xs: 22, sm: 26 },
                          height: { xs: 22, sm: 26 },
                          borderRadius: "50%",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        },
                      }}
                    >
                      <Chip
                        label="All"
                        variant="filled"
                        sx={(theme) => ({
                          fontSize: { xs: "0.8rem", sm: "1rem" },
                          fontWeight: "bold",
                          minWidth: { xs: 50, sm: 80 },
                          px: { xs: 1, sm: 2 },
                          cursor: "pointer",
                          bgcolor:
                            activeFilter === "All"
                              ? theme.palette.primary.main
                              : theme.palette.primary.light,
                          color:
                            activeFilter === "All"
                              ? theme.palette.common.white
                              : theme.palette.primary.main,
                          transition: "all 0.2s ease",
                        })}
                      />
                    </Badge>

                    <Divider
                      orientation="vertical"
                      flexItem
                      sx={{ height: 30, mx: 1 }}
                    />

                    {/* 🔹 Grade Chips */}
                    {/* {console.log("Filtered Grades", filteredGrades)} */}
                    {filteredGrades.map((grade) => (
                      <Badge
                        key={grade.label}
                        badgeContent={grade.count}
                        onClick={() => handleFilter(grade.label)}
                        sx={{
                          "& .MuiBadge-badge": {
                            fontSize: { xs: "0.75rem", sm: "1rem" },
                            fontWeight: "bold",
                            bgcolor:
                              activeFilter === grade.label
                                ? getGradeColor(grade.label, theme)
                                : `${getGradeColor(grade.label, theme)}33`,
                            color:
                              activeFilter === grade.label
                                ? theme.palette.common.white
                                : getGradeColor(grade.label, theme),
                            width: { xs: 22, sm: 26 },
                            height: { xs: 22, sm: 26 },
                            borderRadius: "50%",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          },
                        }}
                      >
                        <Chip
                          label={grade.label}
                          variant="filled"
                          icon={grade.icon}
                          sx={(theme) => ({
                            fontSize: { xs: "0.8rem", sm: "1rem" },
                            fontWeight: "bold",
                            minWidth: { xs: 45, sm: 70 },
                            px: { xs: 1, sm: 2 },
                            cursor: "pointer",
                            bgcolor:
                              activeFilter === grade.label
                                ? getGradeColor(grade.label, theme)
                                : `${getGradeColor(grade.label, theme)}1A`,
                            color:
                              activeFilter === grade.label
                                ? theme.palette.common.white
                                : getGradeColor(grade.label, theme),
                            transition: "all 0.2s ease",
                            "& .MuiChip-icon": {
                              color:
                                activeFilter === grade.label
                                  ? theme.palette.common.white
                                  : getGradeColor(grade.label, theme),
                            },
                          })}
                        />
                      </Badge>
                    ))}
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12 }} sx={{ padding: "-8px" }}>
                  <BlankCard>
                    {/* Grade Distribution */}

                    <ChildCard
                      title={
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: { xs: "flex-start", sm: "center" },
                            justifyContent: "space-between",
                            width: "100%",
                            flexDirection: { xs: "column", sm: "row" },
                            gap: { xs: 1.5, sm: 0 },
                          }}
                        >
                          <Typography
                            variant="h5"
                            fontWeight="bold"
                            sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
                          >
                            Grade Distribution
                          </Typography>
                          <Chip
                            label={
                              Pharmacy.length > 0
                                ? `Net Percentage: ${profilee.profileData[0]?.cgpa}`
                                : `CGPA: ${profilee.profileData[0]?.cgpa}`
                            }
                            sx={{
                              bgcolor: primarylight,
                              color: primary,
                              fontSize: { xs: "0.875rem", sm: "1rem" },
                              fontWeight: "bold",
                              padding: { xs: "6px 10px", sm: "8px 12px" },
                              borderRadius: "16px",
                            }}
                          />
                        </Box>
                      }
                    >
                      {/* Scrollable container for accordions */}
                      {coursewiseGrade.length <= 0 ? (
                        <>
                          <Skeleton variant="text" width="40%" height={30} />
                          <Skeleton
                            variant="text"
                            width="60%"
                            height={24}
                            sx={{ mb: 1 }}
                          />
                          <Skeleton
                            variant="text"
                            width="60%"
                            height={24}
                            sx={{ mb: 1 }}
                          />
                        </>
                      ) : (
                        <>
                          <Box
                            sx={{
                              maxHeight: { xs: "60vh", sm: "70vh" },
                              maxWidth: { xs: "100%", sm: "100%" },

                              overflowY: "auto",
                              pr: { xs: 0.5, sm: 1 },
                              "&::-webkit-scrollbar": {
                                width: { xs: "4px", sm: "6px" },
                              },
                              "&::-webkit-scrollbar-thumb": {
                                backgroundColor: "#ccc",
                                borderRadius: "4px",
                              },
                            }}
                          >
                            {coursewiseGrade.map((grade, index) => (
                              <Accordion
                                expanded={expanded.includes(`panel${index}`)}
                                onChange={handleChange(`panel${index}`)}
                                key={index}
                                sx={{
                                  "&:before": {
                                    display: "none",
                                  },
                                  mb: 1,
                                  borderRadius: "8px !important",
                                  overflow: "hidden",
                                }}
                              >
                                <AccordionSummary
                                  expandIcon={<IconChevronDown />}
                                  aria-controls={`panel${index}bh-content`}
                                  id={`panel${index}bh-header`}
                                  sx={{
                                    flexDirection: "row-reverse",
                                    display: "flex",
                                    alignItems: "center",
                                    width: "100%",
                                    minHeight: { xs: "56px", sm: "64px" },
                                    px: { xs: 1.5, sm: 2 },
                                    "& .MuiAccordionSummary-content": {
                                      my: { xs: 1, sm: 1.5 },
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "space-between",
                                      width: "100%",
                                      flexWrap: { xs: "wrap", sm: "nowrap" },
                                      gap: { xs: 1, sm: 2 },
                                    },
                                  }}
                                >
                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: { xs: 0.75, sm: 1 },
                                      flex: { xs: "1 1 100%", sm: "0 1 auto" },
                                    }}
                                  >
                                    <Avatar
                                      sx={(theme) => ({
                                        bgcolor:
                                          theme.palette.mode === "dark"
                                            ? theme.palette.background.paper
                                            : "#ffffffff",
                                        color:
                                          theme.palette.mode === "dark"
                                            ? theme.palette.primary.light
                                            : theme.palette.primary.main,
                                        width: { xs: 32, sm: 36 },
                                        height: { xs: 32, sm: 36 },
                                        fontSize: {
                                          xs: "0.875rem",
                                          sm: "1rem",
                                        },
                                        boxShadow: theme.shadows[2],
                                      })}
                                    >
                                      📚
                                    </Avatar>
                                    <Typography
                                      variant="h6"
                                      fontWeight="bold"
                                      sx={{
                                        fontSize: {
                                          xs: "0.95rem",
                                          sm: "1.1rem",
                                        },
                                      }}
                                    >
                                      Term {grade.Semester}: {grade.TermId}
                                    </Typography>
                                  </Box>
                                  {grade.RFType === "Agriculture" ? (
                                    <Chip
                                      label={`${grade.TermTag}: ${grade.Tgpa}`}
                                      sx={{
                                        bgcolor: primarylight,
                                        color: primary,
                                        fontSize: { xs: "0.8rem", sm: "1rem" },
                                        fontWeight: "bold",
                                        padding: {
                                          xs: "6px 8px",
                                          sm: "8px 12px",
                                        },
                                        borderRadius: "16px",
                                        height: { xs: "28px", sm: "32px" },
                                      }}
                                    />
                                  ) : grade.RFType === "Pharmacy" ? (
                                    <>
                                      <Chip
                                        label={`${grade.TermTag.replace(
                                          "TermPercentage",
                                          "Term Percentage"
                                        )}: ${grade.Tgpa}`}
                                        sx={{
                                          bgcolor: primarylight,
                                          color: primary,
                                          fontSize: {
                                            xs: "0.8rem",
                                            sm: "1rem",
                                          },
                                          fontWeight: "bold",
                                          padding: {
                                            xs: "6px 8px",
                                            sm: "8px 12px",
                                          },
                                          borderRadius: "16px",
                                          height: { xs: "28px", sm: "32px" },
                                        }}
                                      />
                                    </>
                                  ) : (
                                    <>
                                      <Chip
                                        label={`TGPA: ${grade.Tgpa}`}
                                        sx={{
                                          bgcolor: primarylight,
                                          color: primary,
                                          fontSize: {
                                            xs: "0.8rem",
                                            sm: "1rem",
                                          },
                                          fontWeight: "bold",
                                          padding: {
                                            xs: "6px 8px",
                                            sm: "8px 12px",
                                          },
                                          borderRadius: "16px",
                                          height: { xs: "28px", sm: "32px" },
                                        }}
                                      />
                                    </>
                                  )}
                                </AccordionSummary>
                                <AccordionDetails
                                  sx={{
                                    px: { xs: 1.5, sm: 2 },
                                    py: { xs: 1.5, sm: 2 },
                                  }}
                                >
                                  <Stack spacing={{ xs: 1.5, sm: 2 }} mt={0.5}>
                                    {grade.Courses.map((course, i) => (
                                      <Stack
                                        direction="row"
                                        spacing={{ xs: 1, sm: 3 }}
                                        justifyContent="space-between"
                                        alignItems="center"
                                        key={i}
                                        sx={{
                                          p: { xs: 1, sm: 0 },
                                          bgcolor: {
                                            xs: "background.paper",
                                            sm: "transparent",
                                          },
                                          borderRadius: { xs: 1, sm: 0 },
                                          border: {
                                            xs: "1px solid",
                                            sm: "none",
                                          },
                                          borderColor: {
                                            xs: "divider",
                                            sm: "transparent",
                                          },
                                        }}
                                      >
                                        <Stack
                                          direction="row"
                                          alignItems="center"
                                          spacing={{ xs: 1, sm: 2 }}
                                          sx={{ flex: 1, minWidth: 0 }}
                                        >
                                          {/* Hide IconCertificate2 on mobile */}
                                          <Avatar
                                            variant="rounded"
                                            sx={{
                                              bgcolor: secondarylight,
                                              color: secondary,
                                              width: 40,
                                              height: 40,
                                              display: {
                                                xs: "none",
                                                sm: "flex",
                                              },
                                            }}
                                          >
                                            <IconCertificate2 width={20} />
                                          </Avatar>
                                          <Box sx={{ flex: 1, minWidth: 0 }}>
                                            <Typography
                                              variant="h6"
                                              mb="4px"
                                              sx={{
                                                fontSize: {
                                                  xs: "0.9rem",
                                                  sm: "1.1rem",
                                                },
                                                wordBreak: "break-word",
                                                lineHeight: 1.3,
                                              }}
                                            >
                                              {course.Course}

                                              {course.EG && (
                                                <>
                                                  <Typography
                                                    variant="caption"
                                                    component="span"
                                                    sx={{
                                                      display: {
                                                        xs: "none",
                                                        sm: "inline",
                                                      },
                                                      mx: 1,
                                                    }}
                                                  >
                                                    |
                                                  </Typography>
                                                  <Tooltip
                                                    title="Non Credit Course"
                                                    arrow
                                                  >
                                                    <Chip
                                                      label={` ${course.EG}`}
                                                      size="small"
                                                      sx={{
                                                        bgcolor: warninglight,
                                                        color: warning,
                                                        fontSize: {
                                                          xs: "0.6rem",
                                                          sm: "0.75rem",
                                                        },
                                                        fontWeight: "bold",
                                                        height: {
                                                          xs: 16,
                                                          sm: 20,
                                                        },
                                                        borderRadius: "12px",
                                                      }}
                                                    />
                                                  </Tooltip>
                                                </>
                                              )}
                                            </Typography>

                                            <Typography
                                              variant="subtitle2"
                                              color="textSecondary"
                                              sx={{
                                                fontSize: {
                                                  xs: "0.75rem",
                                                  sm: "0.875rem",
                                                },
                                                display: "flex",
                                                flexWrap: "wrap",
                                                alignItems: "center",
                                                gap: 0.5,
                                              }}
                                            >
                                              {grade.RFType !== "Pharmacy" ? (
                                                <>
                                                  <span>
                                                    Credit-{course.Credit}.00
                                                  </span>
                                                  <Typography
                                                    variant="caption"
                                                    component="span"
                                                    sx={{
                                                      display: {
                                                        xs: "none",
                                                        sm: "inline",
                                                      },
                                                      mx: 1,
                                                    }}
                                                  >
                                                    |
                                                  </Typography>
                                                </>
                                              ) : null}

                                              {grade.RFType ===
                                              "Agriculture" ? (
                                                <>
                                                  <span>
                                                    Credit Points-
                                                    {course.MarksObtd}
                                                  </span>
                                                  <Typography
                                                    variant="caption"
                                                    component="span"
                                                    sx={{
                                                      display: {
                                                        xs: "none",
                                                        sm: "inline",
                                                      },
                                                      mx: 1,
                                                    }}
                                                  >
                                                    |
                                                  </Typography>
                                                </>
                                              ) : grade.RFType ===
                                                "Pharmacy" ? (
                                                <>
                                                  {" "}
                                                  {/* <span>
                                                    MarksMax-{course.MarksMax}
                                                  </span>
                                                  <Typography
                                                    variant="caption"
                                                    component="span"
                                                    sx={{
                                                      display: {
                                                        xs: "none",
                                                        sm: "inline",
                                                      },
                                                      mx: 1,
                                                    }}
                                                  >
                                                    |
                                                  </Typography> */}
                                                  <span>
                                                    Marks Obtained:{" "}
                                                    <strong>
                                                      {course.MarksObtd}
                                                    </strong>
                                                    / {course.MarksMax}
                                                  </span>
                                                  <Typography
                                                    variant="caption"
                                                    component="span"
                                                    sx={{
                                                      display: {
                                                        xs: "none",
                                                        sm: "inline",
                                                      },
                                                      mx: 1,
                                                    }}
                                                  >
                                                    |
                                                  </Typography>
                                                </>
                                              ) : null}

                                              <Link
                                                style={{
                                                  color: primary,
                                                  textDecoration: "underline",
                                                  cursor: "pointer",
                                                }}
                                                onClick={() => {
                                                  setCourseCode(course.Course);
                                                  setSelectedTermId(
                                                    grade.TermId
                                                  );
                                                  setTermCount(grade.Semester);
                                                  handleOpen();
                                                }}
                                                href={""}
                                              >
                                                View Detail
                                              </Link>
                                              {course.Grade === "R" ||
                                              course.Grade === "ReApp" ||
                                              course.Grade === "F" ||
                                              course.Grade === "FAIL" ||
                                              course.Grade === "G" ||
                                              course.Grade === "I" ||
                                              course.Grade === "M" ||
                                              course.Grade === "E" ? (
                                                <>
                                                  <Typography
                                                    variant="caption"
                                                    component="span"
                                                    sx={{
                                                      display: {
                                                        xs: "none",
                                                        sm: "inline",
                                                      },
                                                      mx: 1,
                                                    }}
                                                  >
                                                    |
                                                  </Typography>

                                                  <Link
                                                    style={{
                                                      color: primary,
                                                      textDecoration:
                                                        "underline",
                                                      cursor: "pointer",
                                                    }}
                                                    onClick={() => {
                                                      setCourseCode(
                                                        course.Course
                                                      );
                                                      // setSelectedTermId(
                                                      //   grade.TermId
                                                      // );
                                                      setGradeCode(
                                                        course.Grade
                                                      );
                                                      handleOpen2();
                                                    }}
                                                    href={""}
                                                  >
                                                    View Chances
                                                  </Link>
                                                </>
                                              ) : null}
                                            </Typography>
                                          </Box>
                                        </Stack>
                                        <Avatar
                                          variant="rounded"
                                          sx={{
                                            bgcolor: [
                                              "O",
                                              "A+",
                                              "A",
                                              "B+",
                                              "B",
                                              "B-",
                                              "C",
                                              "C-",
                                              "D",
                                              "PASS",
                                              "S",
                                            ].includes(course.Grade)
                                              ? theme.palette.success.light
                                              : [
                                                  "U",
                                                  "E",
                                                  "F",
                                                  "G",
                                                  "FAIL",
                                                  "I",
                                                  "M",
                                                  "R",
                                                  "X",

                                                  "ReApp",
                                                ].includes(course.Grade)
                                              ? theme.palette.error.light
                                              : theme.palette.secondary.light,
                                            color: [
                                              "O",
                                              "A+",
                                              "A",
                                              "B+",
                                              "B",
                                              "B-",
                                              "C",
                                              "C-",
                                              "D",
                                              "PASS",
                                              "S",
                                              "U",
                                            ].includes(course.Grade)
                                              ? theme.palette.success.main
                                              : [
                                                  "E",
                                                  "F",
                                                  "G",
                                                  "FAIL",
                                                  "I",
                                                  "M",
                                                  "R",
                                                  "ReApp",
                                                  "X",
                                                ].includes(course.Grade)
                                              ? theme.palette.error.main
                                              : theme.palette.secondary.main,

                                            width: { xs: 36, sm: 40 },
                                            height: { xs: 36, sm: 40 },
                                            fontSize: {
                                              xs: "1rem",
                                              sm: "1.1rem",
                                            },
                                            fontWeight: "bold",
                                            flexShrink: 0,
                                          }}
                                        >
                                          {grade.RFType === "Agriculture" ||
                                          grade.RFType === "Pharmacy" ? (
                                            course.Grade === "PASS" ? (
                                              <span
                                                style={{ fontSize: "0.85em" }}
                                              >
                                                {course.Grade}
                                              </span>
                                            ) : (
                                              course.Grade
                                            )
                                          ) : course.Grade.length === 2 ? (
                                            <>
                                              {course.Grade[0]}
                                              <sup
                                                style={{ fontSize: "0.9em" }}
                                              >
                                                {course.Grade[1]}
                                              </sup>
                                            </>
                                          ) : (
                                            course.Grade
                                          )}
                                        </Avatar>
                                      </Stack>
                                    ))}
                                  </Stack>
                                </AccordionDetails>
                              </Accordion>
                            ))}
                          </Box>
                        </>
                      )}
                    </ChildCard>
                  </BlankCard>
                  <br />
                </Grid>
              </Grid>
            )}

            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
              <StuGradeInfoPopUp
                open={open}
                handleClose={handleClose}
                termCount={termCount}
                title={CourseCode}
                termId={selectedTermId}
              />
            </Dialog>

            <Dialog open={open1} onClose={handleClose1} maxWidth="sm" fullWidth>
              <StuRplGradeInfoPopUp
                open={open1}
                handleClose={handleClose1}
                courseName={CourseName}
                CourseCode={CourseCode}
                termCount={termCount}
                termId={selectedTermId}
              />
            </Dialog>
            <Dialog open={open2} onClose={handleClose2} maxWidth="sm" fullWidth>
              <StuReappearChances
                open={open2}
                handleClose={handleClose2}
                courseName={CourseName}
                CourseGrade={gradeCode}
                CourseCode={CourseCode}
              />
            </Dialog>
          </PageContainer>

          <PageContainer title="RPL Summary" description="RPL Summary">
            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                {rplResult && rplResult.length > 0 && (
                  <ChildCard
                    title={
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: { xs: "flex-start", sm: "center" },
                          justifyContent: "space-between",
                          width: "100%",
                          flexDirection: { xs: "column", sm: "row" },
                          gap: { xs: 1.5, sm: 0 },
                        }}
                      >
                        <Typography
                          variant="h5"
                          fontWeight="bold"
                          sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" } }}
                        >
                          Recognition of Prior Learning (RPL)
                        </Typography>
                      </Box>
                    }
                  >
                    {/* Scrollable container - Expanded width on mobile */}
                    <Box
                      sx={{
                        maxHeight: { xs: "60vh", sm: "70vh" },
                        overflowY: "auto",
                        overflowX: "hidden",
                        // Break out of parent padding on mobile for full width
                        mx: { xs: -2, sm: 0 },
                        px: { xs: 2, sm: 0 },
                        pr: { xs: 1.5, sm: 1 },
                        // Add width to ensure full expansion
                        width: { xs: "calc(100% + 32px)", sm: "100%" },
                        "&::-webkit-scrollbar": {
                          width: { xs: "4px", sm: "6px" },
                        },
                        "&::-webkit-scrollbar-thumb": {
                          backgroundColor: "#ccc",
                          borderRadius: "4px",
                        },
                      }}
                    >
                      <Alert
                        severity="error"
                        sx={{
                          mt: 2,
                          fontSize: { xs: "0.8rem", sm: "0.875rem" },
                          "& .MuiAlert-icon": {
                            fontSize: { xs: "1.25rem", sm: "1.5rem" },
                          },
                        }}
                      >
                        NOTE: Please note that only the grades for RPL courses
                        are currently visible. The CGPA will be updated after
                        the full result declaration of the corresponding regular
                        term.
                      </Alert>

                      {rplResult.map((grade, index) => (
                        <Accordion
                          key={index}
                          expanded={expanded2.includes(`rpl${index}`)}
                          onChange={(_, isExpanded) =>
                            setExpanded2((prev) =>
                              isExpanded
                                ? [...prev, `rpl${index}`]
                                : prev.filter((p) => p !== `rpl${index}`)
                            )
                          }
                          sx={{
                            "&:before": {
                              display: "none",
                            },
                            mb: 1,
                            borderRadius: "8px !important",
                            overflow: "hidden",
                          }}
                        >
                          <AccordionSummary
                            expandIcon={<IconChevronDown />}
                            aria-controls={`rpl${index}-content`}
                            id={`rpl${index}-header`}
                            sx={{
                              flexDirection: "row-reverse",
                              display: "flex",
                              alignItems: "center",
                              width: "100%",
                              minHeight: { xs: "56px", sm: "64px" },
                              px: { xs: 1.5, sm: 2 },
                              "& .MuiAccordionSummary-content": {
                                my: { xs: 1, sm: 1.5 },
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                width: "100%",
                              },
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: { xs: 0.75, sm: 1 },
                              }}
                            >
                              <Avatar
                                sx={(theme) => ({
                                  bgcolor:
                                    theme.palette.mode === "dark"
                                      ? theme.palette.background.paper
                                      : "#ffffffff",
                                  color:
                                    theme.palette.mode === "dark"
                                      ? theme.palette.primary.light
                                      : theme.palette.primary.main,
                                  width: { xs: 32, sm: 36 },
                                  height: { xs: 32, sm: 36 },
                                  fontSize: { xs: "0.875rem", sm: "1rem" },
                                  boxShadow: theme.shadows[2],
                                })}
                              >
                                📚
                              </Avatar>
                              <Typography
                                variant="h6"
                                fontWeight="bold"
                                sx={{
                                  fontSize: { xs: "0.95rem", sm: "1.1rem" },
                                }}
                              >
                                Term: {grade.Termid}
                              </Typography>
                            </Box>
                          </AccordionSummary>

                          <AccordionDetails
                            sx={{
                              px: { xs: 1.5, sm: 2 },
                              py: { xs: 1.5, sm: 2 },
                            }}
                          >
                            <Stack spacing={{ xs: 1.5, sm: 2 }} mt={0.5}>
                              <Stack
                                direction="row"
                                spacing={{ xs: 1, sm: 3 }}
                                justifyContent="space-between"
                                alignItems="center"
                                sx={{
                                  p: { xs: 1, sm: 0 },
                                  bgcolor: {
                                    xs: "background.paper",
                                    sm: "transparent",
                                  },
                                  borderRadius: { xs: 2, sm: 0 },
                                  border: {
                                    xs: "1px solid",
                                    sm: "none",
                                  },
                                  borderColor: {
                                    xs: "divider",
                                    sm: "transparent",
                                  },
                                }}
                              >
                                <Stack
                                  direction="row"
                                  alignItems="center"
                                  spacing={{ xs: 1, sm: 2 }}
                                  sx={{ flex: 1, minWidth: 0 }}
                                >
                                  {/* Hide IconCertificate2 on mobile */}
                                  <Avatar
                                    variant="rounded"
                                    sx={{
                                      bgcolor: secondarylight,
                                      color: secondary,
                                      width: 40,
                                      height: 40,
                                      display: { xs: "none", sm: "flex" },
                                    }}
                                  >
                                    <IconCertificate2 width={20} />
                                  </Avatar>
                                  <Box sx={{ flex: 1, minWidth: 0 }}>
                                    <Typography
                                      variant="h6"
                                      mb="4px"
                                      sx={{
                                        fontSize: {
                                          xs: "0.9rem",
                                          sm: "1.1rem",
                                        },
                                        wordBreak: "break-word",
                                        lineHeight: 1.3,
                                      }}
                                    >
                                      {grade.CourseCode} :: {grade.CourseName}
                                      {grade.EG && (
                                        <>
                                          <Typography
                                            variant="caption"
                                            component="span"
                                            sx={{
                                              display: {
                                                xs: "none",
                                                sm: "inline",
                                              },
                                              mx: 1,
                                            }}
                                          >
                                            |
                                          </Typography>
                                          <Tooltip
                                            title="Non Credit Course"
                                            arrow
                                          >
                                            <Chip
                                              label={` ${grade.EG}`}
                                              size="small"
                                              sx={{
                                                bgcolor: warninglight,
                                                color: warning,
                                                fontSize: {
                                                  xs: "0.6rem",
                                                  sm: "0.75rem",
                                                },
                                                fontWeight: "bold",
                                                height: {
                                                  xs: 16,
                                                  sm: 20,
                                                },
                                                borderRadius: "12px",
                                              }}
                                            />
                                          </Tooltip>
                                        </>
                                      )}
                                    </Typography>
                                    <Typography
                                      variant="subtitle2"
                                      color="textSecondary"
                                      sx={{
                                        fontSize: {
                                          xs: "0.8rem",
                                          sm: "0.875rem",
                                        },
                                      }}
                                    >
                                      <Link
                                        style={{
                                          color: primary,
                                          textDecoration: "underline",
                                          cursor: "pointer",
                                        }}
                                        onClick={() => {
                                          setCourseCode(grade.CourseCode);
                                          setCouseName(grade.CourseName);
                                          setTermCount(grade.Semester);
                                          setSelectedTermId(grade.Termid);
                                          handleOpen1();
                                        }}
                                        href=""
                                      >
                                        View Detail
                                      </Link>
                                      {grade.RPLDesc && (
                                        <>
                                          <Typography
                                            variant="caption"
                                            component="span"
                                            sx={{
                                              display: {
                                                xs: "none",
                                                sm: "inline",
                                              },
                                              mx: 1,
                                            }}
                                          >
                                            |
                                          </Typography>

                                          <Chip
                                            label={grade.RPLDesc}
                                            size="small"
                                            sx={{
                                              bgcolor:
                                                theme.palette.error.light,
                                              color: theme.palette.error.main,
                                              fontWeight: 600,
                                              fontSize: {
                                                xs: "0.75rem",
                                                sm: "0.8rem",
                                              },
                                              borderRadius: "6px",
                                              px: 1,
                                              height: {
                                                xs: "24px",
                                                sm: "28px",
                                              },
                                              "& .MuiChip-label": {
                                                px: 1,
                                              },
                                            }}
                                          />
                                        </>
                                      )}
                                      {grade.EG && (
                                        <>
                                          <Typography
                                            variant="caption"
                                            component="span"
                                            sx={{
                                              display: {
                                                xs: "none",
                                                sm: "inline",
                                              },
                                              mx: 1,
                                            }}
                                          >
                                            |
                                          </Typography>
                                          <Tooltip
                                            title="Non Credit Course"
                                            arrow
                                          >
                                            <Chip
                                              label={`${grade.EG}`}
                                              size="small"
                                              sx={{
                                                bgcolor: warninglight,
                                                color: warning,
                                                fontSize: {
                                                  xs: "0.6rem",
                                                  sm: "0.75rem",
                                                },
                                                fontWeight: "bold",
                                                height: { xs: 16, sm: 20 },
                                                borderRadius: "12px",
                                                cursor: "pointer",
                                              }}
                                            />
                                          </Tooltip>
                                        </>
                                      )}
                                    </Typography>
                                  </Box>
                                </Stack>

                                <Avatar
                                  variant="rounded"
                                  sx={{
                                    bgcolor: [
                                      "O",
                                      "A+",
                                      "A",
                                      "B+",
                                      "B",
                                      "B-",
                                      "C",
                                      "C-",
                                      "D",
                                      "PASS",
                                      "S",
                                    ].includes(grade.Grade)
                                      ? theme.palette.success.light
                                      : [
                                          "U",
                                          "E",
                                          "F",
                                          "G",
                                          "FAIL",
                                          "I",
                                          "M",
                                          "R",
                                          "ReApp",
                                          "X",
                                        ].includes(grade.Grade)
                                      ? theme.palette.error.light
                                      : theme.palette.secondary.light,
                                    color: [
                                      "O",
                                      "A+",
                                      "A",
                                      "B+",
                                      "B",
                                      "B-",
                                      "C",
                                      "C-",
                                      "D",
                                      "PASS",
                                      "S",
                                    ].includes(grade.Grade)
                                      ? theme.palette.success.main
                                      : [
                                          "U",
                                          "E",
                                          "F",
                                          "G",
                                          "FAIL",
                                          "I",
                                          "M",
                                          "R",
                                          "ReApp",
                                          "X",
                                        ].includes(grade.Grade)
                                      ? theme.palette.error.main
                                      : theme.palette.secondary.main,
                                    width: { xs: 36, sm: 40 },
                                    height: { xs: 36, sm: 40 },
                                    fontSize: { xs: "1rem", sm: "1.1rem" },
                                    fontWeight: "bold",
                                    flexShrink: 0,
                                  }}
                                >
                                  {grade.RFType === "Agriculture" ||
                                  grade.RFType === "Pharmacy" ? (
                                    grade.Grade === "PASS" ? (
                                      <span style={{ fontSize: "0.85em" }}>
                                        {grade.Grade}
                                      </span>
                                    ) : (
                                      grade.Grade
                                    )
                                  ) : grade.Grade.length === 2 ? (
                                    <>
                                      {grade.Grade[0]}
                                      <sup style={{ fontSize: "0.9em" }}>
                                        {grade.Grade[1]}
                                      </sup>
                                    </>
                                  ) : (
                                    grade.Grade
                                  )}
                                </Avatar>
                              </Stack>
                            </Stack>
                          </AccordionDetails>
                        </Accordion>
                      ))}
                    </Box>
                  </ChildCard>
                )}
              </Grid>
            </Grid>
          </PageContainer>
        </>
      )}
    </>
  );
};

export default StudentGradeView;
