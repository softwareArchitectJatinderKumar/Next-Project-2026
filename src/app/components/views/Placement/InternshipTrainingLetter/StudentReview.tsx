"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  Typography,
  Button,
  Grid,
  Modal,
  LinearProgress,
  Fade,
  IconButton,
  Divider,
  Chip,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Badge,
  Stack,
  Avatar,
  Tooltip,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  Close,
  CloudUpload,
  ExpandMore,
  Business,
  Person,
  Schedule,
  CheckCircle,
  Pending,
  History,
  Work,
} from "@mui/icons-material";
import {
  getGetStudentTrainingLetterDetailsActions,
  getSubmitJoinedCompanyDetails,
} from "@/app/actions/placementAction/intershipTrainingLetterActions/intershipTrainingLetterActions";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";

interface OfferData {
  id: string;
  refId: string;
  companyName: string;
  companyAddress: string;
  companyCity: string;
  companyState: string;
  companyCountry: string;
  companyPincode: string;
  companyWebsite: string;
  applicationMode: string;
  trainingStart: string;
  trainingEnd: string;
  requestedOn: string;
  isApproved: boolean | null;
  remarks: string | null;
  personName: string;
  personDesignation: string;
  personEmail: string;
  personContact: string;
  trainingType: string;
  isJoined: string;
  joinedthecompany: string;
  offerLetter: string;
}

interface TermsConditionsProps {
  open: boolean;
  onClose: () => void;
  onAccept?: () => void;
  onDecline?: () => void;
}

const ApplicationForm: React.FC<TermsConditionsProps> = ({ open, onClose }) => {
  const [tabValue, setTabValue] = useState(0);
  const [studentHistory, setStudentHistory] = useState<OfferData[]>([]);
  const [loading, setLoading] = useState(true);
  const [joinedOffers, setJoinedOffers] = useState<Set<string>>(new Set());
  const { data: session } = useSession();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");
  const [snackbarType, setSnackbarType] = useState<"success" | "error">(
    "success"
  );

  const dumbyData = [
    {
      id: "11191",
      refId: "LPU/SD-I/2025/TRG/S/9-12/8628",
      companyName: "ABC Pvt Ltd",
      companyAddress: "123 Street",
      companyCity: "New Delhi",
      companyState: "Delhi",
      companyCountry: "India",
      companyPincode: "110001",
      companyWebsite: "https://abc.com",
      applicationMode: "Online",
      trainingStart: "08 Sep 2025",
      trainingEnd: "08 Dec 2025",
      requestedOn: "12 Sep 2025",
      isApproved: null, //1 // true
      remarks: null,
      personName: "John Doe",
      personDesignation: "HR Manager",
      personEmail: "jXXX@XXXX.com",
      personContact: "xxxxxx210",
      trainingType: "Full Time",
      isJoined: "1", // not take this field
      joinedthecompany: "True", //right now from backend it showing true but it should be false when isApproved is null and those who are get true will go to histry tab
      offerLetter: "uploadedFilePath",
    },
    {
      id: "11194",
      refId: "LPU/SD-I/2025/TRG/S/9-13/8631",
      companyName: "ABC Pvt Ltd",
      companyAddress: "123 Street",
      companyCity: "New Delhi",
      companyState: "Delhi",
      companyCountry: "India",
      companyPincode: "110001",
      companyWebsite: "https://abc.com",
      applicationMode: "Online",
      trainingStart: "08 Sep 2025",
      trainingEnd: "08 Dec 2025",
      requestedOn: "13 Sep 2025",
      isApproved: null,
      remarks: null,
      personName: "John Doe",
      personDesignation: "HR Manager",
      personEmail: "jXXX@XXXX.com",
      personContact: "xxxxxx210",
      trainingType: "Full Time",
      isJoined: "1",
      joinedthecompany: "False",
      offerLetter: "uploadedFilePath",
    },
  ];

  const fetchData = async () => {
    if (!session?.user?.token) return;

    try {
      setLoading(true);
      const response = await getGetStudentTrainingLetterDetailsActions();
      const splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decData = decryptDataforResponse(response.ApiData, splitValue[1]);

      const parsedData = JSON.parse(decData).map((offer: any) => ({
        ...offer,
        isApproved:
          offer.isApproved === true
            ? true
            : offer.isApproved === "1"
            ? true
            : offer.isApproved === "0"
            ? false
            : null,
        joinedthecompany: offer.joinedthecompany?.toString() ?? "False",
      }));

      setStudentHistory(parsedData);

      const joinedSet = new Set<string>();
      parsedData.forEach((offer: OfferData) => {
        if (offer.isApproved === true && offer.joinedthecompany === "True") {
          joinedSet.add(offer.id);
        }
      });
      setJoinedOffers(joinedSet);
    } catch (err) {
      console.error("❌ Error fetching offers:", err);
    } finally {
      setLoading(false);
    }
  };

  // useEffect just calls it once
  useEffect(() => {
    fetchData();
  }, [session]);

  console.log("studentHistory", studentHistory);

  // getSubmitJoinedCompanyDetails

  const dumyJoinedData = [
    {
      result: true, // true // false
    },
  ];

  const handleJoin = async (offerId: string) => {
    try {
      const offer = studentHistory.find((o) => o.id === offerId);
      if (!offer) throw new Error("Offer not found");

      const response = await getSubmitJoinedCompanyDetails({ id: offer.id });
      const parsedData = Array.isArray(response) ? response[0] : response;

      if (parsedData?.result === true) {
        setSnackbarMsg("Successfully joined the company 🎉");
        setSnackbarType("success");
        setSnackbarOpen(true);

        await fetchData(); // ✅ now works
      } else {
        setSnackbarMsg("Failed to join the company. Please try again.");
        setSnackbarType("error");
        setSnackbarOpen(true);
      }
    } catch (error) {
      console.error("Error while joining company:", error);
      setSnackbarMsg("Something went wrong. Try again.");
      setSnackbarType("error");
      setSnackbarOpen(true);
    }
  };

  const getStepLabels = (offer: OfferData) => {
    const steps = ["Submitted", "Under Review", "Approved", "Joined"];
    let activeStep = 0;

    if (offer.isApproved === null) {
      activeStep = 1; // Under Review
    } else if (offer.isApproved === true) {
      activeStep = 2; // Approved
      if (joinedOffers.has(offer.id)) {
        activeStep = 3; // Joined
      }
    }
    return { steps, activeStep };
  };

  const getStatusColor = (offer: OfferData) => {
    if (joinedOffers.has(offer.id)) return "success";
    if (offer.isApproved === true) return "primary";
    if (offer.isApproved === null) return "warning";
    return "error";
  };

  const getStatusLabel = (offer: OfferData) => {
    if (joinedOffers.has(offer.id)) return "Joined"; // after successful join
    if (offer.isApproved === true) return "Approved"; // only approved, not joined
    if (offer.isApproved === null) return "Under Review"; // pending
    return "Rejected";
  };

  const getStatusIcon = (offer: OfferData) => {
    if (joinedOffers.has(offer.id)) return <CheckCircle />;
    if (offer.isApproved === true) return <CheckCircle />;
    return <Pending />;
  };

  // Active = Submitted / Under Review
  // Active = Submitted / Under Review / Approved but not joined
  const activeOffers = studentHistory.filter(
    (offer) =>
      offer.isApproved === null ||
      (offer.isApproved === true && offer.joinedthecompany !== "True") // Approved but not joined
  );

  // Approved tab
  const approvedOffers = studentHistory.filter(
    (offer) => offer.isApproved === true
  );

  // History tab = joined or rejected
  const historyOffers = studentHistory.filter(
    (offer) =>
      (offer.isApproved === true && offer.joinedthecompany === "True") ||
      offer.isApproved === false
  );
  console.log("studentHistory", studentHistory);
  console.log("activeOffers", activeOffers);
  console.log("approvedOffers", approvedOffers);
  console.log("historyOffers", historyOffers);

  const OfferCard: React.FC<{ offer: OfferData; showJoinButton?: boolean }> = ({
    offer,
    showJoinButton = false,
  }) => (
    <Card
      elevation={1}
      sx={{
        mb: 3,

        overflow: "hidden",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: 6,
        },
      }}
    >
      {/* Card Header */}
      <Box
        sx={{
          bgcolor: "#68cefdff",
          color: "white",
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ bgcolor: "white", color: "primary.main" }}>
            <Business />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              {offer.companyName}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.9 }}>
              Ref: {offer.refId}
            </Typography>
          </Box>
        </Box>
        {offer.isApproved === true ? (
          joinedOffers.has(offer.id) ? (
            <Button
              variant="contained"
              color="success"
              startIcon={<CheckCircle />}
              disabled
              sx={{ fontWeight: 600 }}
            >
              Joined
            </Button>
          ) : (
            <Button
              variant="contained"
              color="primary"
              startIcon={<CheckCircle />}
              onClick={() => handleJoin(offer.id)} // 🔥 trigger join
              sx={{ fontWeight: 600 }}
            >
              Click me to Join
            </Button>
          )
        ) : (
          <Button
            variant="contained"
            color="inherit"
            disabled
            sx={{ fontWeight: 600, bgcolor: "grey.400", color: "white" }}
          >
            {offer.isApproved === null ? "Under Review" : "Rejected"}
          </Button>
        )}
      </Box>

      {/* Progress Stepper */}
      <Box sx={{ p: 3, pb: 2 }}>
        <Stepper
          activeStep={getStepLabels(offer).activeStep}
          alternativeLabel
          sx={{
            "& .MuiStepIcon-active": { color: "primary.main" },
            "& .MuiStepIcon-completed": { color: "success.main" },
          }}
        >
          {getStepLabels(offer).steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      {/* Offer Details */}
      <Box sx={{ px: 3, pb: 3 }}>
        <Grid container spacing={3}>
          {/* Training Details */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper variant="outlined" sx={{ p: 2, height: "100%" }}>
              <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                <Schedule color="primary" />
                <Typography variant="subtitle2" fontWeight={600}>
                  Training Details
                </Typography>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="body2" mb={1}>
                <strong>Type:</strong> {offer.trainingType}
              </Typography>
              <Typography variant="body2" mb={1}>
                <strong>Mode:</strong> {offer.applicationMode}
              </Typography>
              <Typography variant="body2" mb={1}>
                <strong>Duration:</strong> {offer.trainingStart} –{" "}
                {offer.trainingEnd}
              </Typography>
              <Typography variant="body2">
                <strong>Applied:</strong> {offer.requestedOn}
              </Typography>
            </Paper>
          </Grid>

          {/* Company Details */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper variant="outlined" sx={{ p: 2, height: "100%" }}>
              <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                <Business color="primary" />
                <Typography variant="subtitle2" fontWeight={600}>
                  Company Details
                </Typography>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="body2" mb={1}>
                <strong>Address:</strong> {offer.companyAddress},{" "}
                {offer.companyCity}
              </Typography>
              <Typography variant="body2" mb={1}>
                <strong>Location:</strong> {offer.companyState},{" "}
                {offer.companyCountry} - {offer.companyPincode}
              </Typography>
              <Typography variant="body2" mb={2}>
                <strong>Website:</strong>{" "}
                <a
                  href={offer.companyWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit", textDecoration: "underline" }}
                >
                  {offer.companyWebsite}
                </a>
              </Typography>
              {offer.offerLetter && (
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<CloudUpload />}
                  href={offer.offerLetter}
                  target="_blank"
                  fullWidth
                >
                  View Offer Letter
                </Button>
              )}
            </Paper>
          </Grid>

          {/* Contact & Actions */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper variant="outlined" sx={{ p: 2, height: "100%" }}>
              <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                <Person color="primary" />
                <Typography variant="subtitle2" fontWeight={600}>
                  Contact Person
                </Typography>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="body2" mb={1}>
                <strong>Name:</strong> {offer.personName}
              </Typography>
              <Typography variant="body2" mb={1}>
                <strong>Designation:</strong> {offer.personDesignation}
              </Typography>
              <Typography variant="body2" mb={1}>
                <strong>Email:</strong> {offer.personEmail}
              </Typography>
              <Typography variant="body2" mb={2}>
                <strong>Phone:</strong> {offer.personContact}
              </Typography>

              {/* Join Button */}
              {showJoinButton &&
                offer.isApproved &&
                !joinedOffers.has(offer.id) && (
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleJoin(offer.id)}
                    fullWidth
                    startIcon={<CheckCircle />}
                    sx={{ mt: 1 }}
                  >
                    Join Company
                  </Button>
                )}
            </Paper>
          </Grid>
        </Grid>

        {/* Remarks */}
        {offer.remarks && (
          <Paper variant="outlined" sx={{ p: 2, mt: 3, bgcolor: "grey.50" }}>
            <Typography variant="subtitle2" fontWeight={600} mb={1}>
              Remarks:
            </Typography>
            <Typography variant="body2">{offer.remarks}</Typography>
          </Paper>
        )}
      </Box>
    </Card>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="application-form-modal"
      closeAfterTransition
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Fade in={open} timeout={400}>
        <Box
          sx={{
            width: "80vw",
            maxWidth: 1600,
            height: "95vh",
            background: "white",
            // borderRadius: 1.5,
            overflow: "hidden",
            position: "relative",
            boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
          }}
        >
          {/* Close Button */}
          <IconButton
            onClick={onClose}
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              zIndex: 1000,
              bgcolor: "rgba(0,0,0,0.05)",
              "&:hover": { bgcolor: "rgba(0,0,0,0.1)" },
            }}
          >
            <Close />
          </IconButton>

          {/* Header */}
          <Box
            sx={{
              bgcolor: "primary.main", //95eaffff
              borderRadius: "0",
              color: "white",
              p: 4,
              textAlign: "center",
              position: "relative",
              // border: "2px solid black"
            }}
          >
            <Typography variant="h3" fontWeight={700} mb={1}>
              Internship Letter Dashboard
            </Typography>
            <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
              Manage your internship and training applications
            </Typography>
          </Box>

          <Box sx={{ height: "calc(100% - 120px)", overflow: "hidden" }}>
            {loading ? (
              <Box sx={{ p: 4 }}>
                <LinearProgress />
                <Typography variant="body1" textAlign="center" mt={2}>
                  Loading your applications...
                </Typography>
              </Box>
            ) : (
              <>
                {/* Tabs */}
                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                  <Tabs
                    value={tabValue}
                    onChange={(_, newValue) => setTabValue(newValue)}
                    centered
                    sx={{ px: 2 }}
                  >
                    <Tab
                      icon={
                        <Badge
                          badgeContent={activeOffers.length}
                          color="primary"
                        >
                          <Work />
                        </Badge>
                      }
                      label="Active Applications"
                      iconPosition="start"
                    />
                    {/* <Tab
                      icon={<Badge badgeContent={approvedOffers.length} color="success"><CheckCircle /></Badge>}
                      label="Approved Offers"
                      iconPosition="start"
                    /> */}
                    <Tab
                      icon={
                        <Badge
                          badgeContent={historyOffers.length}
                          color="default"
                        >
                          <History />
                        </Badge>
                      }
                      label="History"
                      iconPosition="start"
                    />
                  </Tabs>
                </Box>

                {/* Tab Content */}
                <Box
                  sx={{ p: 3, height: "calc(100% - 48px)", overflow: "auto" }}
                >
                  {/* Active Applications Tab */}
                  {tabValue === 0 && (
                    <Box>
                      {activeOffers.length > 0 ? (
                        activeOffers.map((offer) => (
                          <OfferCard
                            key={offer.id}
                            offer={offer}
                            showJoinButton={true}
                          />
                        ))
                      ) : (
                        <Paper sx={{ p: 4, textAlign: "center" }}>
                          <Work
                            sx={{ fontSize: 60, color: "grey.400", mb: 2 }}
                          />
                          <Typography variant="h6" color="text.secondary">
                            No active applications found
                          </Typography>
                        </Paper>
                      )}
                    </Box>
                  )}

                  {/* Approved Offers Tab */}
                  {/* {tabValue === 1 && (
                    <Box>
                      {approvedOffers.length > 0 ? (
                        approvedOffers.map((offer) => (
                          <OfferCard
                            key={offer.id}
                            offer={offer}
                            showJoinButton={true}
                          />
                        ))
                      ) : (
                        <Paper sx={{ p: 4, textAlign: 'center' }}>
                          <CheckCircle sx={{ fontSize: 60, color: 'grey.400', mb: 2 }} />
                          <Typography variant="h6" color="text.secondary">
                            No approved offers yet
                          </Typography>
                        </Paper>
                      )}
                    </Box>
                  )} */}

                  {/* History Tab */}
                  {tabValue === 2 && (
                    <Box>
                      {historyOffers.length > 0 ? (
                        historyOffers.map((offer) => (
                          <OfferCard key={offer.id} offer={offer} />
                        ))
                      ) : (
                        <Paper sx={{ p: 4, textAlign: "center" }}>
                          <History
                            sx={{ fontSize: 60, color: "grey.400", mb: 2 }}
                          />
                          <Typography variant="h6" color="text.secondary">
                            No history available
                          </Typography>
                        </Paper>
                      )}
                    </Box>
                  )}
                </Box>
              </>
            )}
          </Box>
          <Snackbar
            open={snackbarOpen}
            autoHideDuration={4000}
            onClose={() => setSnackbarOpen(false)}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert
              onClose={() => setSnackbarOpen(false)}
              severity={snackbarType}
              variant="filled"
              sx={{ width: "100%" }}
            >
              {snackbarMsg}
            </Alert>
          </Snackbar>
        </Box>
      </Fade>
    </Modal>
  );
};

export default ApplicationForm;
