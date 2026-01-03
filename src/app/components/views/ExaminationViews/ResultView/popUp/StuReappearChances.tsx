"use client";
import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Stack,
  Chip,
  Card,
  CardContent,
  Divider,
  Alert,
  AlertTitle,
} from "@mui/material";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";
import {
  IconCalendar,
  IconClock,
  IconInfoCircle,
  IconSchool,
  IconAlertTriangle,
} from "@tabler/icons-react";
import { useTheme } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { getStudentReappearChances } from "@/app/actions/examination/student result/getStudentReappearChances";

interface PopupProps {
  open: boolean;
  handleClose: () => void;
  CourseCode?: string;
  CourseGrade?: string;
  courseName?: string;
}

interface ReappearTerm {
  TermID: string;
  CourseCode: string;
  Grade: string;
  ReappearTerm: string;
  ReAppear_Registration: string;
  Exams: string;
}

interface GradeDescription {
  Grade: string;
  Description: string;
}

const StuReappearChances: React.FC<PopupProps> = ({
  open,
  handleClose,
  courseName,
  CourseCode,
  CourseGrade,
}) => {
  const { data: session } = useSession();
  const theme = useTheme();
  const [reappearTerms, setReappearTerms] = useState<ReappearTerm[]>([]);
  const [gradeDescription, setGradeDescription] =
    useState<GradeDescription | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!open) return;

      try {
        setLoading(true);
        if (!session?.user?.token) throw new Error("Token is undefined");

        const splitValue = session.user.token.split("NEXT2121ANG");

        const formfields = {
          Vid: 0,
          CourseCode: CourseCode?.split("::")[0].trim(),
          Grade: CourseGrade,
        };

        console.log("Fetching reappear chances with:", formfields);

        const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);
        const res = await getStudentReappearChances(Data);
        const parseData = JSON.parse(
          decryptDataforResponse(res.ApiData, splitValue[1])
        );

        setReappearTerms(parseData.Item1 || []);
        setGradeDescription(parseData.Item2?.[0] || null);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [open, CourseCode, CourseGrade]);

  const renderDescription = () => {
    if (!gradeDescription || !gradeDescription.Description) return null;

    // Sanitize and enhance HTML styling
    const styledHtml = gradeDescription.Description.replace(
      /<b>/gi,
      '<span style="font-weight: 700; color: inherit;">'
    )
      .replace(/<\/b>/gi, "</span>")
      .replace(/<br\s*\/?>/gi, "<br/>")
      .replace(
        /<a/gi,
        '<a style="color: #1976d2; text-decoration: underline;"'
      );

    return (
      <Box
        dangerouslySetInnerHTML={{ __html: styledHtml }}
        sx={{
          "& br": {
            display: "block",
            content: '""',
            marginTop: "0.5em",
          },
          "& a": {
            color: "primary.main",
            textDecoration: "underline",
            "&:hover": {
              textDecoration: "none",
            },
          },
          fontSize: "0.875rem",
          lineHeight: 1.6,
        }}
      />
    );
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="scroll-dialog-title"
      aria-describedby="scroll-dialog-description"
      PaperProps={{
        sx: {
          width: "100%",
          maxHeight: "85vh", // ✅ shrinks when content is small
          borderRadius: 1,
          overflow: "hidden",
        },
      }}
      maxWidth="lg"
    >
      <DialogTitle
        sx={{
          textAlign: "center",
          background:
            theme.palette.mode === "dark"
              ? theme.palette.primary.dark
              : theme.palette.primary.main,
          color: "white",
          py: 2,
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          spacing={1.5}
        >
          <IconSchool size={32} />
          <Box>
            <Typography variant="h5" fontWeight="700">
              {CourseCode} :: REAPPEAR DETAILS
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>

      <DialogContent
        dividers
        sx={{
          p: 3,
          bgcolor:
            theme.palette.mode === "dark"
              ? theme.palette.background.default
              : "#f8f9fa",
        }}
      >
        <Scrollbar sx={{ height: "65vh" }}>
          {/* Reappear Terms Header */}
          {!loading && reappearTerms.length !== 0 ? (
            <>
              <Box sx={{ mb: 3, height: "100%" }}>
                <Alert
                  severity="info"
                  icon={false}
                  sx={{
                    mb: 2,
                    borderRadius: 0.5,
                    border: `1px solid ${theme.palette.info.light}`,
                    "& .MuiAlert-message": {
                      width: "100%",
                    },
                  }}
                >
                  {/* Top Row: Icon + Title on Left, Chips on Right */}
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ width: "100%" }}
                  >
                    {/* Left side */}
                    <Stack direction="row" spacing={1} alignItems="center">
                      <IconCalendar size={24} />
                      <AlertTitle
                        sx={{ fontWeight: 700, fontSize: "1.1rem", mb: 0 }}
                      >
                        Applicable Reappear Chances
                      </AlertTitle>
                    </Stack>

                    {/* Right side Chips */}
                    <Stack direction="row" spacing={1}>
                      <Chip
                        label={`Chances: ${reappearTerms.length}`}
                        sx={(theme) => ({
                          color: theme.palette.success.main,
                          bgcolor: theme.palette.success.light,
                        })}
                      />

                      {reappearTerms.length > 0 && (
                        <Chip
                          label={`Grade - ${reappearTerms[0].Grade}`}
                          sx={(theme) => ({
                            color: theme.palette.error.main,
                            bgcolor: theme.palette.error.light,
                          })}
                        />
                      )}
                    </Stack>
                  </Stack>

                  {/* Second Row: Description Below Title */}
                  {/* <Typography variant="body2" sx={{ mt: 1, ml: 0.5 }}>
                Here are the reappear term chances for the course.
              </Typography> */}
                </Alert>

                <Divider />
              </Box>
              {/* {!loading && reappearTerms.length === 0 && (
            <Box
              sx={{
                textAlign: "center",
                py: 8,
              }}
            >
              <IconAlertTriangle
                size={56}
                color={theme.palette.text.disabled}
              />
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ mt: 2, fontWeight: 600 }}
              >
                No Reappear Chances Available
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                There are currently no reappear examination terms scheduled.
              </Typography>
            </Box>
          )} */}

              {/* Reappear Terms Grid */}
              <Grid container spacing={2}>
                {reappearTerms.map((term, index) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                    <Card
                      elevation={1}
                      sx={{
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: 1,
                        bgcolor: theme.palette.background.paper,
                        p: 0,
                        height: "100%",
                      }}
                    >
                      <CardContent sx={{ p: 2 }}>
                        {/* Header Chips */}
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          sx={{ mb: 1.5 }}
                        >
                          <Chip
                            label={`Term ${term.ReappearTerm}`}
                            size="medium"
                            sx={{
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              height: 26,
                              bgcolor:
                                theme.palette.mode === "dark"
                                  ? theme.palette.primary.dark
                                  : theme.palette.primary.main,
                              color: "white",
                            }}
                          />
                        </Stack>

                        {/* Registration */}
                        <Box
                          sx={{
                            mb: 1.5,
                            p: 1.25,
                            borderRadius: 0.5,
                            bgcolor:
                              theme.palette.mode === "dark"
                                ? "rgba(76, 175, 80, 0.12)"
                                : "rgba(76, 175, 80, 0.10)",
                          }}
                        >
                          <Stack
                            direction="row"
                            spacing={1.5}
                            alignItems="center"
                          >
                            <IconCalendar
                              size={16}
                              color={theme.palette.success.dark}
                            />

                            <Box sx={{ flex: 1 }}>
                              <Typography
                                variant="caption"
                                sx={{
                                  display: "block",
                                  fontSize: "0.72rem",
                                  fontWeight: 600,
                                  color: "text.secondary",
                                }}
                              >
                                Tentative Registration
                              </Typography>

                              <Typography
                                variant="body2"
                                sx={{
                                  fontSize: "0.82rem",
                                  fontWeight: 600,
                                  color: theme.palette.success.dark,
                                  lineHeight: 1.25,
                                }}
                              >
                                {term.ReAppear_Registration}
                              </Typography>
                            </Box>
                          </Stack>
                        </Box>

                        {/* Exam Schedule */}
                        <Box
                          sx={{
                            p: 1.25,
                            borderRadius: 0.5,
                            bgcolor:
                              theme.palette.mode === "dark"
                                ? "rgba(255, 152, 0, 0.12)"
                                : "rgba(255, 152, 0, 0.10)",
                          }}
                        >
                          <Stack
                            direction="row"
                            spacing={1.5}
                            alignItems="center"
                          >
                            <IconClock
                              size={16}
                              color={theme.palette.warning.dark}
                            />

                            <Box sx={{ flex: 1 }}>
                              <Typography
                                variant="caption"
                                sx={{
                                  display: "block",
                                  fontSize: "0.72rem",
                                  fontWeight: 600,
                                  color: "text.secondary",
                                }}
                              >
                                Tentative Exam Schedule
                              </Typography>

                              <Typography
                                variant="body2"
                                sx={{
                                  fontSize: "0.82rem",
                                  fontWeight: 600,
                                  color: theme.palette.warning.dark,
                                  lineHeight: 1.25,
                                }}
                              >
                                {term.Exams}
                              </Typography>
                            </Box>
                          </Stack>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </>
          ) : null}

          <br />
          {/* Grade Description Alert */}
          {gradeDescription && (
            <>
              <Alert
                severity="info"
                icon={false}
                sx={{
                  mb: 2,
                  borderRadius: 0.5,
                  border: `1px solid ${theme.palette.info.light}`,
                  "& .MuiAlert-message": {
                    width: "100%",
                  },
                }}
              >
                <Stack direction="row" alignItems="center" spacing={1}>
                  <IconInfoCircle size={24} />
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    <AlertTitle
                      sx={{ fontWeight: 700, fontSize: "1.1rem", mb: 0 }}
                    >
                      Grade Description
                    </AlertTitle>
                    {gradeDescription.Grade && (
                      <Chip
                        label={`Grade - ${gradeDescription.Grade}`}
                        sx={(theme) => ({
                          color: theme.palette.error.main,
                          bgcolor: theme.palette.error.light,
                        })}
                      />
                    )}
                  </Box>
                </Stack>
              </Alert>
              <Box
                sx={{
                  p: 2,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: 1,
                  bgcolor: theme.palette.background.paper,
                }}
              >
                {renderDescription()}
              </Box>
            </>
          )}

          {/* No Data Message */}
        </Scrollbar>
      </DialogContent>

      <DialogActions
        sx={{
          // border: "2px solid red",
          bgcolor: theme.palette.background.paper,
          borderTop: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Button
          variant="contained"
          onClick={handleClose}
          size="small"
          sx={{
            px: 2,
            // py: ,
            borderRadius: 2,
            fontWeight: 600,
            textTransform: "none",
            fontSize: "1rem",
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default StuReappearChances;
