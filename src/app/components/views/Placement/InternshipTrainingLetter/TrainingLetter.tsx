"use client";
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  RadioGroup,
  FormControlLabel,
  OutlinedInput,
  Radio,
  Button,
  Grid,
  Divider,
  Card,
  CardContent,
  FormLabel,
  Chip,
  Container,
  InputAdornment,
  IconButton,
  Alert,
  Fade,
  alpha,
} from "@mui/material";
import {
  Person,
  Business,
  Email,
  Phone,
  Language,
  LocationOn,
  CalendarToday,
  Upload,
  Send,
  CheckCircle,
  SignalCellularNoSimOutlined,
} from "@mui/icons-material";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import theme from "@/utils/theme";
import PersonIcon from "@mui/icons-material/Person";
import LocationCityIcon from "@mui/icons-material/LocationCity";
import PublicIcon from "@mui/icons-material/Public";
import PinDropIcon from "@mui/icons-material/PinDrop";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import ApplicationForm from "./StudentReview";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import GavelIcon from "@mui/icons-material/Gavel";
import { initial, sum } from "lodash";

import InterestsIcon from "@mui/icons-material/Interests";
import { getGetStudentTrainingLetterDetailsActions, postSubmitStudentTrainingLetterDetailsActions } from "@/app/actions/placementAction/intershipTrainingLetterActions/intershipTrainingLetterActions";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";

// interface FormData {
//   areaOfInterest: string;
//   organizationName: string;
//   organizationAddress: string;
//   organizationCity: string;
//   organizationState: string;
//   organizationCountry: string;
//   organizationPincode: string;
//   organizationWebsite: string;
//   internshipType: string;
//   durationFrom: string;
//   durationTo: string;
//   applicationMode: "email" | "hardcopy" | "null";
//   organizationOfferLetter: File | null;
//   authorityName: string;
//   authorityDesignation: string;
//   authorityEmail: string;
//   authorityPhone: string;
// }

const TrainingLetter = () => {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession();

  const internshipTypes = [
    "Summer Internship",
    "Winter Internship",
    "Full-Term Internship",
    "Live Project",
    "Others",
  ];

  const [openModal, setOpenModal] = useState(false);
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const bcrumb = [
    {
      title: "Home",
      to: "/dashboard",
      icon: "ic:baseline-home",
    },
    {
      title: "Internship Training Letter",
      to: "/internship-training-letter",
    },
  ];

  const validationSchema = Yup.object().shape({
    areaOfInterest: Yup.string().required("Area of interest is required"),
    organizationName: Yup.string().required("Organization name is required"),
    organizationWebsite: Yup.string()
      .url("Enter a valid URL")
      .required("Organization website is required"),
    organizationAddress: Yup.string()
      .min(7, "Address should be at least 10 characters")
      .required("Organization address is required"),
    organizationCity: Yup.string()
      .required("Organization city is required")
      .matches(/^[A-Za-z\s]+$/, "City must contain only letters"),
    organizationState: Yup.string()
      .required("Organization state is required")
      .matches(/^[a-zA-Z\s]+$/, "State must contain only letters"),
    organizationCountry: Yup.string()
      .required("Organization country is required")
      .matches(/^[A-Za-z\s]+$/, "Country must contain only letters"),
    organizationPincode: Yup.string()
      .required("Pincode is required")
      .matches(/^\d{5,6}$/, "Enter a valid 5 or 6 digit pincode"),

    internshipType: Yup.string().required("Internship type is required"),
    durationFrom: Yup.date()
      .required("Duration start date is required")
      .nullable(),
    durationTo: Yup.date()
      .required("Duration end date is required")
      .nullable()
      .min(Yup.ref("durationFrom"), "End date must be after start date"),

    applicationMode: Yup.string().oneOf(["email", "hardcopy"]).required(),
    organizationOfferLetter: Yup.mixed()
      .nullable()
      .required("Organization offer letter is required"),

    authorityName: Yup.string()
      .required("Authority name is required")
      .min(3, "Must be at least 3 characters"),
    authorityDesignation: Yup.string().required(
      "Authority designation is required"
    ),
    authorityEmail: Yup.string()
      .email("Invalid email format")
      .required("Authority email is required"),
    authorityPhone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
      .required("Authority phone number is required"),
  });

  const formik = useFormik({
    initialValues: {
      areaOfInterest: "",
      organizationName: "",
      organizationAddress: "",
      organizationCity: "",
      organizationState: "",
      organizationCountry: "",
      organizationPincode: "",
      organizationWebsite: "",
      internshipType: "",
      durationFrom: "",
      durationTo: "",
      applicationMode: null,
      organizationOfferLetter: null,
      authorityName: "",
      authorityDesignation: "",
      authorityEmail: "",
      authorityPhone: "",
    },
    validationSchema,

    onSubmit: (values) => {
      console.log("Form submitted", values)
      setSubmitted(true);
    },
  });
  const formData = new FormData();
  Object.entries(formik.values).forEach(([key, value]) => {
    // Only append if value is not null or undefined
    if (value !== null && value !== undefined) {
      formData.append(key, value as any);
    }
  });
  // console.log("FormData submit", formData);
  const FormikData = {
    "routeKey": "examination.SubmitStudentTrainingLetterDetails",
    "method": "POST",
    "body": {
      "Vid": "10800012",
      "CompanyName": formData.get("organizationName"),
      "CompanyAddress": formData.get("organizationAddress"),
      "CompanyCity": formData.get("organizationCity"),
      "CompanyState": formData.get("organizationState"),
      "CompanyCountry": formData.get("organizationCountry"),
      "CompanyPincode": formData.get("organizationPincode"),
      "CompanyWebsite": formData.get("organizationWebsite"),
      "ApplicationMode": formData.get("applicationMode"),
      "StartDate": formData.get("durationFrom"),
      "EndDate": formData.get("durationTo"),
      "IsUpdate": 1,
      "PersonName": formData.get("authorityName"),
      "PersonEmail": formData.get("authorityEmail"),
      "PersonContact": formData.get("authorityPhone"),
      "PersonDesignation": formData.get("authorityDesignation"),
      "AreaOfInterest": formData.get("areaOfInterest"),
      "InternshipType": formData.get("internshipType"),
      "OfferLetter": formData.get("organizationOfferLetter") ? (formData.get("organizationOfferLetter") as File).name : ""
    },
    "IsFormData": false,
    "IsQueryString": false
  }
  // Call the postSubmitStudentTrainingLetterDetailsActions API when 'submitted' changes to true
  useEffect(() => {
    if (!submitted) return;
    const res = async () => {
      try {
        if (!session || !session.user || !session.user.token) {
          throw new Error("Session or token is missing");
        }

        let splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(FormikData);

        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await postSubmitStudentTrainingLetterDetailsActions(Data);

        console.log("postSubmitStudentTrainingLetterDetailsActions response", response);
        // handle response here
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      }
    };
    res();

  }, []);



  if (submitted) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Fade in={submitted}>
          <Card
            sx={{
              textAlign: "center",
              py: 6,
              background: "#0085DB",
            }}
          >
            <CardContent>
              <CheckCircle sx={{ fontSize: 80, color: "white", mb: 2 }} />
              <Typography
                variant="h4"
                sx={{ color: "white", mb: 2, fontWeight: 600 }}
              >
                Application Submitted Successfully!
              </Typography>
              <Typography variant="h6" sx={{ color: "rgba(255,255,255,0.9)" }}>
                Thank you for your internship application. We'll review it and
                get back to you soon.
              </Typography>
              <Button
                variant="contained"
                sx={{
                  mt: 3,
                  bgcolor: "white",
                  color: "#667eea",
                  "&:hover": { bgcolor: "#f5f5f5" },
                }}
                onClick={() => setSubmitted(false)}
              >
                Submit Another Application
              </Button>
            </CardContent>
          </Card>
        </Fade>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: -2 }}>
        <Breadcrumb title="Internship training letter" items={bcrumb} />
        {/* <Breadcrumb title="Internship training letter" items={BCrumb}  titleIcon="material-symbols:change-circle" /> */}
      </Box>

      <form onSubmit={formik.handleSubmit}>
        {/* Personal Details Section */}
        <Card sx={{ mb: 4, overflow: "visible" }}>
          {/* Organization Details Section */}
          <Grid
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              // border: "2px solid black",
              mt: -2,
              p: 2,
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 600,
                color: theme.palette.text.primary,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <NotificationsActiveIcon color="primary" />
              View Submitted Application Form
            </Typography>

            <Button
              onClick={handleOpenModal}
              variant="outlined"
              color="primary"
              startIcon={<GavelIcon />}
              sx={{
                borderRadius: 2,
                transition: "all 0.2s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: `0 4px 8px ${alpha(
                    theme.palette.primary.main,
                    0.2
                  )}`,
                },
              }}
            >
              Application Form
            </Button>

            <ApplicationForm
              open={openModal}
              onClose={handleCloseModal}
              onAccept={() => console.log("User accepted terms")}
              onDecline={() => console.log("User declined terms")}
            />

          </Grid>
          <Divider sx={{ mb: 2 }} />
          <Box
            sx={(theme) => ({
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              p: 3,
            })}
          >


            <Typography
              variant="h5"
              sx={{
                color: "white",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
              }}
            >
              <Business sx={{ mr: 2 }} />
              Organisation Details
            </Typography>
          </Box>
          <CardContent sx={{ p: 4 }}>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Area of Interest"
                  name="areaOfInterest"
                  value={formik.values.areaOfInterest}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.areaOfInterest &&
                    Boolean(formik.errors.areaOfInterest)
                  }
                  helperText={
                    formik.touched.areaOfInterest &&
                    formik.errors.areaOfInterest
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <InterestsIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Organisation Name"
                  name="organizationName"
                  value={formik.values.organizationName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.organizationName &&
                    Boolean(formik.errors.organizationName)
                  }
                  helperText={
                    formik.touched.organizationName &&
                    formik.errors.organizationName
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Business color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Organisation Website"
                  name="organizationWebsite"
                  value={formik.values.organizationWebsite}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.organizationWebsite &&
                    Boolean(formik.errors.organizationWebsite)
                  }
                  helperText={
                    formik.touched.organizationWebsite &&
                    formik.errors.organizationWebsite
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Language color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Organisation Address"
                  name="organizationAddress"
                  value={formik.values.organizationAddress}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.organizationAddress &&
                    Boolean(formik.errors.organizationAddress)
                  }
                  helperText={
                    formik.touched.organizationAddress &&
                    formik.errors.organizationAddress
                  }
                  required
                  multiline
                  rows={2}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOn color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField
                  fullWidth
                  label="Organisation City"
                  name="organizationCity"
                  value={formik.values.organizationCity}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.organizationCity &&
                    Boolean(formik.errors.organizationCity)
                  }
                  helperText={
                    formik.touched.organizationCity &&
                    formik.errors.organizationCity
                  }
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationCityIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField
                  fullWidth
                  label="Organisation State"
                  name="organizationState"
                  value={formik.values.organizationState}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.organizationState &&
                    Boolean(formik.errors.organizationState)
                  }
                  helperText={
                    formik.touched.organizationState &&
                    formik.errors.organizationState
                  }
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PublicIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField
                  fullWidth
                  label="Organisation Country"
                  name="organizationCountry"
                  value={formik.values.organizationCountry}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.organizationCountry &&
                    Boolean(formik.errors.organizationCountry)
                  }
                  helperText={
                    formik.touched.organizationCountry &&
                    formik.errors.organizationCountry
                  }
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PublicIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Organisation Pincode"
                  name="organizationPincode"
                  value={formik.values.organizationPincode}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.organizationPincode &&
                    Boolean(formik.errors.organizationPincode)
                  }
                  helperText={
                    formik.touched.organizationPincode &&
                    formik.errors.organizationPincode
                  }
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PinDropIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl
                  fullWidth
                  required
                  error={
                    formik.touched.internshipType &&
                    Boolean(formik.errors.internshipType)
                  }
                >
                  <InputLabel>Type of Internship</InputLabel>
                  <Select
                    name="internshipType"
                    value={formik.values.internshipType}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    input={
                      <OutlinedInput
                        label="Type of Internship"
                        startAdornment={
                          <InputAdornment position="start">
                            <WorkOutlineIcon color="primary" />
                          </InputAdornment>
                        }
                      />
                    }
                  >
                    {internshipTypes.map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </Select>
                  {formik.touched.internshipType &&
                    formik.errors.internshipType && (
                      <Typography variant="caption" color="error">
                        {formik.errors.internshipType}
                      </Typography>
                    )}
                </FormControl>
              </Grid>
            </Grid>

            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                Duration of the Internship
              </Typography>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    name="durationFrom"
                    label="From"
                    type="date"
                    value={formik.values.durationFrom}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    required
                    InputLabelProps={{ shrink: true }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CalendarToday color="primary" />
                        </InputAdornment>
                      ),
                    }}
                    error={
                      formik.touched.durationFrom &&
                      Boolean(formik.errors.durationFrom)
                    }
                    helperText={
                      formik.touched.durationFrom && formik.errors.durationFrom
                    }
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    name="durationTo"
                    label="To"
                    type="date"
                    value={formik.values.durationTo}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    required
                    InputLabelProps={{ shrink: true }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <CalendarToday color="primary" />
                        </InputAdornment>
                      ),
                    }}
                    error={
                      formik.touched.durationTo &&
                      Boolean(formik.errors.durationTo)
                    }
                    helperText={
                      formik.touched.durationTo && formik.errors.durationTo
                    }
                  />
                </Grid>
              </Grid>
            </Box>

            <Box sx={{ mt: 4 }}>
              <FormLabel component="legend" sx={{ fontWeight: 600, mb: 2 }}>
                Mode of Application
              </FormLabel>
              <RadioGroup
                name="applicationMode"
                value={formik.values.applicationMode}
                onChange={formik.handleChange}
                row
              >
                <FormControlLabel
                  value="email"
                  control={<Radio />}
                  label="Via Email"
                />
                <FormControlLabel
                  value="hardcopy"
                  control={<Radio />}
                  label="Hard Copy"
                />
              </RadioGroup>
              {formik.values.applicationMode === "email" && (
                <Alert severity="info" sx={{ mt: 2 }}>
                  Dear Student, Please note that on approval, copy of your
                  letter will be shared with the company officials by university
                  via mail, keeping you in the CC.
                </Alert>
              )}{" "}
              {formik.values.applicationMode === "hardcopy" && (
                <Alert severity="info" sx={{ mt: 2 }}>
                  Dear Student, Please note that on approval, You can collect
                  the hard copy of the letter from training and placement office
                  of your school.
                </Alert>
              )}
            </Box>

            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Organisation Offer Letter
              </Typography>
              <input
                id="offer-letter-upload"
                name="organizationOfferLetter"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.currentTarget.files?.[0];
                  const validTypes = [
                    "application/pdf",
                    "image/jpeg",
                    "image/png",
                    "image/jpg",
                  ];

                  if (!file) return;
                  if (!validTypes.includes(file.type)) {
                    alert("Only PDF, JPG, JPEG, PNG files are allowed.");
                    return;
                  }
                  if (file.size > 500 * 1024) {
                    alert("File size must be less than 500KB.");
                    return;
                  }

                  formik.setFieldValue("organizationOfferLetter", file);
                }}
              />
              <label htmlFor="offer-letter-upload">
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<Upload />}
                  sx={{ mb: 1 }}
                >
                  Choose File
                </Button>
              </label>

              {formik.values.organizationOfferLetter && (
                <Chip
                  label={(formik.values.organizationOfferLetter as File).name}
                  color="success"
                  sx={{ ml: 2 }}
                />
              )}

              <Alert severity="info" sx={{ mt: 2 }}>
                Accepted formats include PDF, JPG, JPEG, and PNG. The file size
                should be under 500KB.
              </Alert>
            </Box>
          </CardContent>
          {/* Authority Details Section */}
          <Box
            sx={(theme) => ({
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              p: 3,
            })}
          >
            <Typography
              variant="h5"
              sx={{
                color: "white",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
              }}
            >
              <Person sx={{ mr: 2 }} />
              Authority Details
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.9)", mt: 1 }}
            >
              Details of the organisation authority is required to mention on
              the application
            </Typography>
          </Box>
          <CardContent sx={{ p: 4 }}>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  name="authorityName"
                  label="Authority Name"
                  value={formik.values.authorityName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person color="primary" />
                      </InputAdornment>
                    ),
                  }}
                  error={
                    formik.touched.authorityName &&
                    Boolean(formik.errors.authorityName)
                  }
                  helperText={
                    formik.touched.authorityName && formik.errors.authorityName
                  }
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  name="authorityDesignation"
                  label="Authority Designation"
                  value={formik.values.authorityDesignation}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Business color="primary" />
                      </InputAdornment>
                    ),
                  }}
                  error={
                    formik.touched.authorityDesignation &&
                    Boolean(formik.errors.authorityDesignation)
                  }
                  helperText={
                    formik.touched.authorityDesignation &&
                    formik.errors.authorityDesignation
                  }
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  name="authorityEmail"
                  label="Authority Email"
                  type="email"
                  value={formik.values.authorityEmail}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email color="primary" />
                      </InputAdornment>
                    ),
                  }}
                  error={
                    formik.touched.authorityEmail &&
                    Boolean(formik.errors.authorityEmail)
                  }
                  helperText={
                    formik.touched.authorityEmail &&
                    formik.errors.authorityEmail
                  }
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  name="authorityPhone"
                  label="Authority Phone No."
                  value={formik.values.authorityPhone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Phone color="primary" />
                      </InputAdornment>
                    ),
                  }}
                  error={
                    formik.touched.authorityPhone &&
                    Boolean(formik.errors.authorityPhone)
                  }
                  helperText={
                    formik.touched.authorityPhone &&
                    formik.errors.authorityPhone
                  }
                />
              </Grid>
            </Grid>
          </CardContent>
          {/* <ApplicationForm /> */}
        </Card>

        {/* Submit Button */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Button
            type="submit"
            variant="contained"
            size="large"
            endIcon={<Send />}
            disabled={formik.isSubmitting || !formik.isValid}
            sx={(theme) => ({
              py: 2,
              px: 6,
              fontSize: "1.1rem",
              fontWeight: 600,
              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              "&:hover": {
                background: "#0085DB",
                transform: "translateY(-2px)",
                boxShadow: "0 8px 25px rgba(102, 126, 234, 0.3)",
              },
              transition: "all 0.3s ease",
            })}
          >
            Submit Application
          </Button>
        </Box>
      </form>
    </Container >
  );
};

export default TrainingLetter;
