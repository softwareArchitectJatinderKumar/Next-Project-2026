import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Accordion,
  AccordionSummary,
  Box,
  Avatar,
  Typography,
  AccordionDetails,
  Stack,
  Chip,
  Skeleton,
  CircularProgress,
} from "@mui/material";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import {
  IconChevronDown,
  IconReportAnalytics,
  IconStar,
} from "@tabler/icons-react";
import { useTheme } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import { StudentMarksDetails } from "@/app/api/interfaces/Examination/stumarksdetails";
import { getStudentMarksDetailAction } from "@/app/actions/examination/student result/getstumarksdetailAction";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { IconStarOff } from "@tabler/icons-react";
interface PopupProps {
  open: boolean;
  handleClose: () => void;
  title: string;
  termId: any;
  termCount?: number;
}

const StuGradeInfoPopUp: React.FC<PopupProps> = ({
  open,
  handleClose,
  title,
  termCount,
}) => {
  const descriptionElementRef = React.useRef<HTMLDivElement>(null);
  const { data: session } = useSession();
  const theme = useTheme();
  const primary = theme.palette.secondary.main;
  const primarylight = theme.palette.secondary.light;
  const [coursesGrouped, setCoursesGrouped] = useState<
    {
      CourseCode: string;
      CourseName: string;
      Terms: StudentMarksDetails[];
    }[]
  >([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  console.log("termCount in popup:", termCount);

  const [expanded, setExpanded] = useState<string[]>([]);

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded((prev) =>
        isExpanded ? [...prev, panel] : prev.filter((p) => p !== panel)
      );
    };

  const CourseCode = title.split(":")[0].trim();

  console.log("CourseCode filter:", CourseCode);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!session?.user?.token) throw new Error("Token is undefined");
        setLoadingCourses(true);
        const splitValue = session.user.token.split("NEXT2121ANG");

        const formfields = {
          Vid: 0,
          title: title.split(":")[0].trim(),
        };

        const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);
        const res = await getStudentMarksDetailAction(Data);
        const parseData: StudentMarksDetails[] = JSON.parse(
          decryptDataforResponse(res.ApiData, splitValue[1])
        );

        // Filter only for the CourseCode passed in title
        const targetCourseCode = title.split(":")[0].trim();
        const filteredData = parseData.filter(
          (item) => item.CourseCode === targetCourseCode
        );

        console.log("Fetched Marks Details:", filteredData);
        if (filteredData.length === 0) {
          setCoursesGrouped([]);
          setExpanded([]);
          return;
        }

        // Group by CourseCode (only one course, but still structured for consistency)
        const groupedArray = [
          {
            CourseCode: targetCourseCode,
            CourseName: filteredData[0]?.CourseName || "",
            Terms: filteredData,
          },
        ];

        setCoursesGrouped(groupedArray);
        setExpanded(["panel0"]); 
      } catch (error) {
        console.log(error);
      } finally {
        setLoadingCourses(false); 
      }
      
    };
   if (open) {
    fetchData();
  }
  }, [session, title, open]);

  React.useEffect(() => {
    if (open) {
      descriptionElementRef.current?.focus();
    }
  }, [open]);

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="scroll-dialog-title"
      aria-describedby="scroll-dialog-description"
      PaperProps={{ sx: { width: "100%", maxHeight: "100vh", maxWidth: "lg" } }}
    >
      <DialogTitle sx={{ textAlign: "center" }}>{title}</DialogTitle>
      <DialogContent dividers>
        {loadingCourses ? (
          // ✅ Skeleton while loading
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
        ) : coursesGrouped.length > 0 ? (
          // ✅ Real data
          <Scrollbar sx={{ maxHeight: "100vh" }}>
            {coursesGrouped.map((course, index) => (
              <Accordion key={index}>
                <Accordion
                  key={index}
                  expanded={expanded.includes(`panel${index}`)}
                  onChange={handleChange(`panel${index}`)}
                >
                  <AccordionSummary
                    expandIcon={<IconChevronDown />}
                    aria-controls={`panel${index}-content`}
                    id={`panel${index}-header`}
                    sx={{
                      flexDirection: "row-reverse",
                      display: "flex",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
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
                        {course.CourseCode} :: {course.CourseName}
                      </Typography>
                    </Box>
                  </AccordionSummary>

                  <AccordionDetails>
                    {course.Terms.map((term, i) => (
                      <Box key={i} sx={{ mb: 2 }}>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {/^\d+$/.test(String(term.TermId))
                            ? `Term ${termCount}: ${term.TermId}`
                            : `Term: ${term.TermId}`}

                          {term.IsImproved && (
                            <Chip
                              label={term.IsImproved}
                              icon={<IconStarOff width={20} />}
                              sx={{
                                bgcolor: primarylight,
                                color: primary,
                                fontSize: "1rem",
                                fontWeight: "bold",
                                ml: 1,
                              }}
                            />
                          )}
                        </Typography>
                        <Grid container spacing={2} mt={0.5}>
                          {term.Assessment.map((stat, j) => (
                            <Grid sx={{ sm: 6, md: 3, xs: 12, lg: 3 }} key={j}>
                              <Stack
                                direction="row"
                                alignItems="center"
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
                                    {stat.ExamTypeDesc === "Attendance Marks"
                                      ? "Attendance"
                                      : stat.ExamTypeDesc}
                                  </Typography>
                                  <Typography
                                    variant="body2"
                                    color="textSecondary"
                                  >
                                    Marks Obtained:{" "}
                                    <strong>{stat.MarksObt}</strong> /{" "}
                                    {stat.MaxMarks}
                                  </Typography>
                                  <Typography
                                    variant="body2"
                                    color="textSecondary"
                                  >
                                    Weighted Marks:{" "}
                                    <strong>{stat.WMarksObt}</strong> /{" "}
                                    {stat.wMaxMarks}
                                  </Typography>
                                </Box>
                              </Stack>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>
                    ))}
                  </AccordionDetails>
                </Accordion>
                {/* your existing code */}
              </Accordion>
            ))}
          </Scrollbar>
        ) : (
          // ✅ Truly empty state (shown ONLY after loading)
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "70px",
              gap: 2,
            }}
          >
            <Typography variant="h6" color="text.secondary">
              No Data Available
            </Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions>
        <Button color="primary" onClick={handleClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default StuGradeInfoPopUp;
