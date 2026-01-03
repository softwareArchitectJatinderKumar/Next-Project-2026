"use client";
import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  TextField,
  Modal,
  Snackbar,
  Paper,
  Divider,
  Container,
  List,
  ListItem,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Avatar,
  Chip,
  IconButton,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
  alpha,
} from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import Rating from "@mui/material/Rating";
import { styled } from "@mui/material/styles";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";
import SentimentSatisfiedIcon from "@mui/icons-material/SentimentSatisfied";
import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAltOutlined";
import SentimentVerySatisfiedIcon from "@mui/icons-material/SentimentVerySatisfied";
import Tooltip from "@mui/material/Tooltip";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import HistoryIcon from "@mui/icons-material/History";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CloseIcon from "@mui/icons-material/Close";
import CommentIcon from "@mui/icons-material/Comment";
import FeedbackIcon from "@mui/icons-material/Feedback";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

// Custom styled components
const StyledRating = styled(Rating)(({ theme }) => ({
  "& .MuiRating-iconEmpty": {
    color: alpha(theme.palette.text.secondary, 0.4),
  },
  "& .MuiRating-icon": {
    pointerEvents: "auto",
    transition: "transform 0.2s ease-in-out",
    "&:hover": {
      transform: "scale(1.2)",
    },
  },
}));

const MeetingCard = styled(Card)(({ theme }) => ({
  transition: "transform 0.2s, box-shadow 0.3s",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: theme.shadows[8],
  },
  marginBottom: theme.spacing(2),
  borderRadius: (theme.shape.borderRadius as number) * 2,
  overflow: "visible",
}));

const customIcons = {
  1: {
    icon: <SentimentVeryDissatisfiedIcon color="error" />,
    label: "Very Dissatisfied",
  },
  2: {
    icon: <SentimentDissatisfiedIcon color="error" />,
    label: "Dissatisfied",
  },
  3: { icon: <SentimentSatisfiedIcon color="warning" />, label: "Neutral" },
  4: {
    icon: <SentimentSatisfiedAltIcon color="success" />,
    label: "Satisfied",
  },
  5: {
    icon: <SentimentVerySatisfiedIcon color="success" />,
    label: "Very Satisfied",
  },
};

const meetingData = {
  Pending: [
    {
      meetingId: 301110,
      Date: "21-09-2023",
      Remarks: "Allocation on 2023-08-10...",
      AttendanceStatus: "P",
      StudentRating: null,
      StudentFeedback: null,
      Mentor: "Kawaljeet Kaur :: 30432",
    },
    {
      meetingId: 315882,
      Date: "16-10-2023",
      Remarks: "Allocation on 2023-08-10...",
      AttendanceStatus: "P",
      StudentRating: null,
      StudentFeedback: null,
      Mentor: "Kawaljeet Kaur :: 30432",
    },
    {
      meetingId: 346454,
      Date: "24-11-2023",
      Remarks:
        "Allocation on 2023-08-10 (Balancing Done on 31-08-2023) Old Mentor: 30432, Old Mentor: 31463. Change Criteria to Appointment from <5 CGPA. Appointment Balancing on 13-08-2024",
      AttendanceStatus: "P",
      StudentRating: null,
      StudentFeedback: null,
      Mentor: "Kawaljeet Kaur :: 30432",
    },
  ],
  Completed: [
    {
      meetingId: 367377,
      Date: "17-02-2024",
      Remarks: "Allocation on 2023-08-10...",
      AttendanceStatus: "P",
      StudentRating: 3,
      StudentFeedback: "It was an average mentor meeting.",
      Mentor: "Dr. Heena Khanna :: 31463",
    },
    {
      meetingId: 390556,
      Date: "15-03-2024",
      Remarks: "Allocation on 2023-08-10...",
      AttendanceStatus: "P",
      StudentRating: 1,
      StudentFeedback: "Not good",
      Mentor: "Dr. Heena Khanna :: 31463",
    },
    {
      meetingId: 400416,
      Date: "08-04-2024",
      Remarks:
        "Allocation on 2023-08-10 (Balancing Done on 31-08-2023) Old Mentor: 30432, Old Mentor: 31463. Change Criteria to Appointment from <5 CGPA. Appointment Balancing on 13-08-2024",
      AttendanceStatus: "P",
      StudentRating: 2,
      StudentFeedback: "Meetings are not scheduled on time.",
      Mentor: "Dr. Heena Khanna :: 31463",
    },
  ],
};

interface MeetingType {
  meetingId: number;
  Date: string;
  Remarks: string;
  AttendanceStatus: string;
  StudentRating: number | null;
  StudentFeedback: string | null;
  Mentor: string;
}


const BCrumb = [
    {
      to: "/dashboard",
      title: "Home",
      icon: "ic:baseline-home"
      
    },
    {
      title: "Mentor Feedback",
    },
  ];
  

const MentorFeedback = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [ratings, setRatings] = useState<{ [key: number]: number }>({});
  const [pendingMeetings, setPendingMeetings] = useState(meetingData.Pending);
  const [history, setHistory] = useState(meetingData.Completed);
  const [feedback, setFeedback] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [openHistory, setOpenHistory] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState<MeetingType | null>(
    null
  );
  const [showAllPending, setShowAllPending] = useState(false);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<number | null>(
    null
  );

  const handleRatingChange = (meeting: MeetingType, newValue: number) => {
    if (meeting) {
      setRatings((prev) => ({ ...prev, [meeting.meetingId]: newValue }));
      setSelectedMeeting(meeting);
    }

    if (newValue < 3) {
      setOpenModal(true);
    } else {
      saveToHistory(meeting, newValue, "");
      setOpenSnackbar(true);
    }
  };

  const saveToHistory = (
    meeting: MeetingType,
    rating: number,
    feedbackText: string
  ) => {
    const updatedMeeting = {
      ...meeting,
      StudentRating: rating,
      StudentFeedback: feedbackText || "No feedback provided",
    };

    setHistory((prev) => [...prev, updatedMeeting]);
    setPendingMeetings((prev) =>
      prev.filter((m) => m.meetingId !== meeting.meetingId)
    );
  };

  const handleSubmit = () => {
    if (selectedMeeting) {
      saveToHistory(
        selectedMeeting as MeetingType,
        ratings[selectedMeeting.meetingId] as number,
        feedback
      );
    }
    setFeedback("");
    setOpenSnackbar(true);
    setOpenModal(false);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const formatDate = (dateStr: string) => {
    const [day, month, year] = dateStr.split("-");
    return `${day} ${getMonthName(parseInt(month))} ${year}`;
  };

  const getMonthName = (month: number) => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return months[month - 1];
  };

  const toggleHistoryItem = (index: number) => {
    setSelectedHistoryItem(selectedHistoryItem === index ? null : index);
  };

  return (
    <Box>
        <Breadcrumb title="Mentor Feedback" items={BCrumb}  titleIcon="hugeicons:mentor"/>
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 4 },
          mt: 2,
          borderRadius: 3,
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
          background: (theme) =>
            `linear-gradient(145deg, ${
              theme.palette.background.paper
            } 0%, ${alpha(theme.palette.primary.light, 0.05)} 100%)`,
          border: "1px solid",
          borderColor: (theme) => alpha(theme.palette.primary.main, 0.1),
          overflow: "hidden",
          position: "relative",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <FeedbackIcon
              color="primary"
              sx={{
                fontSize: 32,
                mr: 1.5,
                background: (theme) => alpha(theme.palette.primary.main, 0.1),
                padding: 1,
                borderRadius: "50%",
              }}
            />
            <Typography
              variant="h5"
              color="primary"
              sx={{
                fontWeight: 600,
                textAlign: { xs: "center", sm: "left" },
                letterSpacing: "-0.5px",
              }}
            >
              Mentor Feedback Portal
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="primary"
            startIcon={<HistoryIcon />}
            sx={{
              borderRadius: 2,
              width: { xs: "100%", sm: "auto" },
              boxShadow: 2,
              textTransform: "none",
              px: 2,
            }}
            onClick={() => setOpenHistory(true)}
          >
            View History ({history.length})
          </Button>
        </Box>

        <Divider sx={{ mb: 3, opacity: 0.6 }} />

        <Typography
          variant="body1"
          color="textSecondary"
          sx={{ mb: 3, fontWeight: 500 }}
        >
          {pendingMeetings.length > 0
            ? "Please rate your experience with your mentor meetings:"
            : "All meetings have been rated. Check the history to see your previous feedback."}
        </Typography>

        {(showAllPending ? pendingMeetings : pendingMeetings.slice(0, 1)).map(
          (meeting) => (
            <MeetingCard key={meeting.meetingId}>
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                <Grid container spacing={2} alignItems="center">
                  <Grid size = {{xs:12, sm: 7}}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Avatar
                        sx={{
                          bgcolor: (theme) =>
                            alpha(theme.palette.primary.main, 0.8),
                          color: "white",
                          mr: 2,
                          width: 48,
                          height: 48,
                          boxShadow: 2,
                        }}
                      >
                        {getInitials(meeting.Mentor.split("::")[0].trim())}
                      </Avatar>
                      <Box>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 600, mb: 0.5 }}
                        >
                          {meeting.Mentor.split("::")[0].trim()}
                        </Typography>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            color: "text.secondary",
                          }}
                        >
                          <CalendarTodayIcon sx={{ fontSize: 16, mr: 0.5 }} />
                          <Typography variant="body2">
                            {formatDate(meeting.Date)}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid size= {{xs: 12, sm: 5}}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: { xs: "center", sm: "flex-end" },
                        alignItems: "center",
                        mt: { xs: 1, sm: 0 },
                      }}
                    >
                      <StyledRating
                        name={`rating-${meeting.meetingId}`}
                        size={isMobile ? "medium" : "large"}
                        IconContainerComponent={({ value, ...props }) => {
                          const iconData =
                            customIcons[value as keyof typeof customIcons];
                          return (
                            <Tooltip
                              title={iconData.label}
                              placement="top"
                              arrow
                            >
                              <Box
                                component="span"
                                {...props}
                                sx={{
                                  display: "inline-block",
                                  pointerEvents: "auto",
                                  mx: 0.5,
                                }}
                              >
                                {iconData.icon}
                              </Box>
                            </Tooltip>
                          );
                        }}
                        getLabelText={(value) =>
                          customIcons[value as keyof typeof customIcons]?.label
                        }
                        value={ratings[meeting.meetingId] ?? null}
                        onChange={(event, newValue) =>
                          newValue !== null &&
                          handleRatingChange(meeting, newValue)
                        }
                      />
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </MeetingCard>
          )
        )}

        {pendingMeetings.length > 1 && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <Button
              variant="outlined"
              color="primary"
              sx={{
                borderRadius: 2,
                textTransform: "none",
                px: 3,
              }}
              endIcon={
                showAllPending ? (
                  <KeyboardArrowUpIcon />
                ) : (
                  <KeyboardArrowDownIcon />
                )
              }
              onClick={() => setShowAllPending(!showAllPending)}
            >
              {showAllPending
                ? "Show Less"
                : `Show All (${pendingMeetings.length})`}
            </Button>
          </Box>
        )}

        {pendingMeetings.length === 0 && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              py: 4,
              opacity: 0.7,
            }}
          >
            <CheckCircleIcon color="success" sx={{ fontSize: 64, mb: 2 }} />
            <Typography variant="h6">All Meetings Rated</Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
              You have provided feedback for all your mentor meetings
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Feedback Modal */}
      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <Paper
          sx={{
            p: 3,
            borderRadius: 3,
            boxShadow: 24,
            width: "90%",
            maxWidth: 450,
            outline: "none",
            position: "relative",
            mx: 2,
          }}
        >
          <IconButton
            sx={{ position: "absolute", right: 8, top: 8 }}
            onClick={() => setOpenModal(false)}
          >
            <CloseIcon />
          </IconButton>

          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <CommentIcon color="primary" sx={{ mr: 1 }} />
            <Typography variant="h6" fontWeight={600}>
              Share Your Feedback
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            We noticed you rated this meeting lower than expected. Please share
            what could be improved:
          </Typography>

          <TextField
            label="Your Feedback"
            variant="outlined"
            fullWidth
            multiline
            rows={4}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            sx={{
              mb: 3,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
            placeholder="Please share your thoughts about the meeting..."
          />

          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
            <Button
              variant="outlined"
              onClick={() => setOpenModal(false)}
              sx={{ borderRadius: 2, textTransform: "none" }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              disabled={feedback.trim() === ""}
              sx={{ borderRadius: 2, textTransform: "none" }}
            >
              Submit Feedback
            </Button>
          </Box>
        </Paper>
      </Modal>

      {/* History Dialog */}
      <Dialog
        open={openHistory}
        onClose={() => setOpenHistory(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: "hidden",
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid",
            borderColor: "divider",
            py: 2,
            px: 3,
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <HistoryIcon color="primary" sx={{ mr: 1.5 }} />
            <Typography variant="h6" fontWeight={600}>
              Feedback History
            </Typography>
          </Box>
          <IconButton onClick={() => setOpenHistory(false)} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 0 }}>
          <List disablePadding>
            {history.length === 0 ? (
              <Box sx={{ p: 4, textAlign: "center" }}>
                <Typography color="text.secondary">
                  No feedback history available yet
                </Typography>
              </Box>
            ) : (
              history.map((entry, index) => (
                <React.Fragment key={index}>
                  <ListItem
                    // button
                    onClick={() => toggleHistoryItem(index)}
                    sx={{
                      px: 3,
                      py: 2,
                      borderBottom: "1px solid",
                      borderColor: "divider",
                      transition: "all 0.2s",
                      "&:hover": {
                        bgcolor: alpha(theme.palette.primary.main, 0.05),
                      },
                    }}
                  >
                    <Box sx={{ display: "flex", width: "100%" }}>
                      <Avatar
                        sx={{
                          bgcolor: getRatingColor(entry.StudentRating || 0),
                          width: 40,
                          height: 40,
                          mr: 2,
                        }}
                      >
                        {getInitials(entry.Mentor.split("::")[0].trim())}
                      </Avatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <Typography variant="subtitle1" fontWeight={500}>
                            {entry.Mentor.split("::")[0].trim()}
                          </Typography>
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Chip
                              label={
                                customIcons[
                                  entry.StudentRating as keyof typeof customIcons
                                ]?.label
                              }
                              size="small"
                              sx={{
                                bgcolor: getRatingColor(
                                  entry.StudentRating || 0,
                                  0.1
                                ),
                                color: getRatingColor(entry.StudentRating || 0),
                                fontWeight: 500,
                                mr: 1,
                              }}
                            />
                            {selectedHistoryItem === index ? (
                              <KeyboardArrowUpIcon color="action" />
                            ) : (
                              <KeyboardArrowDownIcon color="action" />
                            )}
                          </Box>
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          {formatDate(entry.Date)}
                        </Typography>
                      </Box>
                    </Box>
                  </ListItem>
                  {selectedHistoryItem === index && (
                    <Box
                      sx={{
                        p: 3,
                        bgcolor: alpha(theme.palette.background.default, 0.5),
                        borderBottom: "1px solid",
                        borderColor: "divider",
                      }}
                    >
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        gutterBottom
                      >
                        Feedback:
                      </Typography>
                      <Typography variant="body1" sx={{ ml: 1 }}>
                        {entry.StudentFeedback ||
                          "No written feedback provided"}
                      </Typography>
                    </Box>
                  )}
                </React.Fragment>
              ))
            )}
          </List>
        </DialogContent>

        <DialogActions
          sx={{ p: 2, borderTop: "1px solid", borderColor: "divider" }}
        >
          <Button
            onClick={() => setOpenHistory(false)}
            variant="contained"
            color="primary"
            sx={{ borderRadius: 2, textTransform: "none", px: 3 }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Snackbar */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <MuiAlert
          elevation={6}
          variant="filled"
          severity="success"
          sx={{ width: "100%", borderRadius: 2 }}
          onClose={() => setOpenSnackbar(false)}
        >
          Feedback submitted successfully!
        </MuiAlert>
      </Snackbar>
    </Container>
    </Box>
  );
};

// Helper function for coloring based on rating
const getRatingColor = (rating: number, alpha = 1) => {
  if (rating <= 2) return `rgba(211, 47, 47, ${alpha})`;
  if (rating === 3) return `rgba(245, 124, 0, ${alpha})`;
  return `rgba(46, 125, 50, ${alpha})`;
};


import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";

export default MentorFeedback;




