"use client";
import React, { useEffect, useState } from "react";
import { Card, CardContent, CircularProgress, Skeleton } from "@mui/material";
import BlankCard from "@/app/components/shared/BlankCard";
import dynamic from "next/dynamic";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
import { useTheme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { Box, color, Stack } from "@mui/system";
import Grid from "@mui/material/Grid";
import Image from "next/image";
import { useSelector } from "react-redux";
import { AppState, ProfileState } from "@/store/store";
import { IconReport } from "@tabler/icons-react";
import ResultTabs from "./ResultTabs";
import PageContainer from "@/app/components/container/PageContainer";
import {
  StudentComponentWiseMarks,
  StudentDefaulterStatus,
  StudentGradeCount,
  StudentGrades,
  StudentTGPASummary,
} from "@/app/api/interfaces/Examination/stutgpasummary";
import { getStudentTgpaAction } from "@/app/actions/examination/student result/getstutgpasummaryAction";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import { getStudentGradeCountAction } from "@/app/actions/examination/student result/getstudentgardecountAction";
import { getStudentComponentWisePercentageAction } from "@/app/actions/examination/student result/getstudentcomponentwisperAction";
import { getStudentDefaulterStatusAction } from "@/app/actions/examination/student result/getstudentdefaulterstatusAction";
import StudentDefaulter from "./StudentDefaulter";
import { getStudentGradeDetailsAction } from "@/app/actions/examination/student result/getstudentgradedetailsAction";
import { set } from "lodash";
const StuTGPAView = () => {
  //Storing the data with useState
  const [tgpa, setTgpa] = useState<StudentTGPASummary[]>([]);
  const [grade, setGrade] = useState<StudentGradeCount[]>([]);
  const [studentmarks, setStudentMarks] = useState<StudentComponentWiseMarks[]>(
    []
  );
  const [studentDefaulter, setStudentDefaulter] = useState<
    StudentDefaulterStatus[] | null
  >(null);
  const [loading, setLoading] = useState(true);
  const [loadingDefaulter, setLoadingDefaulter] = useState(true);
  const [loadingSummary, setLoadingSummary] = useState(true);
  const [loadingGrades, setLoadingGrades] = useState(true);

  const { data: session } = useSession();

  const customizer = useSelector((state: AppState) => state.customizer);
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const secondary = theme.palette.secondary.main;
  const third = theme.palette.success.main;
  const fourth = theme.palette.warning.main;
  const borderColor = theme.palette.divider;
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      cgpa: string;
      gender: string;
    }[];
  };
  const [coursewiseGrade, setCoursewiseGrade] = useState<StudentGrades[]>([]);
  const [filterGrade, setFilterGrade] = useState<StudentGrades[]>([]);
  const [expanded, setExpanded] = useState<string[]>(
    coursewiseGrade.map((_, i) => `panel${i}`)
  );
  console.log(profilee);

  useEffect(() => {
    const fetchStudentDefaulterStatus = async () => {
      try {
        setLoadingDefaulter(true);
        const res = await getStudentDefaulterStatusAction();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decData);
        // console.log("Defaulter Status:", parsedData);
        if (parsedData && Array.isArray(parsedData) && parsedData.length > 0) {
          setStudentDefaulter(parsedData);
        } else {
          fetchData();
          fetchGradeCount();
          fetchComponentWisePercentage();
        }
      } catch (error) {
      } finally {
        setLoadingDefaulter(false);
      }
    };

    fetchStudentDefaulterStatus();
  }, []);

  const fetchData = async () => {
    try {
      setLoadingSummary(true);
      const res = await getStudentTgpaAction();
      let splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decData);
      console.log("TGPA Data:", parsedData);
      setTgpa(parsedData);
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingSummary(false);
    }
  };
  const fetchGradeCount = async () => {
    try {
      setLoadingSummary(true);
      const res = await getStudentGradeCountAction();
      let splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decData);
      // console.log("Grade Count Data:", parsedData);
      setGrade(parsedData);
    } catch (error) {
    } finally {
      setLoadingSummary(false);
    }
  };
  const fetchComponentWisePercentage = async () => {
    try {
      setLoadingSummary(true);
      const res = await getStudentComponentWisePercentageAction();
      let splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decData = decryptDataforResponse(res.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decData);
      console.log("Component Wise Percentage Data:", parsedData);
      setStudentMarks(parsedData);
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingSummary(false);
    }
  };
  const getTGPAValuesByCategory = (data: any[], category: string): number[] => {
    const categoryData = data.find((item) => item.Category === category);

    return categoryData
      ? Object.entries(categoryData)
          .filter(([key, value]) => key.startsWith("TGPASem") && value !== null)
          .map(([, value]) => Number(value))
      : [];
  };
  useEffect(() => {
    const fetchGradeDetails = async () => {
      try {
        setLoadingGrades(true);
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
        setLoadingGrades(false);
      }
    };
    fetchGradeDetails();
  }, []);

  const isPageLoading = loadingDefaulter || loadingSummary || loadingGrades;

  const Pharmacy = coursewiseGrade.filter(
    (course) => course.RFType === "Pharmacy"
  );
  const studentTGPAs = getTGPAValuesByCategory(tgpa, "Student");
  const classTGPAs = getTGPAValuesByCategory(tgpa, "Class");
  console.log("Student TGPAs:", studentTGPAs);
  console.log("Class TGPAs:", classTGPAs);
  const studentTGPA = tgpa.find((item) => item.Category === "Class");
  const termIDs = Object.entries(studentTGPA || {})
    .filter(([key, value]) => key.startsWith("TGPASem") && value !== null)
    .map(([key]) => key.replace("TGPASem", "Term"));

  const gradeName = grade.map((item) => item.Grade);
  const gradeCounts = grade.map((item) => item.RecordCount);

  const term = studentmarks.map((item) => item.TermId);
  const CA = studentmarks.map((item) => item.CA);
  const attendence = studentmarks.map((item) => item.Attendance);
  const MidTermTheory = studentmarks.map((item) => item.MidTermTheory);
  const EndTermTheory = studentmarks.map((item) => item.EndTermTheory);
  const EndTermPractical = studentmarks.map((item) => item.EndTermPractical);

  const optionscolumnchart: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif;",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 250,
      stacked: false,
    },

    colors: [primary],

    plotOptions: {
      bar: {
        borderRadius: 4,
        horizontal: false,
        columnWidth: "35%",
        borderRadiusApplication: "end",
        minHeight: 5,
        dataLabels: {
          position: "top", // ensures labels appear above bars
        },
      },
    },

    dataLabels: {
      enabled: true,
      offsetY: -19, // moves label above bar
      formatter: (val: number) => val.toString(),
      style: {
        fontSize: "12px",
        fontWeight: 600,
        colors: [theme.palette.mode === "dark" ? "#fff" : "#000"],
      },
    },

    grid: {
      show: false, // <<< removes horizontal and vertical lines
    },

    yaxis: {
      show: false,
      min: 0,
      max: Math.max(...gradeCounts, 5),
    },

    xaxis: {
      categories: gradeName,
      labels: {
        style: {
          colors: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
          fontSize: "13px",
          fontWeight: 600,
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },

    tooltip: {
      theme: theme.palette.mode === "dark" ? "dark" : "light",
      fillSeriesColor: false,
    },
  };

  const seriescolumnchart = [
    {
      name: "Count",
      data: gradeCounts,
    },
  ];

  // Utility function
  const ensureTwoPoints = (categories: any[], data: any[]) => {
    if (categories.length === 1) {
      return {
        categories: [categories[0], categories[0] + " (dup)"], // duplicate category
        data: [data[0], data[0]], // duplicate value
      };
    }
    return { categories, data };
  };

  // Apply to each dataset
  const fixedCA = ensureTwoPoints(term, CA);
  const fixedMid = ensureTwoPoints(term, MidTermTheory);
  const fixedEndT = ensureTwoPoints(term, EndTermTheory);
  const fixedEndP = ensureTwoPoints(term, EndTermPractical);

  // Use categories from one of them (all terms are the same length anyway)
  const fixedCategories = fixedCA.categories;

  // Count unique terms
  // Count unique terms
  // Count unique terms
  const uniqueTerms = [...new Set(term)];
  const isSingleTerm = uniqueTerms.length === 1;

  const optionsareachart: any = {
    chart: {
      id: "area-chart",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      zoom: { enabled: false },
      toolbar: { show: false },
    },
    dataLabels: { enabled: false },
    stroke: {
      width: isSingleTerm ? 0 : 2, // show line only if multiple terms
      curve: "smooth",
    },
    markers: {
      size: 6,
      hover: { size: 8 },
    },
    fill: {
      type: "solid",
      opacity: 0,
    },
    colors: [primary, secondary, third, fourth, "#FF5733"],
    xaxis: {
      categories: term.map((termId, index) => `Term${termId}`),
      tickPlacement: "on",
      labels: {
        offsetX: -1,
        style: {
          colors: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
        },
      },
    },
    yaxis: {
      min: 0,
      max: 100,
      tickAmount: 5,
      labels: { show: true },
      title: {
        text: "Avg Marks",
        style: {
          color: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
        },
      },
    },
    legend: { show: true, position: "bottom" },
    grid: { show: false },
    tooltip: {
      theme: theme.palette.mode === "dark" ? "dark" : "light",
      shared: true,
      x: {
        formatter: (val: any, opts: any) =>
          `Term: ${term[opts.dataPointIndex]}`,
      },
      y: {
        formatter: (val: number) => (val === null ? "N/A" : `${val}%`),
      },
    },
  };

  const seriesareachart = [
    {
      name: `<span style="color: ${
        theme.palette.mode === "dark" ? "#ffffff" : "#000000"
      }">Attendance</span>`,
      data: attendence,
    },
    {
      name: `<span style="color: ${
        theme.palette.mode === "dark" ? "#ffffff" : "#000000"
      }">CA</span>`,
      data: CA,
    },
    {
      name: `<span style="color: ${
        theme.palette.mode === "dark" ? "#ffffff" : "#000000"
      }">Mid-Term Theory</span>`,
      data: MidTermTheory,
    },
    {
      name: `<span style="color: ${
        theme.palette.mode === "dark" ? "#ffffff" : "#000000"
      }">End-Term Theory</span>`,
      data: EndTermTheory,
    },
    {
      name: `<span style="color: ${
        theme.palette.mode === "dark" ? "#ffffff" : "#000000"
      }">End-Term Practical</span>`,
      data: EndTermPractical,
    },
  ];

  const optionslinechart: any = {
    chart: {
      height: 350,
      type: "line",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      zoom: {
        enabled: false, // ❌ disable mouse scroll zoom
      },
      toolbar: {
        show: false,
      },
      animations: {
        enabled: true,
      },
      // ❌ disable panning/dragging
      pan: {
        enabled: false,
      },
      shadow: {
        enabled: true,
        color: "#000",
        top: 18,
        left: 7,
        blur: 10,
        opacity: 1,
      },
    },
    xaxis: {
      categories: termIDs.filter(
        (_, index) =>
          studentTGPAs[index] !== null &&
          studentTGPAs[index] !== 0 &&
          classTGPAs[index] !== null &&
          classTGPAs[index] !== 0
      ),
      title: {
        text: "Terms",
        style: {
          color: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
        },
      },
      labels: {
        style: {
          colors: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
        },
      },
      axisBorder: {
        show: false, // ❌ hide x-axis line
      },
      axisTicks: {
        show: false, // ❌ hide x-axis ticks
      },
    },
    grid: {
      show: false,
    },
    colors: [primary, secondary],
    dataLabels: {
      enabled: true,
    },
    stroke: {
      curve: "straight",
      width: "2",
    },
    legend: {
      position: "top",
      horizontalAlign: "right",
      floating: true,
      offsetY: -25,
      offsetX: -5,
    },
    tooltip: {
      theme: theme.palette.mode === "dark" ? "dark" : "light",
    },
    yaxis: {
      min: 2,
      max: 10,
      tickAmount: 4,
      title: {
        text: "TGPA",
        style: {
          color: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
        },
      },
    },
  };

  const serieslinechart: any = [
    {
      name: `<span style="color: ${
        theme.palette.mode === "dark" ? "#ffffff" : "#000000"
      }">Your</span>`,
      data: studentTGPAs.filter(
        (val, index) =>
          val !== 0 &&
          val !== null &&
          classTGPAs[index] !== 0 &&
          classTGPAs[index] !== null
      ),
    },
    {
      name: `<span style="color: ${
        theme.palette.mode === "dark" ? "#ffffff" : "#000000"
      }">Highest</span>`,
      data: classTGPAs.filter(
        (val, index) =>
          val !== 0 &&
          val !== null &&
          studentTGPAs[index] !== 0 &&
          studentTGPAs[index] !== null
      ),
    },
  ];

  const optionslinechartPharmacy: any = {
    chart: {
      height: 350,
      type: "line",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      zoom: {
        enabled: false, // ❌ disable mouse scroll zoom
      },
      toolbar: {
        show: false,
      },
      animations: {
        enabled: true,
      },
      // ❌ disable panning/dragging
      pan: {
        enabled: false,
      },
      shadow: {
        enabled: true,
        color: "#000",
        top: 18,
        left: 7,
        blur: 10,
        opacity: 1,
      },
    },
    xaxis: {
      categories: termIDs.filter(
        (_, index) =>
          studentTGPAs[index] !== null &&
          studentTGPAs[index] !== 0 &&
          classTGPAs[index] !== null &&
          classTGPAs[index] !== 0
      ),
      title: {
        text: "Terms",
        style: {
          color: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
        },
      },
      labels: {
        style: {
          colors: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
        },
      },
      axisBorder: {
        show: false, // ❌ hide x-axis line
      },
      axisTicks: {
        show: false, // ❌ hide x-axis ticks
      },
    },
    grid: {
      show: false,
    },
    colors: [primary, secondary],
    dataLabels: {
      enabled: true,
      formatter: (val: number) =>
        Pharmacy ? `${val.toFixed(1)}%` : val.toFixed(2),
    },

    stroke: {
      curve: "straight",
      width: "2",
    },
    legend: {
      position: "top",
      horizontalAlign: "right",
      floating: true,
      offsetY: -25,
      offsetX: -5,
    },
    tooltip: {
      theme: theme.palette.mode === "dark" ? "dark" : "light",
      y: {
        formatter: (val: number) =>
          Pharmacy ? `${val.toFixed(1)}%` : val.toFixed(2),
      },
    },

    yaxis: {
      min: Pharmacy ? 0 : 2,
      max: Pharmacy ? 100 : 10,
      tickAmount: Pharmacy ? 5 : 4,
      title: {
        text: Pharmacy ? "Percentage (%)" : "TGPA",
        style: {
          color: theme.palette.mode === "dark" ? "#ffffff" : "#000000",
        },
      },
      labels: {
        formatter: (val: number) =>
          Pharmacy ? `${val.toFixed(0)}%` : val.toFixed(2),
      },
    },
  };

  const serieslinechartPharmacy: any = [
    {
      name: `<span style="color: ${
        theme.palette.mode === "dark" ? "#ffffff" : "#000000"
      }">Your</span>`,
      data: studentTGPAs.filter(
        (val, index) =>
          val !== 0 &&
          val !== null &&
          classTGPAs[index] !== 0 &&
          classTGPAs[index] !== null
      ),
    },
    {
      name: `<span style="color: ${
        theme.palette.mode === "dark" ? "#ffffff" : "#000000"
      }">Highest</span>`,
      data: classTGPAs.filter(
        (val, index) =>
          val !== 0 &&
          val !== null &&
          studentTGPAs[index] !== 0 &&
          studentTGPAs[index] !== null
      ),
    },
  ];

  return (
    <PageContainer title="Result Summary" description="Result Summary">
      <Grid container>
        <Grid
          size={{
            sm: 12,
          }}
        >
          {/* <ResultTabs isVisible={studentDefaulter ? false : true} /> */}
        </Grid>
      </Grid>
      {studentDefaulter ? (
        <StudentDefaulter Defaulter={studentDefaulter} />
      ) : (
        <Grid container spacing={3} mt={2}>
          <Grid
            size={{
              sm: 12,
            }}
          >
            <Grid container spacing={2}>
              <Grid
                size={{
                  xs: 12,
                  sm: 4,
                  lg: 2,
                }}
              >
                <Stack spacing={2}>
                  <Card
                    sx={{
                      padding: 0,
                      border: !customizer.isCardShadow
                        ? `1px solid ${borderColor}`
                        : "none",
                      backgroundColor: "primary.main",
                      color: "white",
                      position: "relative",
                    }}
                    elevation={customizer.isCardShadow ? 9 : 0}
                    variant={!customizer.isCardShadow ? "outlined" : undefined}
                  >
                    <Image
                      src="/images/backgrounds/top-info-shape.png"
                      alt="img"
                      className="top-img"
                      width={70}
                      height={90}
                    />
                    <CardContent>
                      <Box mb={4}>
                        <IconReport width="40" height="80" />
                      </Box>
                      <Typography variant="h2">
                        {profilee.profileData[0]?.cgpa}
                      </Typography>
                      <Typography component="span" variant="subtitle2">
                        {Pharmacy.length > 0 ? `NET PERCENTAGE` : `CGPA`}
                      </Typography>
                    </CardContent>
                  </Card>
                </Stack>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 8,
                  lg: 10,
                }}
              >
                <Stack>
                  <BlankCard>
                    <CardContent
                      sx={{
                        p: "15px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexDirection: { xs: "column", sm: "row" },
                        gap: { xs: 2, sm: 0 },
                      }}
                    >
                      <Typography variant="h4">Grades Analysis</Typography>

                      {/* <Box
                            display="flex"
                            alignItems="center"
                            gap={2}
                            sx={{
                              width: { xs: "100%", sm: "auto" },
                              flexDirection: { xs: "column", sm: "row" },
                            }}
                          >
                            <Typography
                              variant="subtitle2"
                              fontWeight={600}
                              sx={{ mb: { xs: 1, sm: 0 } }}
                            >
                              Grades Count:
                            </Typography>

                            <Box display="flex" gap={1} flexWrap="wrap">
                              {grade.map((item, index) => {
                                const getGradeColor = (grade: string) => {
                                  switch (grade) {
                                    case "A+":
                                    case "A":
                                      return "success.main";
                                    case "B+":
                                    case "B":
                                      return "primary.main";
                                    case "C+":
                                    case "C":
                                      return "warning.main";
                                    case "D":
                                    case "F":
                                      return "error.main";
                                    default:
                                      return "info.main";
                                  }
                                };

                                return (
                                  <Box
                                    key={index}
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 0.5,
                                      padding: {
                                        xs: "6px 10px",
                                        sm: "4px 12px",
                                      },
                                      borderRadius: "8px",
                                      backgroundColor: getGradeColor(
                                        item.Grade
                                      ),
                                      color: "white",
                                      boxShadow: 1,
                                    }}
                                  >
                                    <Typography
                                      variant="subtitle2"
                                      fontWeight={600}
                                      color="inherit"
                                    >
                                      {item.Grade}:
                                    </Typography>
                                    <Typography
                                      variant="subtitle2"
                                      fontWeight={500}
                                      color="inherit"
                                    >
                                      {item.RecordCount}
                                    </Typography>
                                  </Box>
                                );
                              })}
                            </Box>
                          </Box> */}
                    </CardContent>

                    <Chart
                      options={optionscolumnchart}
                      series={seriescolumnchart}
                      type="bar"
                      height={"150px"}
                      width={"100%"}
                    />
                  </BlankCard>
                </Stack>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 12,
                  lg: 12,
                }}
              >
                <BlankCard>
                  <CardContent sx={{ p: "30px" }}>
                    <Box display="flex" alignItems="center">
                      <Typography variant="h4" sx={{ marginLeft: 1 }}>
                        TGPA Comparison to Highest Class TGPA
                      </Typography>
                    </Box>
                  </CardContent>
                  {Pharmacy.length > 0 ? (
                    <>
                      <Chart
                        options={optionslinechartPharmacy}
                        series={serieslinechartPharmacy}
                        type="line"
                        height="250px"
                        width={"100%"}
                      />
                    </>
                  ) : (
                    <Chart
                      options={optionslinechart}
                      series={serieslinechart}
                      type="line"
                      height="250px"
                      width={"100%"}
                    />
                  )}
                </BlankCard>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 12,
                  lg: 12,
                }}
              >
                <BlankCard>
                  <CardContent sx={{ p: "30px" }}>
                    <Typography variant="h4">
                      Component Wise Performance
                    </Typography>
                  </CardContent>
                  <Chart
                    options={optionsareachart}
                    series={seriesareachart}
                    type="area"
                    height="300px"
                    width={"100%"}
                  />
                </BlankCard>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      )}
    </PageContainer>
  );
};

export default StuTGPAView;
