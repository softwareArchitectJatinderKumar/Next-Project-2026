"use client";
import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Grid,
  Tabs,
  Tab,
  Rating,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Paper,
  Chip,
  Avatar,
  Divider,
  Stack,
  Alert,
  Fade,
  Slide,
  Tooltip,
  useMediaQuery,
  Modal,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
} from "@mui/material";
import {
  Send,
  CheckCircle,
  RateReview,
  Description,
  School,
  Person,
} from "@mui/icons-material";
import DoneIcon from "@mui/icons-material/Done";
import { styled, useTheme, alpha } from "@mui/material/styles";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import FeedbackIcon from "@mui/icons-material/Feedback";
import HistoryIcon from "@mui/icons-material/History";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";
import SentimentSatisfiedIcon from "@mui/icons-material/SentimentSatisfied";
import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAltOutlined";
import SentimentVerySatisfiedIcon from "@mui/icons-material/SentimentVerySatisfied";
import CloseIcon from "@mui/icons-material/Close";
import CommentIcon from "@mui/icons-material/Comment";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const StyledCard = styled(Card)(({ theme }) => ({
  position: "relative",
  overflow: "hidden",
  transition: "all 0.3s ease-in-out",
  border: "1px solid",
  borderColor: theme.palette.grey[200],
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow:
      "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  },
}));

interface Grievance {
  studentRefNo: string;
  studentName: string;
  subject: string;
  didItHelp: string;
  rating: number;
  feedback?: string;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
const ratingLabels = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && (
        <Fade in={true} timeout={500}>
          <Box>{children}</Box>
        </Fade>
      )}
    </div>
  );
}

const StudentGrievanceForm: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [submitted, setSubmitted] = useState({
    description: false,
    feedback: false,
  });
  const [formData, setFormData] = useState({
    refNo: ["STU/070225/2309", "AFU/070257/7452"],
    subject: "Academic Query",
    fillDescription: "",
    studentRefNo: "001-204-380",
    didItHelp: "",
    rating: 0,
    feedback: "",
    studentName: "John Doe",
    program: "MCA",
  });
  const [grievanceList, setGrievanceList] = useState<Grievance[]>([
    {
      studentRefNo: "STU/070225/2309",
      studentName: "Aryan Katoch",
      subject: "Academic Query",
      didItHelp: "",
      rating: 0,
      feedback: "",
    },
    {
      studentRefNo: "AFU/070257/7452",
      studentName: "Priya Sharma",
      subject: "Lab Equipment Delay",
      rating: 0,
      didItHelp: "",
      feedback: "",
    },
  ]);

  const [selectedRef, setSelectedRef] = useState("STU/070225/2309");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleRefClick = (ref: any) => {
    setSelectedRef(ref);
    // You can add any additional logic here when a ref is clicked
    console.log("Clicked Ref:", ref);
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleInputChange = (field: string) => (event: any) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRatingChange = (
    event: React.SyntheticEvent,
    newValue: number | null
  ) => {
    setFormData((prev) => ({ ...prev, rating: newValue || 0 }));
  };

  const handleSubmit = (type: "description" | "feedback") => {
    console.log(`Submitting ${type}:`, formData);
    setSubmittedRatingIndex(modalRatingIndex); // Keep glow

    setSubmitted((prev) => ({ ...prev, [type]: true }));
    setOpenModal(false);

    // Save feedback to history if type is "feedback"
    if (type === "feedback" && selectedIndex !== null) {
      if (modalRatingIndex !== null && tempRating !== null) {
        setGrievanceList((prevList) =>
          prevList.map((item, idx) =>
            idx === modalRatingIndex ? { ...item, rating: tempRating } : item
          )
        );
      }

      const submittedItem = grievanceList[selectedIndex];
      const feedbackEntry = {
        studentRefNo: submittedItem.studentRefNo,
        StudentRating: tempRating ?? submittedItem.rating,
        subject: submittedItem.subject,
        StudentFeedback: feedback,
      };

      setHistory((prev) => [...prev, feedbackEntry]);

      // Remove item
      setGrievanceList((prevList) =>
        prevList.filter((_, i) => i !== selectedIndex)
      );
    }
    console.log("Form submitted successfully!", formData);
  };

  const handleModalClose = () => {
    setOpenModal(false);
    setTempRating(null);
    setSubmittedRatingIndex(null); // Reset state
    setModalRatingIndex(null);
    setSelectedIndex(null);
    setFeedback("");
    setFormData((prev) => ({ ...prev, didItHelp: "" }));
    setTimeout(() => {
      setTempRating(null);
      setSubmittedRatingIndex(null);
      setModalRatingIndex(null);
    }, 200);
  };

  function IconContainer(props: { value: number }) {
    const { value, ...other } = props;
    return (
      <Tooltip title={ratingLabels[value as keyof typeof ratingLabels] || ""}>
        <span {...other} />
      </Tooltip>
    );
  }

  const bcrumb = [
    {
      to: "/dashboard",
      title: "Dashboard",
      icon: "ic:baseline-home",
    },
    {
      title: "Students Grievance Feedback Form",
    },
  ];

  // tab 2
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [feedback, setFeedback] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [openHistory, setOpenHistory] = useState(false);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<number | null>(
    null
  );
  const [tempRating, setTempRating] = useState<number | null>(null);
  const [modalRatingIndex, setModalRatingIndex] = useState<number | null>(null);
  const [submittedRatingIndex, setSubmittedRatingIndex] = useState<
    number | null
  >(null);

  // Define history as an array of objects (adjust the type as needed)
  const [history, setHistory] = useState<
    Array<{
      studentRefNo: string;
      StudentRating: number;
      subject: string;
      StudentFeedback?: string;
    }>
  >([]);

  const StyledRating = styled(Rating)(({ theme }) => ({
    "& .MuiRating-iconEmpty": {
      color: alpha(theme.palette.text.secondary, 0.4),
    },
    "& .MuiRating-icon": {
      pointerEvents: "auto",
      transition: "transform 0.2s ease-in-out, box-shadow 0.2s",
      "&:hover": {
        transform: "scale(1.2)",
      },
    },
  }));

  const MeetingCard = styled(Card)(({ theme }) => ({
    // transition: "transform 0.2s, box-shadow 0.3s",
    // "&:hover": {
    //   transform: "translateY(-4px)",
    //   boxShadow: theme.shadows[8],
    // },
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
  const getRatingColor = (rating: number, alphaVal: number = 1) => {
    const colors: { [key: string]: string } = {
      1: `rgba(255, 99, 71, ${alphaVal})`, // red
      2: `rgba(255, 165, 0, ${alphaVal})`, // orange
      3: `rgba(255, 215, 0, ${alphaVal})`, // gold
      4: `rgba(60, 179, 113, ${alphaVal})`, // green
      5: `rgba(30, 144, 255, ${alphaVal})`, // blue
    };
    return colors[String(rating)] || `rgba(0,0,0,${alphaVal})`;
  };

  const getInitials = (name: string) =>
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const toggleHistoryItem = (index: number) => {
    setSelectedHistoryItem((prev) => (prev === index ? null : index));
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {/* Header Section */}
      <Grid size={{ xs: 12 }}>
        <Breadcrumb title="Students Grievance Feedback Form" items={bcrumb} />
      </Grid>

      {/* Main Content */}
      {formData.refNo != null ? (
        <StyledCard>
          {/* Enhanced Tabs */}
          <Box
            sx={{
              background: (theme) =>
                theme.palette.mode === "dark"
                  ? "#111C2D"
                  : "linear-gradient(90deg, #f8fafc 0%, #f1f5f9 100%)",
              borderBottom: 1,
              borderColor: "divider",
              px: { xs: 1, sm: 2, md: 4 },
            }}
          >
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                flexWrap: { xs: "wrap", sm: "nowrap" },
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                  fontWeight: 600,
                  py: { xs: 1.5, sm: 2.5, md: 3 },
                  px: { xs: 2, sm: 3, md: 4 },
                  minHeight: "auto",
                  color: (theme) =>
                    theme.palette.mode === "dark"
                      ? theme.palette.grey[100]
                      : theme.palette.text.primary,
                },
                "& .Mui-selected": {
                  color: (theme) =>
                    theme.palette.mode === "dark"
                      ? theme.palette.primary.light
                      : theme.palette.primary.main,
                },
                "& .MuiTabs-indicator": {
                  height: 4,
                  borderRadius: 2,
                  background: (theme) =>
                    theme.palette.mode === "dark"
                      ? `linear-gradient(90deg, ${theme.palette.primary.light}, ${theme.palette.secondary.light})`
                      : `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                },
              }}
            >
              <Tab
                icon={
                  <Description sx={{ fontSize: { xs: 22, sm: 26, md: 28 } }} />
                }
                iconPosition="start"
                label="Submit Description"
                sx={{ gap: 1.5 }}
              />
              <Tab
                icon={
                  <RateReview sx={{ fontSize: { xs: 22, sm: 26, md: 28 } }} />
                }
                iconPosition="start"
                label="Provide Feedback"
                sx={{ gap: 1.5 }}
              />
            </Tabs>
          </Box>

          {/* Fill Description Tab */}
          <TabPanel value={tabValue} index={0}>
            <Box sx={{ p: { xs: 3, md: 6 }, position: "relative" }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" }, // responsive layout
                  alignItems: { xs: "flex-start", sm: "center" },
                  mb: 4,
                  gap: 2,
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    color="primary.main"
                    gutterBottom
                    sx={{ fontSize: { xs: "1.1rem", sm: "1.3rem" } }}
                  >
                    Submit Your Description
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Please provide a detailed description of your concern or
                    query
                  </Typography>
                </Box>
              </Box>
              {formData.refNo.map((ref) => (
                <Chip
                  key={ref}
                  label={`Ref: ${ref}`}
                  color={selectedRef === ref ? "success" : "secondary"}
                  variant="outlined"
                  size="medium"
                  onClick={() => handleRefClick(ref)}
                  avatar={
                    selectedRef === ref ? (
                      <Avatar sx={{ bgcolor: "white", color: "green" }}>
                        <DoneIcon />
                      </Avatar>
                    ) : undefined
                  }
                  sx={{
                    alignSelf: { xs: "flex-start", sm: "center" },
                    cursor: "pointer",
                    mr: 2,
                    mb: 1,
                  }}
                />
              ))}

              {/* Student Info */}
              {submitted.description && (
                <Slide in={submitted.description} direction="down">
                  <Alert
                    icon={<CheckCircle fontSize="inherit" />}
                    severity="success"
                    sx={{ borderRadius: 1 }}
                  >
                    Your description has been submitted successfully!
                  </Alert>
                </Slide>
              )}

              <TextField
                fullWidth
                multiline
                rows={4}
                variant="outlined"
                label="Detailed Description"
                placeholder="Describe your concern, issue, or query in detail. Include any relevant information that might help us understand and address your request..."
                value={formData.fillDescription}
                onChange={handleInputChange("fillDescription")}
                sx={{
                  mt: 4,
                  mb: 4,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 1,
                  },
                }}
              />

              <Box sx={{ display: "flex", justifyContent: "center" }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<Send />}
                  onClick={() => handleSubmit("description")}
                  disabled={
                    !formData.fillDescription.trim() || submitted.description
                  }
                  sx={{
                    px: 6,
                    py: 2,
                    fontSize: "1.1rem",
                    background: (theme) =>
                      submitted.description ? undefined : `#0085DB`,
                    "&:hover": {
                      background: (theme) =>
                        submitted.description ? undefined : `#0085DB`,
                    },
                  }}
                >
                  {submitted.description ? "Submitted!" : "Submit Description"}
                </Button>
              </Box>
            </Box>
          </TabPanel>

          {/* Student Feedback Tab */}
          <TabPanel value={tabValue} index={1}>
            <Box sx={{ p: { xs: 2, sm: 3, md: 6 }, position: "relative" }}>
              <Stack spacing={4}>
                {/* Header and Chips */}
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
                        background: (theme) =>
                          alpha(theme.palette.primary.main, 0.1),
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
                      Share Your Feedback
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
                {/* Histoy button */}
                <Dialog
                  open={openHistory}
                  onClose={() => setOpenHistory(false)}
                  fullWidth
                  maxWidth="sm"
                  PaperProps={{
                    sx: {
                      borderRadius: 1,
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
                      bgcolor: (theme) =>
                        alpha(theme.palette.primary.main, 0.05),
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <HistoryIcon color="primary" sx={{ mr: 1.5 }} />
                      <Typography variant="h6" fontWeight={600}>
                        Feedback History
                      </Typography>
                    </Box>
                    <IconButton
                      onClick={() => setOpenHistory(false)}
                      size="small"
                    >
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
                              onClick={() => toggleHistoryItem(index)}
                              sx={{
                                px: 3,
                                py: 2,
                                borderBottom: "1px solid",
                                borderColor: "divider",
                                transition: "all 0.2s",
                                cursor: "pointer",
                                "&:hover": {
                                  bgcolor: (theme) =>
                                    alpha(theme.palette.primary.main, 0.05),
                                },
                              }}
                            >
                              <Box sx={{ display: "flex", width: "100%" }}>
                                <Avatar
                                  sx={{
                                    bgcolor: getRatingColor(
                                      entry.StudentRating || 0
                                    ),
                                    width: 40,
                                    height: 40,
                                    mr: 2,
                                  }}
                                >
                                  {getInitials(entry?.studentRefNo)}
                                </Avatar>
                                <Box sx={{ flexGrow: 1 }}>
                                  <Box
                                    sx={{
                                      display: "flex",
                                      justifyContent: "space-between",
                                      alignItems: "center",
                                    }}
                                  >
                                    <Typography
                                      variant="subtitle1"
                                      fontWeight={500}
                                    >
                                      {entry.studentRefNo}
                                    </Typography>
                                    <Box
                                      sx={{
                                        display: "flex",
                                        alignItems: "center",
                                      }}
                                    >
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
                                          color: getRatingColor(
                                            entry.StudentRating || 0
                                          ),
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
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                  >
                                    {entry.subject || "No subject provided"}
                                  </Typography>
                                </Box>
                              </Box>
                            </ListItem>

                            {selectedHistoryItem === index && (
                              <Box
                                sx={{
                                  p: 3,
                                  bgcolor: (theme) =>
                                    alpha(
                                      theme.palette.background.default,
                                      0.5
                                    ),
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
                    sx={{
                      p: 2,
                      borderTop: "1px solid",
                      borderColor: "divider",
                    }}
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

                <Divider sx={{ mb: 3, opacity: 0.6 }} />

                <Typography
                  variant="body1"
                  color="textSecondary"
                  sx={{ mb: 3, fontWeight: 500 }}
                >
                  Please rate your Feedback based on your experience with our
                  service.
                </Typography>

                {Array.isArray(grievanceList) &&
                  grievanceList.map((item, index) => (
                    <MeetingCard key={index}>
                      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                        <Grid container spacing={2} alignItems="center">
                          <Grid size={{ xs: 12, sm: 7 }}>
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
                                {item.studentName?.charAt(0) || "S"}
                              </Avatar>
                              <Box>
                                <Typography
                                  variant="h6"
                                  sx={{ fontWeight: 600, mb: 0.5 }}
                                >
                                  StudentRefNo: {item.studentRefNo}
                                </Typography>
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    color: "text.secondary",
                                  }}
                                >
                                  <School sx={{ fontSize: 16, mr: 0.5 }} />
                                  <Typography variant="body2">
                                    {item.subject}
                                  </Typography>
                                </Box>
                              </Box>
                            </Box>
                          </Grid>
                          <Grid size={{ xs: 12, sm: 5 }}>
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: {
                                  xs: "center",
                                  sm: "flex-end",
                                },
                                alignItems: "center",
                                mt: { xs: 1, sm: 0 },
                              }}
                            >
                              <StyledRating
                                value={
                                  modalRatingIndex === index
                                    ? tempRating ?? item.rating
                                    : item.rating
                                }
                                size={isMobile ? "medium" : "large"}
                                IconContainerComponent={({
                                  value,
                                  ...props
                                }) => {
                                  const iconData =
                                    customIcons[
                                      value as keyof typeof customIcons
                                    ];

                                  // Only apply temp selection if modal is open and rating has been selected
                                  const isTempSelected =
                                    openModal &&
                                    modalRatingIndex === index &&
                                    tempRating !== null &&
                                    tempRating === value;

                                  // Only glow if user has submitted feedback and rating is non-zero
                                  const isSubmittedGlow =
                                    !openModal &&
                                    submittedRatingIndex === index &&
                                    item.rating !== 0 &&
                                    item.rating === value;

                                  const shouldHighlight =
                                    isTempSelected || isSubmittedGlow;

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
                                          transition: "all 0.3s ease",
                                          transform: shouldHighlight
                                            ? "scale(1.4)"
                                            : "scale(1)",

                                          boxShadow: shouldHighlight
                                            ? `0 0 20px 6px ${getRatingColor(
                                                value,
                                                0.9
                                              )}`
                                            : "none",

                                          borderRadius: "50%",
                                        }}
                                      >
                                        {iconData.icon}
                                      </Box>
                                    </Tooltip>
                                  );
                                }}
                                getLabelText={(value) =>
                                  customIcons[value as keyof typeof customIcons]
                                    ?.label
                                }
                                onChange={(event, newValue) => {
                                  if (newValue !== null) {
                                    setTempRating(newValue); // Temporarily hold rating
                                    setModalRatingIndex(index); // Track the card where rating was selected
                                    setSelectedIndex(index);
                                    setFeedback(""); // reset feedback
                                    setFormData((prev) => ({
                                      ...prev,
                                      didItHelp: "",
                                    }));
                                    setOpenModal(true);
                                  }
                                }}
                              />
                            </Box>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </MeetingCard>
                  ))}

                {grievanceList.length === 0 && (
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      py: 4,
                      opacity: 0.7,
                    }}
                  >
                    <CheckCircleIcon
                      color="success"
                      sx={{ fontSize: 64, mb: 2 }}
                    />
                    <Typography variant="h6">All Meetings Rated</Typography>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      sx={{ mt: 1 }}
                    >
                      You have provided feedback for all your mentor meetings
                    </Typography>
                  </Box>
                )}

                <Modal
                  open={openModal}
                  onClose={handleModalClose}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    px: 2,
                  }}
                >
                  <Paper
                    sx={{
                      width: "100%",
                      maxWidth: 500,
                      borderRadius: 1,
                      p: { xs: 3, sm: 4 },
                      boxShadow: 24,
                      position: "relative",
                    }}
                  >
                    {/* Close Button */}
                    <IconButton
                      onClick={handleModalClose}
                      sx={{ position: "absolute", top: 12, right: 12 }}
                    >
                      <CloseIcon />
                    </IconButton>

                    {/* Title */}
                    <Box display="flex" alignItems="center" mb={2}>
                      <CommentIcon color="primary" sx={{ mr: 1 }} />
                      <Typography variant="h6" fontWeight={600}>
                        Share Your Feedback
                      </Typography>
                    </Box>

                    {/* Divider */}
                    <Divider sx={{ mb: 3 }} />

                    {/* Radio Group */}
                    <FormControl fullWidth>
                      <FormLabel
                        sx={{
                          fontSize: "1rem",
                          fontWeight: 600,
                          color: "text.primary",
                          mb: 1,
                        }}
                      >
                        Did our service help resolve your issue?
                      </FormLabel>
                      <RadioGroup
                        row
                        value={formData.didItHelp}
                        onChange={handleInputChange("didItHelp")}
                        sx={{ gap: 3, mb: 3 }}
                      >
                        <FormControlLabel
                          value="Yes"
                          control={<Radio color="success" />}
                          label="Yes"
                        />
                        <FormControlLabel
                          value="No"
                          control={<Radio color="error" />}
                          label="No"
                        />
                      </RadioGroup>
                    </FormControl>

                    {/* Feedback Input */}
                    <TextField
                      label="Your Feedback"
                      placeholder="Please describe your experience or suggestions..."
                      variant="outlined"
                      fullWidth
                      multiline
                      rows={4}
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      sx={{
                        mb: 3,
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 1,
                        },
                      }}
                    />

                    {/* Action Buttons */}
                    <Box display="flex" justifyContent="flex-end" gap={2}>
                      <Button
                        variant="outlined"
                        onClick={handleModalClose}
                        sx={{ borderRadius: 2, textTransform: "none" }}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => handleSubmit("feedback")}
                        disabled={feedback.trim() === ""}
                        sx={{ borderRadius: 2, textTransform: "none" }}
                      >
                        Submit Feedback
                      </Button>
                    </Box>
                  </Paper>
                </Modal>

                {/* Success Alert */}
                {submitted.feedback && (
                  <Slide in={submitted.feedback} direction="down">
                    <Alert
                      icon={<CheckCircle fontSize="inherit" />}
                      severity="success"
                      sx={{ borderRadius: 2 }}
                    >
                      Thank you for your feedback! We appreciate your input.
                    </Alert>
                  </Slide>
                )}
              </Stack>
            </Box>
          </TabPanel>
        </StyledCard>
      ) : (
        <Box sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="h5" color="text.primary" gutterBottom>
            No Grievance Form Found
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Please check back later or contact support for assistance.
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default StudentGrievanceForm;
