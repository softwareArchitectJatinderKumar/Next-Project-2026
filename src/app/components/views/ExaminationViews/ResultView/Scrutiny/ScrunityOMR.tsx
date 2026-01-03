"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Card,
  Avatar,
  Button,
  Stack,
  CardContent,
  Chip,
  Box,
  CircularProgress,
  Divider,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import CloseIcon from "@mui/icons-material/Close";
import Image from "next/image";
import BlankCard from "@/app/components/shared/BlankCard";
import {
  IconCalendarTime,
  IconChevronDown,
  IconMapPin,
  IconMedal,
  IconReport,
} from "@tabler/icons-react";
import EditNoteIcon from "@mui/icons-material/EditNote";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SchoolIcon from "@mui/icons-material/School";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { getStudentObjectiveMarkDetailAction } from "@/app/actions/examination/student result/getstuObjectivemarkdetailsAction";
import { StudentObjectiveMarks } from "@/app/api/interfaces/Examination/stuobjectivemarkinterface";
import { getStudentMarksDetailAction } from "@/app/actions/examination/student result/getstumarksdetailAction";
import {
  StudentMarksDetails,
  StudentTermId,
} from "@/app/api/interfaces/Examination/stumarksdetails";
import { getStudentTermIdAction } from "@/app/actions/examination/student result/getstudenttermidAction";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
// import Error from "../../Common/Error";
// import DataNotFound from "../../Common/DataNotFound";

const omrData = Array.from({ length: 80 }, (_, index) => ({
  qNo: index + 1,
  answerKey: ["A", "B", "C", "D"][Math.floor(Math.random() * 4)],
  studentAns: ["A", "B", "C", "D"][Math.floor(Math.random() * 4)],
  marks: Math.random() > 0.5 ? 1 : -0.25,
  discrepancy: "None",
}));

const ScrunityOMR = () => {
  const { data: session } = useSession();
  const [objectiveMarks, setobjectiveMarks] = useState<StudentObjectiveMarks[]>(
    []
  );
  const [courseCode, setCourseCode] = useState<string>();
  const [termId, setTermId] = useState<StudentTermId[]>([]);
  const [selectTermId, setSelectTermId] = useState<string>();
  const [courses, setcourses] = useState();
  const [state, setState] = useState<{
    loading: boolean;
    success: boolean;
    error: boolean | null;
  }>({
    loading: false,
    success: false,
    error: null,
  });
  const BCrumb = [
    { to: "/dashboard", title: "Home" },
    { title: "OMR Scrunity" },
  ];

  useEffect(() => {
    const fetchStudentTermId = async () => {
      try {
        setState({ loading: true, success: false, error: null });
        const res = await getStudentTermIdAction();
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptData = decryptDataforResponse(res.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptData);
        console.log("parce termid", parsedData);
        setTermId(parsedData);
        if (parsedData.length > 0) {
          setSelectTermId(parsedData[parsedData.length - 1].TermId);
          fetchData(parsedData[parsedData.length - 1].TermId);
        }
      } catch (error) {
        setState({ loading: false, success: false, error: true });
      } finally {
        setState({ loading: false, success: false, error: null });
      }
    };
    fetchStudentTermId();
  }, []);

  {
    console.log("termId raw data:", termId);
    termId.forEach((t) => console.log(`Sem: '${t.Sem}'`, Number(t.Sem)));
  }

  console.log("fetchStudentTermId", termId);

  const fetchData = async (TermId: string) => {
    try {
      const formfields = {
        Vid: 0,
        TermId: TermId || null,
        courseCode: courseCode || null,
      };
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
      // setExpanded(parseData.map((_: any, i: number) => `panel${i}`));
      console.log(parseData);
    } catch (error) {
      console.log(error);
    }
  };

  console.log("Courses data:", courses);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const formfields = {
  //         Vid: 0,
  //         TermId: termId,
  //         CourseCode: courseCode.split(":")[0],
  //         ExamType: examType,
  //       };
  //       // console.log(formfields)
  //       if (!session || !session.user || !session.user.token) {
  //         throw new window.Error("Token is undefined");
  //       }
  //       let splitValue = session.user.token.split("NEXT2121ANG");
  //       const credentialsJson = JSON.stringify(formfields);
  //       //EncrytData
  //       const { Data } = encryptData(credentialsJson, splitValue[1]);

  //       setState({ loading: true, empty: null, error: null });
  //       const res = await getStudentObjectiveMarkDetailAction(Data);
  //       // console.log(res)

  //       const decryptData = decryptDataforResponse(res.ApiData, splitValue[1]);
  //       const parseData = JSON.parse(decryptData);
  //       if (parseData && Array.isArray(parseData) && parseData.length > 0)
  //         setobjectiveMarks(parseData);
  //       else setState({ loading: false, empty: true, error: null });
  //     } catch (error) {
  //       setState({ loading: false, empty: null, error: true });
  //     } finally {
  //       setState((prev) => ({ ...prev, loading: false }));
  //     }
  //   };
  //   if (
  //     examAttendance != null &&
  //     examAttendance.trim().toLocaleLowerCase() != "absent"
  //   )
  //     fetchData();
  //   else setState({ loading: false, empty: true, error: null });
  // }, []);

  const ScrollWithArrows = ({
    id,
    children,
  }: {
    id: string;
    children: React.ReactNode;
  }) => {
    return (
      <Box sx={{ display: "flex", alignItems: "center", flex: 1, minWidth: 0 }}>
        {/* Left Arrow */}
        <IconChevronDown
          style={{
            transform: "rotate(90deg)",
            cursor: "pointer",
            marginRight: 8,
            flexShrink: 0, // ✅ don't collapse arrows
          }}
          onClick={() => {
            document
              .getElementById(id)
              ?.scrollBy({ left: -150, behavior: "smooth" });
          }}
        />

        {/* Scrollable chips */}
        <Box
          id={id}
          sx={{
            display: "flex",
            overflowX: "auto",
            whiteSpace: "nowrap",
            gap: 1,
            flex: 1,
            minWidth: 0,
            scrollBehavior: "smooth",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {children}
        </Box>

        {/* Right Arrow */}
        <IconChevronDown
          style={{
            transform: "rotate(-90deg)",
            cursor: "pointer",
            marginLeft: 8,
            flexShrink: 0, // ✅ don't collapse arrows
          }}
          onClick={() => {
            document
              .getElementById(id)
              ?.scrollBy({ left: 150, behavior: "smooth" });
          }}
        />
      </Box>
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      <Breadcrumb title="OMR Scrunity" items={BCrumb}></Breadcrumb>
      <Grid container spacing={3}>
        <Grid gap={2} size={{ xs: 12 }}>
          <Stack
            direction="row"
            alignItems="center"
            sx={{
              p: { xs: 1, sm: 1, md: 2 },
              bgcolor: "background.paper",
              borderRadius: "12px",
              boxShadow: 2,
              width: "100%",
              overflow: "hidden",
            }}
          >
            <Chip
              label="Regular"
              variant="filled"
              icon={<IconMedal size={18} />}
              sx={{
                fontSize: { xs: "0.8rem", sm: "1rem" },
                fontWeight: "bold",
                minWidth: { xs: 45, sm: 70 },
                px: { xs: 1, sm: 2 },
                bgcolor: (theme) => theme.palette.primary.light,
                color: (theme) => theme.palette.primary.main,
                flexShrink: 0,
              }}
            />

            <Divider
              orientation="vertical"
              flexItem
              sx={{
                height: { xs: 20, sm: 30 },
                mx: { xs: 0.5, sm: 1 },
                display: { xs: "none", sm: "block" },
              }}
            />

            {/* Scroll wrapper with arrows */}
            <Box sx={{ display: "flex", alignItems: "center", flex: 1 }}>
              {/* Left Arrow */}
              <IconChevronDown
                style={{
                  transform: "rotate(90deg)",
                  cursor: "pointer",
                  marginRight: 8,
                }}
                onClick={() => {
                  document
                    .getElementById("regular-scroll")
                    ?.scrollBy({ left: -150, behavior: "smooth" });
                }}
              />

              {/* Scrollable Chips */}
              <Box
                id="regular-scroll"
                sx={{
                  display: "flex",
                  overflowX: "auto",
                  whiteSpace: "nowrap",
                  gap: 1,
                  flex: 1,
                  "&::-webkit-scrollbar": { display: "none" },
                }}
              >
                {termId
                  // ✅ Dynamically filter all numeric semesters (1,2,3,...)
                  .filter((semester) => {
                    const semNum = Number(semester.Sem);
                    return !isNaN(semNum) && semNum > 0; // no upper limit
                  })
                  // Sort by semester number just in case
                  .sort((a, b) => Number(a.Sem) - Number(b.Sem))
                  .map((Semester, index) => (
                    <Chip
                      key={index}
                      label={`Sem ${Semester.Sem}`}
                      variant="filled"
                      icon={<IconMedal size={18} />}
                      onClick={() => {
                        fetchData(Semester.TermId);
                        setSelectTermId(Semester.TermId);
                      }}
                      sx={(theme) => ({
                        fontSize: { xs: "0.8rem", sm: "1rem" },
                        fontWeight: "bold",
                        minWidth: { xs: 45, sm: 70 },
                        px: { xs: 1, sm: 2 },
                        flexShrink: 0,
                        bgcolor:
                          selectTermId === Semester.TermId
                            ? theme.palette.primary.light
                            : theme.palette.secondary.light,
                        color:
                          selectTermId === Semester.TermId
                            ? theme.palette.primary.main
                            : theme.palette.secondary.main,
                      })}
                    />
                  ))}
              </Box>

              {/* Right Arrow */}
              <IconChevronDown
                style={{
                  transform: "rotate(-90deg)",
                  cursor: "pointer",
                  marginLeft: 8,
                }}
                onClick={() => {
                  document
                    .getElementById("regular-scroll")
                    ?.scrollBy({ left: 150, behavior: "smooth" });
                }}
              />
            </Box>
          </Stack>
        </Grid>
        {/* Reappear / imporvement chips */}
        <Grid container spacing={2}>
          {termId.some(
            (t) => isNaN(Number(t.TermId.slice(-1))) && !t.TermId.endsWith("R") // not ending with R
          ) && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack
                direction="row"
                alignItems="center"
                sx={{
                  p: { xs: 1, sm: 1, md: 2 },
                  bgcolor: "background.paper",
                  borderRadius: "12px",
                  boxShadow: 2,
                  width: "100%",
                  overflow: "hidden",
                }}
              >
                <Chip
                  label="Reappear/Improvement"
                  variant="filled"
                  icon={<IconMedal size={18} />}
                  sx={(theme) => ({
                    fontSize: { xs: "0.8rem", sm: "1rem" },
                    fontWeight: "bold",
                    minWidth: { xs: 45, sm: 70 },
                    px: { xs: 1, sm: 2 },
                    bgcolor: theme.palette.primary.light,
                    color: theme.palette.primary.main,
                    flexShrink: 0,
                  })}
                />

                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    height: { xs: 20, sm: 30 },
                    mx: { xs: 0.5, sm: 1 },
                    display: { xs: "none", sm: "block" },
                  }}
                />

                <ScrollWithArrows id="reappear-scroll">
                  {termId
                    .filter(
                      (t) =>
                        isNaN(Number(t.TermId.slice(-1))) &&
                        !t.TermId.endsWith("R")
                    )
                    .map((termid, index) => (
                      <Chip
                        key={index}
                        label={termid.TermId}
                        variant="filled"
                        icon={<IconMedal size={18} />}
                        onClick={() => {
                          fetchData(termid.TermId);
                          setSelectTermId(termid.TermId);
                        }}
                        sx={(theme) => ({
                          fontSize: { xs: "0.8rem", sm: "1rem" },
                          fontWeight: "bold",
                          minWidth: { xs: 45, sm: 70 },
                          px: { xs: 1, sm: 2 },
                          flexShrink: 0,
                          bgcolor:
                            selectTermId === termid.TermId
                              ? theme.palette.primary.light
                              : theme.palette.secondary.light,
                          color:
                            selectTermId === termid.TermId
                              ? theme.palette.primary.main
                              : theme.palette.secondary.main,
                        })}
                      />
                    ))}
                </ScrollWithArrows>
              </Stack>
            </Grid>
          )}

          {/* RPL */}
          {termId.some((t) => t.TermId.endsWith("R")) && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack
                direction="row"
                alignItems="center"
                sx={{
                  p: { xs: 1, sm: 1, md: 2 },
                  bgcolor: "background.paper",
                  borderRadius: "12px",
                  boxShadow: 2,
                  width: "100%",
                  overflow: "hidden",
                }}
              >
                <Chip
                  label="RPL"
                  variant="filled"
                  icon={<IconMedal size={18} />}
                  sx={(theme) => ({
                    fontSize: { xs: "0.8rem", sm: "1rem" },
                    fontWeight: "bold",
                    minWidth: { xs: 45, sm: 70 },
                    px: { xs: 1, sm: 2 },
                    bgcolor: theme.palette.primary.light,
                    color: theme.palette.primary.main,
                    flexShrink: 0,
                  })}
                />

                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    height: { xs: 20, sm: 30 },
                    mx: { xs: 0.5, sm: 1 },
                    display: { xs: "none", sm: "block" },
                  }}
                />

                <ScrollWithArrows id="rpl-scroll">
                  {termId
                    .filter((t) => t.TermId.endsWith("R"))
                    .map((termid, index) => (
                      <Chip
                        key={index}
                        label={termid.TermId}
                        variant="filled"
                        icon={<IconMedal size={18} />}
                        onClick={() => {
                          fetchData(termid.TermId);
                          setSelectTermId(termid.TermId);
                        }}
                        sx={(theme) => ({
                          fontSize: { xs: "0.8rem", sm: "1rem" },
                          fontWeight: "bold",
                          minWidth: { xs: 45, sm: 70 },
                          px: { xs: 1, sm: 2 },
                          flexShrink: 0,
                          bgcolor:
                            selectTermId === termid.TermId
                              ? theme.palette.primary.light
                              : theme.palette.secondary.light,
                          color:
                            selectTermId === termid.TermId
                              ? theme.palette.primary.main
                              : theme.palette.secondary.main,
                        })}
                      />
                    ))}
                </ScrollWithArrows>
              </Stack>
            </Grid>
          )}
        </Grid>
      </Grid>
      <br />
      {/* Top Info Section */}
      <Grid container spacing={2} alignItems="flex-start">
        {/* Left Card */}
        <Grid size={{ xs: 12, md: 4 }}>
          <BlankCard>
            <CardContent sx={{ p: 2, display: "flex", alignItems: "center" }}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                alignItems="center"
                justifyContent="space-between"
                sx={{ width: "100%", flexWrap: "wrap" }}
              >
                <Avatar
                  sx={{
                    bgcolor: "secondary.light",
                    color: "secondary.main",
                    width: 40,
                    height: 40,
                  }}
                >
                  <SchoolIcon sx={{ fontSize: 18 }} />
                </Avatar>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  alignItems="center"
                  spacing={2}
                  sx={{
                    flex: 1,
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    width: "100%",
                    flexWrap: "wrap",
                  }}
                >
                  <Typography
                    variant="h6"
                    fontWeight={600}
                    noWrap
                    sx={{ fontSize: { xs: "0.875rem", sm: "1rem" } }}
                  >
                    {/* {courseCode} */}
                  </Typography>
                </Stack>
              </Stack>
            </CardContent>
          </BlankCard>
        </Grid>

        {/* Right Card */}
        <Grid size={{ xs: 12, md: 8 }}>
          <BlankCard>
            <CardContent sx={{ p: 2, display: "flex", alignItems: "center" }}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                alignItems="center"
                justifyContent="space-between"
                sx={{ width: "100%", flexWrap: "wrap" }}
              >
                <Avatar
                  sx={{
                    bgcolor: "secondary.light",
                    color: "secondary.main",
                    width: 40,
                    height: 40,
                  }}
                >
                  <EditNoteIcon sx={{ fontSize: 18 }} />
                </Avatar>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  alignItems="center"
                  spacing={2}
                  sx={{
                    flex: 1,
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    width: "100%",
                    flexWrap: "wrap",
                  }}
                >
                  <Typography variant="subtitle1" fontWeight={600} noWrap>
                    Objective End Term
                  </Typography>

                  <Stack direction="row" alignItems="center" spacing={0.5}>
                    <IconCalendarTime style={{ fontSize: 18 }} />
                    <Typography variant="body2">02-Dec-2024</Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={0.5}>
                    <IconReport style={{ fontSize: 18 }} />
                    <Typography variant="body2">15.00-18.00</Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={0.5}>
                    <IconMapPin style={{ fontSize: 18 }} />
                    {/* <Typography variant="body2">{roomNo}</Typography> */}
                  </Stack>
                </Stack>

                <Chip
                  // label={examAttendance}
                  size="small"
                  icon={
                    <CheckCircleIcon
                      style={{ fontSize: 16, color: "#2e7d32" }}
                    />
                  }
                  sx={{
                    bgcolor: "#e8f5e9",
                    color: "#388e3c",
                    fontWeight: 600,
                    borderRadius: "12px",
                    fontSize: { xs: "12px", sm: "13px" },
                    px: { xs: 1.5, sm: 2 },
                    py: 0.5,
                    height: { xs: 28, sm: 30 },
                    mt: { xs: 1, sm: 0 },
                  }}
                />
              </Stack>
            </CardContent>
          </BlankCard>
        </Grid>
      </Grid>

      {/* Content Section */}
      <Box mt={3}>
        {state?.loading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "60vh",
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={2} alignItems="flex-start">
            {/* Left Image */}
            <Grid size={{ xs: 12, md: 5 }} textAlign="center">
              <Zoom>
                <Image
                  src="/images/OMR/RSheet_0177_2524251018081.jpg"
                  alt="OMR Sheet"
                  width={500}
                  height={700}
                  style={{
                    borderRadius: "8px",
                    maxWidth: "100%",
                    maxHeight: "600px",
                  }}
                />
              </Zoom>
            </Grid>

            {/* Right Objective Marks */}
            <Grid size={{ xs: 12, md: 7 }}>
              <Scrollbar
                sx={{
                  maxHeight: "600px",
                  overflowY: "auto",
                  paddingRight: "8px",
                }}
              >
                <Grid container spacing={2}>
                  {objectiveMarks.map((row: any) => (
                    <Grid size={{ xs: 12 }} key={row.QNo}>
                      <Card
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          p: 1.5,
                          borderRadius: "12px",
                          boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
                        }}
                      >
                        <Avatar
                          sx={{
                            bgcolor:
                              row.Answer === row.StudentAns
                                ? "success.main"
                                : "error.main",
                          }}
                        >
                          <Typography
                            variant="caption"
                            sx={{ fontSize: "14px", fontWeight: "bold" }}
                          >
                            Q.
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{ fontSize: "16px", fontWeight: "bold" }}
                          >
                            {row.QNo}
                          </Typography>
                        </Avatar>

                        <Stack sx={{ flex: 1, mx: 2 }}>
                          <Typography variant="body1" fontWeight={600}>
                            Answer: {row.StudentAns}{" "}
                            {row.Answer === row.StudentAns ? "✔️" : "❌"}
                          </Typography>
                          <Typography variant="body2" color="gray">
                            Correct: {row.Answer}
                          </Typography>
                        </Stack>
                        <Button
                          variant="contained"
                          sx={{
                            backgroundColor:
                              row.marks > 0 ? "success.main" : "error.main",
                            color: "white",
                            borderRadius: "20px",
                            px: 2,
                          }}
                        >
                          {row.marks > 0 ? `+${row.marks}` : row.marks}
                        </Button>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Scrollbar>
            </Grid>
          </Grid>
        )}
      </Box>
    </Box>
  );
};

export default ScrunityOMR;
