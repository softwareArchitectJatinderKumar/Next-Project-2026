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
  CourseCode: string;
  termId: any;
  courseName?: string;
  termCount?: number;
}

const StuRplGradeInfoPopUp: React.FC<PopupProps> = ({
  open,
  handleClose,
  CourseCode,
  termId,
  courseName, // RPl for Course Name
  termCount,
}) => {
  const descriptionElementRef = React.useRef<HTMLDivElement>(null);
  const { data: session } = useSession();
  const theme = useTheme();
  const primary = theme.palette.secondary.main;
  const primarylight = theme.palette.secondary.light;
  const [courses, setcourses] = useState<StudentMarksDetails[]>([]);

  //controlled accodion
  // controlled accodion
  const [expanded, setExpanded] = useState<string[]>(
    courses.map((_, i) => `panel${i}`)
  );
  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded((prevExpanded) =>
        isExpanded
          ? [...prevExpanded, panel]
          : prevExpanded.filter((p) => p !== panel)
      );
    };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const formfields = {
          Vid: 0,
          CourseCode: CourseCode,
          //   TermId: termId, // ✅ get all terms, not just one
        };

        if (!session || !session.user || !session.user.token) {
          throw new window.Error("Token is undefined");
        }

        let splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const res = await getStudentMarksDetailAction(Data);

        const parseData = JSON.parse(
          decryptDataforResponse(res.ApiData, splitValue[1])
        );

        // ✅ filter by BOTH CourseCode + CourseName
        const filtered = parseData.filter(
          (c: any) =>
            c.CourseCode.trim() === CourseCode.trim() &&
            c.CourseName.trim().toLowerCase() ===
              courseName?.trim().toLowerCase()
        );

        console.log("Filtered Data:", filtered);
        setcourses(filtered);
        setExpanded(filtered.map((_: any, i: number) => `panel${i}`));
        console.log("All terms for same courseCode+courseName:", filtered);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [CourseCode, courseName, session]);

  React.useEffect(() => {
    if (open) {
      const { current: descriptionElement } = descriptionElementRef;
      if (descriptionElement !== null) {
        descriptionElement.focus();
      }
    }
  }, [open]);

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="scroll-dialog-title"
      aria-describedby="scroll-dialog-description"
      PaperProps={{ sx: { width: "100%" } }}
      maxWidth="lg"
    >
      <DialogTitle sx={{ textAlign: "center" }}>
        {CourseCode} :: {courseName}
      </DialogTitle>

      <DialogContent dividers>
        <Scrollbar sx={{ maxHeight: "100vh" }}>
          {courses.map((course, index) => (
            <Accordion
              key={index}
              expanded={expanded.includes(`panel${index}`)}
              onChange={handleChange(`panel${index}`)}
            >
              {/* ==== Accordion Header ==== */}
              <AccordionSummary
                expandIcon={<IconChevronDown />}
                aria-controls="panel-content"
                id={`panel-header-${index}`}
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
                          ? theme.palette.background.paper
                          : "#fff",
                      color:
                        theme.palette.mode === "dark"
                          ? theme.palette.primary.light
                          : theme.palette.primary.main,
                      width: 36,
                      height: 36,
                      fontSize: "1rem",
                      boxShadow: theme.shadows[2],
                    })}
                  >
                    📚
                  </Avatar>

                  <Typography variant="h6" fontWeight="bold">
                    {course.CourseCode} :: {course.CourseName}
                  </Typography>
                </Box>
              </AccordionSummary>

              {/* ==== Accordion Content ==== */}
              <AccordionDetails>
                <Grid container spacing={2}>
                  {course.Assessment.map((stat, i) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                      {/* Term + Improved CHIP line */}
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          width: "100%",
                          mb: 1,
                          pb: 0.5,
                        }}
                      >
                        <Typography variant="subtitle1" fontWeight="bold">
                          {/^\d+$/.test(String(course.TermId))
                            ? `Term ${termCount}: ${course.TermId}`
                            : `Term: ${course.TermId}`}
                        </Typography>

                        {course.IsImproved && course.IsImproved !== "" && (
                          <Chip
                            label={course.IsImproved}
                            icon={<IconStarOff width={20} />}
                            sx={{
                              bgcolor: primarylight,
                              color: primary,
                              fontSize: "0.85rem",
                              fontWeight: "bold",
                              height: 32,
                              "& .MuiChip-label": {
                                px: 1.5,
                              },
                            }}
                          />
                        )}
                      </Box>

                      {/* Marks Item */}
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar
                          variant="rounded"
                          sx={(theme) => ({
                            bgcolor:
                              theme.palette.mode === "dark"
                                ? theme.palette.background.paper
                                : "#E3F2FD",
                            color:
                              theme.palette.mode === "dark"
                                ? theme.palette.primary.main
                                : "#1976D2",
                            width: 40,
                            height: 40,
                            mt: "4px",
                          })}
                        >
                          <IconReportAnalytics width={25} />
                        </Avatar>

                        <Box>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {stat.ExamTypeDesc === "Attendance Marks"
                              ? "Attendance"
                              : stat.ExamTypeDesc}
                          </Typography>

                          <Typography variant="body2" color="text.secondary">
                            Marks Obtained: <strong>{stat.MarksObt}</strong> /{" "}
                            {stat.MaxMarks}
                          </Typography>

                          <Typography variant="body2" color="text.secondary">
                            Weighted Marks: <strong>{stat.WMarksObt}</strong> /{" "}
                            {stat.wMaxMarks}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          ))}
        </Scrollbar>
      </DialogContent>

      <DialogActions>
        <Button color="primary" onClick={handleClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};
export default StuRplGradeInfoPopUp;
