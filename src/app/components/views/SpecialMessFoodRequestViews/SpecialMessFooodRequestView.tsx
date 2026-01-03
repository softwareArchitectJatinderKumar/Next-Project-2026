"use client";
import React, { useEffect, useState, useRef } from "react";
import { useSession } from "next-auth/react";
import {
  Grid,
  Box,
  Typography,
  RadioGroup,
  FormControl,
  FormControlLabel,
  Radio,
  Checkbox,
  Button,
  FormHelperText,
  Card,
  Stack,
  Alert,
  Paper,
  Container,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
  Fade,
  Zoom,
  Chip,
  Divider,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import InfoIcon from "@mui/icons-material/Info";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ScheduleIcon from "@mui/icons-material/Schedule";
import LocalDiningIcon from "@mui/icons-material/LocalDining";
import LockIcon from "@mui/icons-material/Lock";
import WarningIcon from "@mui/icons-material/Warning";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useFormik } from "formik";
import * as Yup from "yup";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getHostelDetailAction } from "@/app/actions/SpecialFoodRequestAction/getHostelDetailAction";
import { saveMealDetailsAction } from "@/app/actions/SpecialFoodRequestAction/getsaveMealDetailsAction";
import { GetCheckAlreadyFilledFoodReqAction } from "@/app/actions/SpecialFoodRequestAction/GetCheckAlreadyFilledFoodReqAction";

const validationSchema = Yup.object({
  foodOption: Yup.string().required("Please select a food option"),
  mealCategory: Yup.string().when("foodOption", (val, schema) =>
    val ? schema.required("Please select a meal category") : schema
  ),
  mealType: Yup.string().when("mealCategory", {
    is: (val: any) => val === "I" || val === "S",
    then: (schema: Yup.StringSchema) =>
      schema.required("Please select a meal type"),
    otherwise: (schema: Yup.StringSchema) => schema,
  }),
  fromDate: Yup.date()
    .nullable()
    .when("mealCategory", {
      is: (val: string | undefined) => val !== "I" && val !== "S",
      then: (schema) => schema.required("Please select From Date"),
      otherwise: (schema) => schema,
    }),
  toDate: Yup.date()
    .nullable()
    .when("mealCategory", {
      is: (val: string | undefined) => val !== "I" && val !== "S",
      then: (schema) => schema.required("Please select To Date"),
      otherwise: (schema) => schema,
    }),
  guidelinesChecked: Yup.boolean().when("foodOption", {
    is: (val: any) => val !== "SP" && !!val,
    then: (schema: Yup.BooleanSchema) =>
      schema.oneOf([true], "Please read the guidelines"),
    otherwise: (schema: Yup.BooleanSchema) => schema,
  }),
});

const SpecialMessFoodRequestView: React.FC = () => {
  const { data: session } = useSession();
  const hasFetchedHostel = useRef(false);
  const [messName, setMessName] = useState("");
  const [description, setDescription] = useState("");
  const [hostelId, setHostelId] = useState<number | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [loadingHostel, setLoadingHostel] = useState(true);

  const formik = useFormik({ 
    initialValues: {
      foodOption: "",
      mealCategory: "",
      mealType: "",
      fromDate: null as Date | null,
      toDate: null as Date | null,
      guidelinesChecked: false,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        setInfoMessage(null);
        
        const payload = {
          foodOption: values.foodOption,
          mealCategory: values.mealCategory,
          mealType: values.mealType,
          fromDate: values.fromDate
            ? new Date(values.fromDate).toISOString().split("T")[0]
            : null,
          toDate: values.toDate
            ? new Date(values.toDate).toISOString().split("T")[0]
            : null,
          HostelId: hostelId,
          MessName: messName,
        };

        const token = session?.user?.token;
        if (!token) throw new Error('Token missing');

        const splitValue = token.split('NEXT2121ANG');
        const credentialsJson = JSON.stringify(payload);
        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const response1 = await GetCheckAlreadyFilled(Data);
        
        if (response1?.id) {
          setInfoMessage("⚠️ You have already submitted a meal request.");
          setLoading(false);
          return;
        }

        const response = await saveMealDetailsAction(Data);

        if (response?.status === "success" && response.ApiData) {
          const splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue[1]
          );
          const parsedData = JSON.parse(decryptedData);

          formik.resetForm();
          setActiveStep(0);
          setInfoMessage("✅ Meal selection submitted successfully!");
        } else {
          setInfoMessage("❌ Failed to submit data. Please try again.");
        }
      } catch (err) {
        console.error("Submission error:", err);
        setInfoMessage("❌ An error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    },
  });

  const GetCheckAlreadyFilled = async (Data: string) => {
    try {
      const qRes = await GetCheckAlreadyFilledFoodReqAction(Data);
      if (qRes?.status === "success" && qRes.ApiData) {
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          qRes.ApiData,
          splitValue[1]
        );
        const parsedRaw = JSON.parse(decryptedData);
        return Array.isArray(parsedRaw) ? parsedRaw[0] : parsedRaw;
      }
    } catch (e) {
      console.error("Error loading feedback data:", e);
    }
    return null;
  };

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    setFieldValue,
    handleSubmit,
    resetForm,
    setFieldTouched,
  } = formik;

  useEffect(() => {
    if (!hasFetchedHostel.current && session?.user?.token) {
      hasFetchedHostel.current = true;
      GetHostelDetail();
    }
  }, [session?.user?.token]);

  const GetHostelDetail = async () => {
    try {
      setLoadingHostel(true);
      const qRes = await getHostelDetailAction();
      if (qRes?.status === "success" && qRes.ApiData) {
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          qRes.ApiData,
          splitValue[1]
        );
        const parsed = JSON.parse(decryptedData);

        const payload = Array.isArray(parsed) ? parsed[0] : parsed;

        // Check if user has hostel and mess assigned
        const hasHostel = !!payload.hostelId;
        const hasMess = !!payload.messName;
        const hasDescription = !!payload.description;
        
        setIsAuthorized(hasHostel && hasMess && hasDescription);

        // Set the values
        setMessName(payload.messName ?? "");
        setDescription(payload.description ?? "");
        setHostelId(payload.hostelId ?? null);
      } else {
        setIsAuthorized(false);
      }
    } catch (e) {
      console.error("Error loading hostel details:", e);
      setIsAuthorized(false);
    } finally {
      setLoadingHostel(false);
    }
  };

  const getMealTypeOptions = () => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    if (values.mealCategory === "I") {
      const breakfastStart = 7 * 60 + 30;
      const breakfastEnd = 9 * 60 + 30;
      const lunchStart = 11 * 60 + 30;
      const lunchEnd = 15 * 60;
      const dinnerStart = 19 * 60 + 30;
      const dinnerEnd = 21 * 60 + 30;

      if (currentTime >= lunchStart && currentTime <= lunchEnd) {
        return [{ value: "L", label: "Lunch", time: "11:30 AM - 3:00 PM" }];
      } else if (currentTime >= dinnerStart && currentTime <= dinnerEnd) {
        return [{ value: "D", label: "Dinner", time: "7:30 PM - 9:30 PM" }];
      } else if (currentTime >= breakfastStart && currentTime <= breakfastEnd) {
        return [{ value: "B", label: "Breakfast", time: "7:30 AM - 9:30 AM" }];
      }
      return [];
    } else if (values.mealCategory === "S") {
      const breakfastStart = 19 * 60 + 30;
      const breakfastEnd = 21 * 60 + 30;
      const lunchStart = 7 * 60 + 30;
      const lunchEnd = 9 * 60 + 30;
      const dinnerStart = 11 * 60 + 30;
      const dinnerEnd = 15 * 60;

      if (currentTime >= breakfastStart && currentTime <= breakfastEnd) {
        return [{ value: "B", label: "Breakfast (Next Day)", time: "7:30 AM - 9:30 AM" }];
      } else if (currentTime >= lunchStart && currentTime <= lunchEnd) {
        return [{ value: "L", label: "Lunch (Next Day)", time: "11:30 AM - 3:00 PM" }];
      } else if (currentTime >= dinnerStart && currentTime <= dinnerEnd) {
        return [{ value: "D", label: "Dinner (Next Day)", time: "7:30 PM - 9:30 PM" }];
      }
      return [];
    }
    
    return [
      { value: "B", label: "Breakfast", time: "7:30 AM - 9:30 AM" },
      { value: "L", label: "Lunch", time: "11:30 AM - 3:00 PM" },
      { value: "D", label: "Dinner", time: "7:30 PM - 9:30 PM" },
    ];
  };

  const steps = [
    {
      label: 'Select Food Option',
      description: 'Choose your preferred meal type',
      condition: true,
    },
    {
      label: 'Meal Category',
      description: 'Select meal frequency',
      condition: !!values.foodOption,
    },
    {
      label: values.mealCategory === 'M' ? 'Select Dates' : 'Meal Type',
      description: values.mealCategory === 'M' ? 'Choose date range' : 'Select specific meal',
      condition: !!values.mealCategory,
    },
    {
      label: 'Confirmation',
      description: 'Review and submit',
      condition: values.foodOption !== 'SP' ? values.guidelinesChecked : true,
    },
  ];

  // Show loading state
  if (loadingHostel) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
          <CircularProgress size={60} sx={{ mb: 3 }} />
          <Typography variant="h6" color="text.secondary">
            Checking your authorization...
          </Typography>
        </Box>
      </Container>
    );
  }

  // Show unauthorized message
  if (isAuthorized === false) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          minHeight: '60vh',
          textAlign: 'center'
        }}>
          <Box sx={{ 
            width: 100, 
            height: 100, 
            borderRadius: '50%', 
            bgcolor: 'error.light',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 4
          }}>
            <LockIcon sx={{ fontSize: 48, color: 'error.main' }} />
          </Box>
          
          <Typography variant="h4" fontWeight={700} gutterBottom sx={{ color: 'error.main' }}>
            Access Denied
          </Typography>
          
          <Typography variant="h6" color="text.secondary" gutterBottom>
            You're Not Authorized
          </Typography>
          
          <Paper 
            elevation={3}
            sx={{ 
              p: 4, 
              mt: 4, 
              borderRadius: 3,
              maxWidth: 600,
              width: '100%',
              borderLeft: '6px solid',
              borderColor: 'error.main'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
              <WarningIcon sx={{ mr: 2, color: 'warning.main', mt: 0.5 }} />
              <Box>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Why can't I access this service?
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  The Special Mess Food Request service is exclusively available to students who:
                </Typography>
                <ul style={{ marginLeft: 20, color: 'text.secondary' }}>
                  <li><Typography variant="body2">Are currently residing in a university hostel</Typography></li>
                  <li><Typography variant="body2">Have an assigned mess facility</Typography></li>
                  <li><Typography variant="body2">Are enrolled in the current academic session</Typography></li>
                </ul>
              </Box>
            </Box>
            
            <Divider sx={{ my: 3 }} />
            
            <Grid container spacing={2}>
              <Grid size={{xs:12,md:6}}>
                <Paper 
                  sx={{ 
                    p: 2, 
                    bgcolor: 'grey.50',
                    borderRadius: 2,
                    height: '100%'
                  }}
                >
                  <Typography variant="subtitle2" fontWeight={600} color="text.secondary" gutterBottom>
                    Your Current Status:
                  </Typography>
                  <Stack spacing={1}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Hostel Assigned:</Typography>
                      <Chip 
                        label="No" 
                        size="small" 
                        color="error" 
                        variant="outlined"
                      />
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Mess Assigned:</Typography>
                      <Chip 
                        label="No" 
                        size="small" 
                        color="error" 
                        variant="outlined"
                      />
                    </Box>
                  </Stack>
                </Paper>
              </Grid>
              
              <Grid size={{xs:12,md:6}}>
                <Paper 
                  sx={{ 
                    p: 2, 
                    bgcolor: 'info.light',
                    borderRadius: 2,
                    height: '100%'
                  }}
                >
                  <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                    What to do next?
                  </Typography>
                  <Typography variant="body2" paragraph>
                    If you believe this is an error, please contact:
                  </Typography>
                  <Stack spacing={0.5}>
                    <Typography variant="body2">• Hostel Administration Office</Typography>
                    <Typography variant="body2">• Student Welfare Department</Typography>
                    <Typography variant="body2">• University Help Desk</Typography>
                  </Stack>
                </Paper>
              </Grid>
            </Grid>
            
            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => window.location.reload()}
                sx={{ borderRadius: 2 }}
              >
                Refresh Status
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={() => window.history.back()}
                sx={{ borderRadius: 2 }}
              >
                Go Back
              </Button>
            </Box>
          </Paper>
          
          <Paper 
            elevation={0}
            sx={{ 
              p: 3, 
              mt: 4, 
              borderRadius: 2,
              bgcolor: 'primary.light',
              color: 'primary.contrastText',
              maxWidth: 600,
              width: '100%'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <InfoIcon sx={{ mr: 1 }} />
              <Typography variant="subtitle2" fontWeight={600}>
                Quick Information
              </Typography>
            </Box>
            <Typography variant="body2">
              This service is specifically designed for hostel residents who need special dietary arrangements. 
              If you are a day scholar or non-hostelite, please visit the regular mess facilities.
            </Typography>
          </Paper>
        </Box>
      </Container>
    );
  }

  // Show authorized content
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header Section */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography 
          variant="h4" 
          component="h1" 
          fontWeight={700} 
          gutterBottom
          sx={{
            background: 'linear-gradient(45deg, #FF6B6B 30%, #4ECDC4 90%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Special Mess Food Request
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Request special meals according to your dietary needs
        </Typography>
        
        {/* Authorization Status Badge */}
        <Box sx={{ mt: 2 }}>
          <Chip 
            icon={<CheckCircleIcon />}
            label="Authorized Hostel Student"
            color="success"
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
        </Box>
      </Box>

      {/* Progress Stepper */}
      <Paper 
        elevation={0} 
        sx={{ 
          p: 3, 
          mb: 4, 
          borderRadius: 3,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
        }}
      >
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((step, index) => (
            <Step key={step.label} completed={index < activeStep}>
              <StepLabel 
                StepIconProps={{
                  sx: {
                    color: index <= activeStep ? 'white' : 'rgba(255,255,255,0.5)',
                    '&.Mui-completed': {
                      color: '#4ECDC4',
                    },
                  }
                }}
              >
                <Typography variant="subtitle2" fontWeight={600}>
                  {step.label}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  {step.description}
                </Typography>
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      {/* Info Cards Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{xs:12,md:4}}>
          <Zoom in={true}>
            <Card 
              elevation={0}
              sx={{ 
                p: 3, 
                borderRadius: 3,
                height: '100%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <RestaurantIcon sx={{ mr: 2, fontSize: 40 }} />
                <Box>
                  <Typography variant="h6" fontWeight={600}>Hostel Name</Typography>
                  <Typography variant="body1">{description || 'Not Available'}</Typography>
                </Box>
              </Box>
            </Card>
          </Zoom>
        </Grid>
        <Grid size={{xs:12,md:4}}>
          <Zoom in={true} style={{ transitionDelay: '100ms' }}>
            <Card 
              elevation={0}
              sx={{ 
                p: 3, 
                borderRadius: 3,
                height: '100%',
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <LocalDiningIcon sx={{ mr: 2, fontSize: 40 }} />
                <Box>
                  <Typography variant="h6" fontWeight={600}>Mess Name</Typography>
                  <Typography variant="body1">{messName || 'Not Available'}</Typography>
                </Box>
              </Box>
            </Card>
          </Zoom>
        </Grid>
        <Grid size={{xs:12,md:4}}>
          <Zoom in={true} style={{ transitionDelay: '200ms' }}>
            <Card 
              elevation={0}
              sx={{ 
                p: 3, 
                borderRadius: 3,
                height: '100%',
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <ScheduleIcon sx={{ mr: 2, fontSize: 40 }} />
                <Box>
                  <Typography variant="h6" fontWeight={600}>Current Time</Typography>
                  <Typography variant="body1">
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </Typography>
                </Box>
              </Box>
              <Button
                variant="contained"
                startIcon={<DownloadIcon />}
                component="a"
                href="https://ums.lpu.in/lpuums/Static%20Information/MenuforSickStudents.pdf"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  mt: 2,
                  background: 'rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(10px)',
                  '&:hover': {
                    background: 'rgba(255,255,255,0.3)',
                  },
                }}
              >
                Download Menu
              </Button>
            </Card>
          </Zoom>
        </Grid>
      </Grid>

      {/* Main Form */}
      <form onSubmit={handleSubmit} noValidate>
        <Stack spacing={3}>
          {/* Food Option Selection */}
          <Fade in={true}>
            <Paper elevation={2} sx={{ p: 4, borderRadius: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Box sx={{ 
                  width: 40, 
                  height: 40, 
                  borderRadius: '50%', 
                  bgcolor: 'primary.main', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  mr: 2,
                  color: 'white'
                }}>
                  1
                </Box>
                <Typography variant="h6" fontWeight={600}>
                  Select Your Food Option
                </Typography>
              </Box>
              
              <FormControl error={Boolean(touched.foodOption && errors.foodOption)} fullWidth>
                <RadioGroup
                  name="foodOption"
                  value={values.foodOption}
                  onChange={(e) => {
                    handleChange(e);
                    setActiveStep(1);
                  }}
                  onBlur={handleBlur}
                  sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}
                >
                  {[
                    { value: "SP", label: "Special Lite Food", description: "Light meals for health needs", color: "#4ECDC4" },
                    { value: "PB", label: "Packed Breakfast", description: "Take-away breakfast", color: "#FF6B6B" },
                    { value: "PL", label: "Packed Lunch", description: "Take-away lunch", color: "#45B7D1" },
                  ].map((option) => (
                    <Paper
                      key={option.value}
                      elevation={values.foodOption === option.value ? 8 : 2}
                      onClick={() => {
                        setFieldValue("foodOption", option.value);
                        setActiveStep(1);
                      }}
                      sx={{
                        flex: 1,
                        p: 3,
                        borderRadius: 2,
                        cursor: 'pointer',
                        border: values.foodOption === option.value ? `2px solid ${option.color}` : '2px solid transparent',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: 4,
                        },
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Radio
                          value={option.value}
                          checked={values.foodOption === option.value}
                          sx={{ mr: 1 }}
                        />
                        <Typography variant="subtitle1" fontWeight={600}>
                          {option.label}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {option.description}
                      </Typography>
                      {values.foodOption === option.value && (
                        <CheckCircleIcon 
                          sx={{ 
                            position: 'absolute', 
                            top: 8, 
                            right: 8, 
                            color: option.color,
                            animation: 'scaleIn 0.3s ease'
                          }}
                        />
                      )}
                    </Paper>
                  ))}
                </RadioGroup>
                {touched.foodOption && errors.foodOption && (
                  <FormHelperText sx={{ mt: 2 }}>{errors.foodOption}</FormHelperText>
                )}
              </FormControl>
            </Paper>
          </Fade>

          {/* Meal Category Selection */}
          {values.foodOption && (
            <Fade in={!!values.foodOption}>
              <Paper elevation={2} sx={{ p: 4, borderRadius: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Box sx={{ 
                    width: 40, 
                    height: 40, 
                    borderRadius: '50%', 
                    bgcolor: 'secondary.main', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    mr: 2,
                    color: 'white'
                  }}>
                    2
                  </Box>
                  <Typography variant="h6" fontWeight={600}>
                    Meal Category
                  </Typography>
                </Box>
                
                <FormControl error={Boolean(touched.mealCategory && errors.mealCategory)} fullWidth>
                  <RadioGroup
                    name="mealCategory"
                    value={values.mealCategory}
                    onChange={(e) => {
                      handleChange(e);
                      setActiveStep(2);
                    }}
                    onBlur={handleBlur}
                    sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}
                  >
                    {(() => {
                      const options = values.foodOption === "SP" 
                        ? [
                            { value: "I", label: "Instant Meal", description: "Available immediately", icon: "⚡" },
                            { value: "S", label: "Single Meal", description: "One-time meal", icon: "🍽️" },
                            { value: "M", label: "Multiple Meals", description: "Multiple days", icon: "📅" },
                          ]
                        : [
                            { value: "M", label: "Multiple Days", description: "Multiple days packed meal", icon: "📦" },
                          ];
                      
                      return options.map((option) => (
                        <Paper
                          key={option.value}
                          elevation={values.mealCategory === option.value ? 8 : 2}
                          onClick={() => {
                            setFieldValue("mealCategory", option.value);
                            setActiveStep(2);
                          }}
                          sx={{
                            flex: 1,
                            p: 3,
                            borderRadius: 2,
                            cursor: 'pointer',
                            border: values.mealCategory === option.value ? '2px solid #4ECDC4' : '2px solid transparent',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'translateY(-2px)',
                              boxShadow: 4,
                            },
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <Radio
                              value={option.value}
                              checked={values.mealCategory === option.value}
                              sx={{ mr: 1 }}
                            />
                            <Typography variant="h6" sx={{ mr: 1 }}>
                              {option.icon}
                            </Typography>
                            <Typography variant="subtitle1" fontWeight={600}>
                              {option.label}
                            </Typography>
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            {option.description}
                          </Typography>
                        </Paper>
                      ));
                    })()}
                  </RadioGroup>
                  {touched.mealCategory && errors.mealCategory && (
                    <FormHelperText sx={{ mt: 2 }}>{errors.mealCategory}</FormHelperText>
                  )}
                </FormControl>
              </Paper>
            </Fade>
          )}

          {/* Meal Type or Date Selection */}
          {values.mealCategory && (
            <Fade in={!!values.mealCategory}>
              <Paper elevation={2} sx={{ p: 4, borderRadius: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Box sx={{ 
                    width: 40, 
                    height: 40, 
                    borderRadius: '50%', 
                    bgcolor: 'info.main', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    mr: 2,
                    color: 'white'
                  }}>
                    3
                  </Box>
                  <Typography variant="h6" fontWeight={600}>
                    {values.mealCategory === 'M' ? 'Select Dates' : 'Select Meal Type'}
                  </Typography>
                </Box>

                {(values.mealCategory === "I" || values.mealCategory === "S") && (
                  <FormControl error={Boolean(touched.mealType && errors.mealType)} fullWidth>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      Available meal types based on current time:
                    </Typography>
                    
                    <RadioGroup
                      name="mealType"
                      value={values.mealType}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}
                    >
                      {getMealTypeOptions().map((option) => (
                        <Paper
                          key={option.value}
                          elevation={values.mealType === option.value ? 8 : 2}
                          onClick={() => setFieldValue("mealType", option.value)}
                          sx={{
                            flex: 1,
                            p: 3,
                            borderRadius: 2,
                            cursor: 'pointer',
                            border: values.mealType === option.value ? '2px solid #FF6B6B' : '2px solid transparent',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'translateY(-2px)',
                              boxShadow: 4,
                            },
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <Radio
                              value={option.value}
                              checked={values.mealType === option.value}
                              sx={{ mr: 1 }}
                            />
                            <Typography variant="subtitle1" fontWeight={600}>
                              {option.label}
                            </Typography>
                          </Box>
                          <Typography variant="body2" color="text.secondary">
                            {option.time}
                          </Typography>
                        </Paper>
                      ))}
                    </RadioGroup>
                    
                    {getMealTypeOptions().length === 0 && (
                      <Alert severity="warning" sx={{ mt: 2 }}>
                        {values.mealCategory === "I" 
                          ? "Instant meals are not available at this time. Please try again during meal hours."
                          : "Single meals are not available for booking at this time."}
                      </Alert>
                    )}
                    
                    {touched.mealType && errors.mealType && (
                      <FormHelperText sx={{ mt: 2 }}>{errors.mealType}</FormHelperText>
                    )}
                  </FormControl>
                )}

                {values.mealCategory === "M" && (
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <Grid container spacing={3}>
                      <Grid size={{xs:12,md:6}}>
                        <DatePicker
                          format="MM/dd/yyyy"
                          label="From Date"
                          value={values.fromDate}
                          onChange={(val) => {
                            setFieldValue("fromDate", val);
                            setActiveStep(3);
                          }}
                          onAccept={() => setFieldTouched("fromDate", true)}
                          slotProps={{
                            textField: {
                              fullWidth: true,
                              error: Boolean(touched.fromDate && errors.fromDate),
                              helperText: touched.fromDate && errors.fromDate,
                              sx: { '& .MuiOutlinedInput-root': { borderRadius: 2 } }
                            },
                          }}
                        />
                      </Grid>
                      <Grid size={{xs:12,md:6}}>
                        <DatePicker
                          format="MM/dd/yyyy"
                          label="To Date"
                          value={values.toDate}
                          onChange={(val) => {
                            setFieldValue("toDate", val);
                            setActiveStep(3);
                          }}
                          onAccept={() => setFieldTouched("toDate", true)}
                          slotProps={{
                            textField: {
                              fullWidth: true,
                              error: Boolean(touched.toDate && errors.toDate),
                              helperText: touched.toDate && errors.toDate,
                              sx: { '& .MuiOutlinedInput-root': { borderRadius: 2 } }
                            },
                          }}
                        />
                      </Grid>
                    </Grid>
                  </LocalizationProvider>
                )}
              </Paper>
            </Fade>
          )}

          {/* Guidelines Section */}
          {values.foodOption && values.foodOption !== "SP" && (
            <Fade in={!!values.foodOption && values.foodOption !== "SP"}>
              <Paper elevation={2} sx={{ p: 4, borderRadius: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Box sx={{ 
                    width: 40, 
                    height: 40, 
                    borderRadius: '50%', 
                    bgcolor: 'warning.main', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    mr: 2,
                    color: 'white'
                  }}>
                    4
                  </Box>
                  <Typography variant="h6" fontWeight={600}>
                    Guidelines & Confirmation
                  </Typography>
                </Box>
                
                <FormControl
                  error={Boolean(touched.guidelinesChecked && errors.guidelinesChecked)}
                  component="fieldset"
                  fullWidth
                >
                  <Paper
                    elevation={1}
                    sx={{ 
                      p: 3, 
                      mb: 3, 
                      borderRadius: 2,
                      bgcolor: 'grey.50',
                      border: '1px solid',
                      borderColor: 'grey.200',
                    }}
                  >
                    <Typography variant="body2" color="text.secondary" paragraph>
                      Please read the guidelines carefully before opting for packed meals:
                    </Typography>
                    <ul style={{ marginLeft: 20, color: 'text.secondary' }}>
                      <li><Typography variant="body2">Packed meals must be consumed within 2 hours</Typography></li>
                      <li><Typography variant="body2">Proper disposal of packaging is required</Typography></li>
                      <li><Typography variant="body2">Requests must be made at least 2 hours in advance</Typography></li>
                      <li><Typography variant="body2">No cancellations within 1 hour of meal time</Typography></li>
                    </ul>
                  </Paper>
                  
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="guidelinesChecked"
                        checked={values.guidelinesChecked}
                        onChange={(e) => {
                          handleChange(e);
                          setActiveStep(3);
                        }}
                        onBlur={handleBlur}
                        sx={{ '&.Mui-checked': { color: 'primary.main' } }}
                      />
                    }
                    label={
                      <Typography variant="body1">
                        I have read and understood the guidelines for packed meals
                      </Typography>
                    }
                    sx={{ mb: 2 }}
                  />
                  
                  {touched.guidelinesChecked && errors.guidelinesChecked && (
                    <FormHelperText sx={{ mb: 2 }}>{errors.guidelinesChecked}</FormHelperText>
                  )}
                  
                  <Button
                    component="a"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    href="https://ums.lpu.in/lpuums/Static%20Information/Guidelines to opt packed food.pdf"
                    startIcon={<DownloadIcon />}
                    sx={{ alignSelf: 'flex-start' }}
                  >
                    Download Full Guidelines PDF
                  </Button>
                </FormControl>
              </Paper>
            </Fade>
          )}

          {/* Messages */}
          {infoMessage && (
            <Fade in={!!infoMessage}>
              <Alert 
                severity={infoMessage.includes("✅") ? "success" : infoMessage.includes("⚠️") ? "warning" : "error"}
                sx={{ 
                  borderRadius: 2,
                  animation: 'slideIn 0.3s ease'
                }}
                onClose={() => setInfoMessage(null)}
              >
                {infoMessage}
              </Alert>
            </Fade>
          )}

          {/* Action Buttons */}
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: 3, 
              pt: 3,
              borderTop: '1px solid',
              borderColor: 'divider'
            }}
          >
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => {
                resetForm();
                setActiveStep(0);
                setInfoMessage(null);
              }}
              sx={{ 
                px: 6, 
                py: 1.5, 
                borderRadius: 2,
                fontWeight: 600,
                borderWidth: 2,
                '&:hover': { borderWidth: 2 }
              }}
            >
              Reset Form
            </Button>
            
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={loading}
              sx={{ 
                px: 6, 
                py: 1.5, 
                borderRadius: 2,
                fontWeight: 600,
                background: 'linear-gradient(45deg, #FF6B6B 30%, #4ECDC4 90%)',
                boxShadow: '0 3px 5px 2px rgba(255, 105, 135, .3)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #FF6B6B 40%, #4ECDC4 100%)',
                },
                minWidth: 150,
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                'Submit Request'
              )}
            </Button>
          </Box>

          {/* Quick Tips */}
          <Paper 
            elevation={0} 
            sx={{ 
              p: 3, 
              borderRadius: 2,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              mt: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <InfoIcon sx={{ mr: 1 }} />
              <Typography variant="subtitle2" fontWeight={600}>
                Quick Tips
              </Typography>
            </Box>
            <Typography variant="body2">
              • Instant meals are available immediately during current meal hours<br />
              • Single meals can be booked for the next available meal<br />
              • Multiple meals require selecting a date range<br />
              • Packed meals have specific guidelines for handling and consumption
            </Typography>
          </Paper>
        </Stack>
      </form>

      {/* Add custom animations */}
      <style jsx global>{`
        @keyframes scaleIn {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }
        
        @keyframes slideIn {
          from { 
            opacity: 0;
            transform: translateY(-10px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </Container>
  );
};

export default SpecialMessFoodRequestView;