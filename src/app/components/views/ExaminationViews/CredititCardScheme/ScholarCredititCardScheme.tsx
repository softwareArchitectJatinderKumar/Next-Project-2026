"use client";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import * as Yup from "yup";
import {
  Box,
  Fade,
  Grid,
  Paper,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  useTheme,
  alpha,
  TextField,
  Typography,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Stack,
  Alert,
  LinearProgress,
  IconButton,
  Tooltip,
  Avatar,
  ListItemText,
  ListItemIcon,
  List,
  ListItem,
  Tabs,
  InputAdornment,
  useMediaQuery,
  Snackbar,
} from "@mui/material";

import React, { useState } from "react";
import ErrorIcon from "@mui/icons-material/Error";
import HelpIcon from "@mui/icons-material/Help";
import BuildIcon from "@mui/icons-material/Build";
import SchoolIcon from "@mui/icons-material/School";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PersonIcon from "@mui/icons-material/Person";
import BadgeIcon from "@mui/icons-material/Badge";
import ReceiptIcon from "@mui/icons-material/Receipt";
import DocumentScannerIcon from "@mui/icons-material/DocumentScanner";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import RefreshIcon from "@mui/icons-material/Refresh";
import DownloadIcon from "@mui/icons-material/Download";
import TimelineIcon from "@mui/icons-material/Timeline";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import CancelIcon from "@mui/icons-material/Cancel";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useFormik } from "formik";

const ScholarCreditCardScheme = () => {
  const [activeTab, setActiveTab] = React.useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<{
    [key: string]: File | null;
  }>({
    disbursementDetails: null,
    academicTranscript: null,
    sanctionLetter: null,
    bonafideCertificate: null,
    universityIdCard: null,
    aadhaarCard: null,
    signature: null,
  });
  const [uploadProgress, setUploadProgress] = useState<{
    [key: string]: number;
  }>({});

  // 2nd tab
  const theme = useTheme();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const isCompact = useMediaQuery(theme.breakpoints.down("lg"));

  // Sample application data
  const applicationData = [
    {
      id: 1,
      loanId: "4886952",
      amountSettled: 57100,
      utrTransaction: "N164323500213612",
      recommendationSSV: "Recommended",
      remarksSSV: "Recommended",
      recommendationAccount: "Recommended",
      receiptNo: "87239",
      dateSettled: "11 Jul 2023",
      status: "Approved",
    },
    {
      id: 2,
      loanId: "4886952",
      amountSettled: 57100,
      utrTransaction: "N037242868175166",
      recommendationSSV: "Recommended",
      remarksSSV: "Recommended",
      recommendationAccount: "Recommended",
      receiptNo: "258323",
      dateSettled: "20 Feb 2024",
      status: "Approved",
    },
    {
      id: 3,
      loanId: "4886952",
      amountSettled: 57100,
      utrTransaction: "N152243066755972",
      recommendationSSV: "Recommended",
      remarksSSV: "Recommended",
      recommendationAccount: "Recommended",
      receiptNo: "LPU/14.1/RECT(LTFS)/",
      dateSettled: "13 Jun 2024",
      status: "Approved",
    },
    {
      id: 4,
      loanId: "4886952",
      amountSettled: 57100,
      utrTransaction: "N081232381457648",
      recommendationSSV: "Recommended",
      remarksSSV: "Recommended",
      recommendationAccount: "Recommended",
      receiptNo: "JV.93, 210821",
      dateSettled: "19 Apr 2023",
      status: "Approved",
    },
    {
      id: 5,
      loanId: "4886952",
      amountSettled: 57100,
      utrTransaction: "N003253490435569",
      recommendationSSV: "Recommended",
      remarksSSV: "Recommended",
      recommendationAccount: "Recommended",
      receiptNo: "LPU/14.1/RECT(LTFS)/",
      dateSettled: "17 Jan 2025",
      status: "Approved",
    },
    {
      id: 6,
      loanId: "4886952",
      amountSettled: 57100,
      utrTransaction: "HDFCN52025070431186853",
      recommendationSSV: "In Process",
      remarksSSV: "---",
      recommendationAccount: "In Process",
      receiptNo: "---",
      dateSettled: "---",
      status: "In Process",
    },
  ];

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "approved":
        return { color: "#4caf50", bgcolor: alpha("#4caf50", 0.1) };
      case "in process":
        return { color: "#ff9800", bgcolor: alpha("#ff9800", 0.1) };
      case "rejected":
        return { color: "#f44336", bgcolor: alpha("#f44336", 0.1) };
      default:
        return { color: "#757575", bgcolor: alpha("#757575", 0.1) };
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "approved":
        return <AssignmentTurnedInIcon fontSize="small" />;
      case "in process":
        return <HourglassEmptyIcon fontSize="small" />;
      case "rejected":
        return <CancelIcon fontSize="small" />;
      default:
        return <TimelineIcon fontSize="small" />;
    }
  };

  const filteredData = applicationData.filter((app) => {
    const matchesSearch =
      app.loanId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.utrTransaction.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.receiptNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || app.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const bcrumb = [
    {
      to: "/dashboard",
      title: "Dashboard",
      icon: "ic:baseline-home",
    },
    {
      title: "Students Credit Card Scheme",
    },
  ];

  const handleFileUpload = (field: string, file: File | null) => {
    if (file && file.size < 500 * 1024) {
      // Simulate upload progress
      setUploadProgress((prev) => ({ ...prev, [field]: 0 }));
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          const newProgress = (prev[field] || 0) + 10;
          if (newProgress >= 100) {
            clearInterval(interval);
            setUploadedFiles((prevFiles) => ({
              ...prevFiles,
              [field]: file,
            }));
            return { ...prev, [field]: 100 };
          }
          return { ...prev, [field]: newProgress };
        });
      }, 100);
    } else {
      alert("File size exceeds 500KB or is not selected.");
    }
  };

  const handleFileDelete = (field: string) => {
    setUploadedFiles((prev) => ({
      ...prev,
      [field]: null,
    }));
    setUploadProgress((prev) => ({
      ...prev,
      [field]: 0,
    }));
  };

  const documentFields = [
    {
      key: "disbursementDetails",
      label: "Disbursement details copy from Bihar Govt. Portal",
      icon: <DocumentScannerIcon />,
      required: true,
      color: "#1976d2",
    },
    {
      key: "sanctionLetter",
      label: "Sanction Letter issued by state govt.",
      icon: <BadgeIcon />,
      required: true,
      color: "#f57c00",
    },
    {
      key: "academicTranscript",
      label:
        "Provisional Academic Transcript/Promotion Letter/Qualifying Exam Certificate(s)",
      icon: <SchoolIcon />,
      required: true,
      color: "#388e3c",
    },
    {
      key: "bonafideCertificate",
      label:
        "Bonafide Certificate/Fee Structure/Demand Letter (issued by Account Deptt.)",
      icon: <ReceiptIcon />,
      required: true,
      color: "#7b1fa2",
    },
    {
      key: "universityIdCard",
      label: "University ID Card",
      icon: <BadgeIcon />,
      required: true,
      color: "#d32f2f",
    },
    {
      key: "aadhaarCard",
      label: "Aadhaar Card",
      icon: <PersonIcon />,
      required: true,
      color: "#0288d1",
    },
    {
      key: "signature",
      label: "Signature",
      icon: <PersonIcon />,
      required: true,
      color: "#5d4037",
    },
  ];

  const bankOptions = [
    "State Bank of India",
    "Punjab National Bank",
    "Bank of Baroda",
    "Indian Bank",
    "Central Bank of India",
    "Union Bank of India",
    "Canara Bank",
    "HDFC Bank",
    "ICICI Bank",
    "Axis Bank",
  ];

  const accountOptions = [
    "10291092471908",
    "21913481902410",
    "49102410904194",
    "89479085759835",
  ];
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const validationSchema = Yup.object().shape({
    aadharCardNo: Yup.string()
      .required("Aadhaar Card No. is required")
      .matches(/^\d{12}$/, "Aadhaar Card No. must be 12 digits"),
    bankName: Yup.string().required("Bank Name is required"),
    bankAccountNo: Yup.string()
      .required("Bank Account No. is required")
      .matches(
        /^\d{10,16}$/,
        "Bank Account No. must be between 10 to 16 digits"
      ),
    transactionDate: Yup.date()
      .required("Transaction Date is required")
      .nullable(),
    loanRegistrationNumber: Yup.string().required(
      "Loan Registration Number is required"
    ),
    loanAmount: Yup.number()
      .required("Loan Amount is required")
      .positive("Loan Amount must be a positive number"),
    utrTransactionNo: Yup.string().required("UTR/Transaction No. is required"),
  });

  const formik = useFormik({
    initialValues: {
      aadharCardNo: "",
      bankName: "",
      bankAccountNo: "",
      transactionDate: "",
      loanRegistrationNumber: "",
      loanAmount: "",
      utrTransactionNo: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted", values, "Uploaded Files", uploadedFiles);
    },
  });
  // why we use name => 
  const [form, setForm] = useState({
    name: "",
    age: "",
    kns: "",

  })
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success", // 'success', 'info', 'warning', 'error'
  });

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Box>
      {/* BreeadCrumb */}
      <Box sx={{ mb: 0 }}>
        <Grid container spacing={1}>
          <Grid 
           size={{ xs: 12 }}
          >
            <Breadcrumb title="ScholarShip Credit Card Scheme" items={bcrumb} />
          </Grid>
        </Grid>
        <Paper
          elevation={1}
          sx={{ borderRadius: 2, mb: 4, overflow: "hidden" }}
        >
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{
              "& .MuiTab-root": {
                py: 2.5,
                transition: "all 0.3s ease",
                fontWeight: 500,
              },
              "& .Mui-selected": {
                fontWeight: 600,
                color: "#1976d2",
              },
              "& .MuiTabs-indicator": {
                height: 3,
                borderRadius: "3px 3px 0 0",
                background: "linear-gradient(90deg, #1976d2 0%, #42a5f5 100%)",
              },
            }}
          >
            <Tab
              icon={<SchoolIcon />}
              label="New Application"
              iconPosition="start"
              sx={{ flexDirection: "row", gap: 1 }}
            />
            <Tab
              icon={<BuildIcon />}
              label="Application Status"
              iconPosition="start"
              sx={{ flexDirection: "row", gap: 1 }}
            />
          </Tabs>
        </Paper>
        <form onSubmit={formik.handleSubmit}>
          <Box sx={{ display: activeTab === 0 ? "block" : "none" }}>
            <Fade in={activeTab === 0} timeout={800}>
              <Box>
                {/* Transaction Details Section */}
                <Card sx={{ mb: 4, borderRadius: 3 }}>
                  <CardHeader
                    avatar={
                      <Avatar
                        sx={{ bgcolor: "#1976d2", width: 48, height: 48 }}
                      >
                        <CreditCardIcon />
                      </Avatar>
                    }
                    title={
                      <Typography
                        variant="h5"
                        sx={{ fontWeight: 600, color: "#1976d2" }}
                      >
                        Transaction Details
                      </Typography>
                    }
                    subheader={
                      <Typography variant="body2" color="text.secondary">
                        Please provide your banking and transaction information
                      </Typography>
                    }
                    sx={{ pb: 1 }}
                  />
                  <Divider sx={{ mx: 2 }} />
                  <CardContent sx={{ pt: 3 }}>
                    <Grid container spacing={3}>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                          fullWidth
                          label="Aadhaar Card No."
                          name="aadharCardNo"
                          value={formik.values.aadharCardNo}
                          // onChange={(e) => handleInputChange('aadhaarCardNo', e.target.value)}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.aadharCardNo &&
                            Boolean(formik.errors.aadharCardNo)
                          }
                          helperText={
                            formik.touched.aadharCardNo &&
                            formik.errors.aadharCardNo
                          }
                          variant="outlined"
                          InputProps={{
                            startAdornment: (
                              <PersonIcon sx={{ mr: 1, color: "#666" }} />
                            ),
                          }}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 2,
                              transition: "all 0.3s ease",
                              "&:hover": {
                                boxShadow:
                                  "0 4px 12px rgba(25, 118, 210, 0.15)",
                              },
                            },
                          }}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                          fullWidth
                          name="loanRegistrationNumber"
                          label="Loan Registration Number"
                          value={formik.values.loanRegistrationNumber}
                          // onChange={(e) => handleInputChange('loanRegistrationNumber', e.target.value)}
                          onChange={formik.handleChange}
                          variant="outlined"
                          error={
                            formik.touched.loanRegistrationNumber &&
                            Boolean(formik.errors.loanRegistrationNumber)
                          }
                          helperText={
                            formik.touched.loanRegistrationNumber &&
                            formik.errors.loanRegistrationNumber
                          }
                          InputProps={{
                            startAdornment: (
                              <ReceiptIcon sx={{ mr: 1, color: "#666" }} />
                            ),
                          }}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 2,
                              transition: "all 0.3s ease",
                              "&:hover": {
                                boxShadow:
                                  "0 4px 12px rgba(25, 118, 210, 0.15)",
                              },
                            },
                          }}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <FormControl fullWidth variant="outlined">
                          <InputLabel>Bank Name</InputLabel>
                          <Select
                            value={formik.values.bankName}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={
                              formik.touched.bankName &&
                              Boolean(formik.errors.bankName)
                            }
                            // helperText={
                            //   formik.touched.bankName && formik.errors.bankName
                            // }
                            name="bankName"
                            // onChange={(e) =>
                            //   handleInputChange("bankName", e.target.value)
                            // }
                            label="Bank Name"
                            startAdornment={
                              <AccountBalanceIcon
                                sx={{ mr: 1, color: "#666" }}
                              />
                            }
                            sx={{
                              borderRadius: 2,
                              transition: "all 0.3s ease",
                              "&:hover": {
                                boxShadow:
                                  "0 4px 12px rgba(25, 118, 210, 0.15)",
                              },
                            }}
                          >
                            {bankOptions.map((bank) => (
                              <MenuItem key={bank} value={bank}>
                                <ListItemIcon>
                                  {/* <AccountBalanceIcon fontSize="small" /> */}
                                </ListItemIcon>
                                <ListItemText primary={bank} />
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                          fullWidth
                          label="Loan Amount"
                          name="loanAmount"
                          value={formik.values.loanAmount}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          variant="outlined"
                          error={
                            formik.touched.loanAmount &&
                            Boolean(formik.errors.loanAmount)
                          }
                          helperText={
                            formik.touched.loanAmount &&
                            formik.errors.loanAmount
                          }
                          type="number"
                          InputProps={{
                            startAdornment: (
                              <Typography sx={{ mr: 1, color: "#666" }}>
                                ₹
                              </Typography>
                            ),
                          }}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 2,
                              transition: "all 0.3s ease",
                              "&:hover": {
                                boxShadow:
                                  "0 4px 12px rgba(25, 118, 210, 0.15)",
                              },
                            },
                          }}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <FormControl fullWidth variant="outlined">
                          <InputLabel>Bank Account No.</InputLabel>
                          <Select
                            value={formik.values.bankAccountNo}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={
                              formik.touched.bankAccountNo &&
                              Boolean(formik.errors.bankAccountNo)
                            }
                            // helperText={
                            //   formik.touched.bankAccountNo &&
                            //   formik.errors.bankAccountNo
                            // }
                            label="Bank Account No."
                            name="bankAccountNo"
                            startAdornment={
                              <CreditCardIcon sx={{ mr: 1, color: "#666" }} />
                            }
                            sx={{
                              borderRadius: 2,
                              transition: "all 0.3s ease",
                              "&:hover": {
                                boxShadow:
                                  "0 4px 12px rgba(25, 118, 210, 0.15)",
                              },
                            }}
                          >
                            {accountOptions.map((account) => (
                              <MenuItem key={account} value={account}>
                                {/* <ListItemIcon></ListItemIcon> */}
                                <ListItemText primary={account} />
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                          fullWidth
                          label="UTR/Transaction No."
                          name="utrTransactionNo"
                          value={formik.values.utrTransactionNo}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.utrTransactionNo &&
                            Boolean(formik.errors.utrTransactionNo)
                          }
                          helperText={
                            formik.touched.utrTransactionNo &&
                            formik.errors.utrTransactionNo
                          }
                          // onChange={(e) =>
                          //   handleInputChange("utrTransactionNo", e.target.value)
                          // }
                          variant="outlined"
                          InputProps={{
                            startAdornment: (
                              <ReceiptIcon sx={{ mr: 1, color: "#666" }} />
                            ),
                          }}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 2,
                              transition: "all 0.3s ease",
                              "&:hover": {
                                boxShadow:
                                  "0 4px 12px rgba(25, 118, 210, 0.15)",
                              },
                            },
                          }}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField
                          fullWidth
                          label="Transaction Date"
                          type="date"
                          name="transactionDate"
                          value={formik.values.transactionDate}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.transactionDate &&
                            Boolean(formik.errors.transactionDate)
                          }
                          helperText={
                            formik.touched.transactionDate &&
                            formik.errors.transactionDate
                          }
                          // onChange={(e) =>
                          //   handleInputChange("transactionDate", e.target.value)
                          // }
                          variant="outlined"
                          InputLabelProps={{
                            shrink: true,
                          }}
                          InputProps={{
                            startAdornment: (
                              <CalendarTodayIcon
                                sx={{ mr: 1, color: "#666" }}
                              />
                            ),
                          }}
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 2,
                              transition: "all 0.3s ease",
                              "&:hover": {
                                boxShadow:
                                  "0 4px 12px rgba(25, 118, 210, 0.15)",
                              },
                            },
                          }}
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>

                {/* Documents Section */}
                <Card
                  sx={{
                    mb: 4,
                    borderRadius: 3,
                    // boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                  }}
                >
                  <CardHeader
                    avatar={
                      <Avatar
                        sx={{ bgcolor: "#1976D2", width: 48, height: 48 }}
                      >
                        <AttachFileIcon />
                      </Avatar>
                    }
                    title={
                      <Typography
                        variant="h5"
                        sx={{ fontWeight: 600, color: "#1976D2" }}
                      >
                        Documents Upload
                      </Typography>
                    }
                    subheader={
                      <Typography variant="body2" color="text.secondary">
                        Please upload all required documents (Max 500KB, JPG/PDF
                        format)
                      </Typography>
                    }
                    sx={{ pb: 1 }}
                  />
                  <Divider sx={{ mx: 2 }} />
                  <CardContent sx={{ pt: 3 }}>
                    <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
                      <Typography variant="body2">
                        <strong>Important:</strong> File size should not exceed
                        500 KB and must be in JPG/PDF format. The dimensions of
                        the signature should be less than 150 x 150 and must be
                        in JPG format.
                      </Typography>
                    </Alert>

                    <Grid container spacing={2}>
                      {documentFields.map((doc) => (
                        <Grid size={{ xs: 12, sm: 12, md: 6 }} key={doc.key}>
                          <Paper
                            elevation={2}
                            sx={{
                              p: { xs: 2, sm: 3 },
                              borderRadius: 3,
                            }}
                          >
                            <Stack spacing={2}>
                              {/* Label & Avatar Section */}
                              <Box
                                display="flex"
                                alignItems="center"
                                gap={1}
                                flexWrap="wrap"
                              >
                                <Avatar
                                  sx={{
                                    bgcolor: doc.color,
                                    width: 32,
                                    height: 32,
                                  }}
                                >
                                  {doc.icon}
                                </Avatar>
                                <Typography
                                  variant="h6"
                                  sx={{
                                    fontWeight: 500,
                                    fontSize: { xs: "0.9rem", sm: "1rem" },
                                    flexGrow: 1,
                                  }}
                                >
                                  {doc.label}
                                </Typography>
                                {doc.required && (
                                  <Chip
                                    label="Required"
                                    size="small"
                                    color="error"
                                    sx={{ ml: "auto" }}
                                  />
                                )}
                              </Box>

                              {/* Uploaded File Preview */}
                              {uploadedFiles[doc.key] ? (
                                <Box>
                                  <Box
                                    display="flex"
                                    alignItems="center"
                                    gap={1}
                                    sx={{
                                      p: 2,
                                      bgcolor: "#f8f9fa",
                                      borderRadius: 2,
                                      border: "1px solid #e9ecef",
                                      flexWrap: "wrap",
                                    }}
                                  >
                                    <CheckCircleIcon
                                      sx={{ color: "#4caf50" }}
                                    />
                                    <Typography
                                      variant="body2"
                                      sx={{
                                        flex: 1,
                                        fontWeight: 500,
                                        minWidth: "0",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        whiteSpace: "nowrap",
                                      }}
                                    >
                                      {uploadedFiles[doc.key]?.name}
                                    </Typography>
                                    <Stack direction="row" spacing={1}>
                                      <Tooltip title="View File">
                                        <IconButton
                                          size="small"
                                          color="primary"
                                        >
                                          <VisibilityIcon fontSize="small" />
                                        </IconButton>
                                      </Tooltip>
                                      <Tooltip title="Delete File">
                                        <IconButton
                                          size="small"
                                          color="error"
                                          onClick={() =>
                                            handleFileDelete(doc.key)
                                          }
                                        >
                                          <DeleteIcon fontSize="small" />
                                        </IconButton>
                                      </Tooltip>
                                    </Stack>
                                  </Box>
                                </Box>
                              ) : (
                                <Box>
                                  {/* Upload Progress */}
                                  {uploadProgress[doc.key] > 0 &&
                                    uploadProgress[doc.key] < 100 && (
                                      <Box sx={{ mb: 2 }}>
                                        <LinearProgress
                                          variant="determinate"
                                          value={uploadProgress[doc.key]}
                                          sx={{ borderRadius: 1, height: 6 }}
                                        />
                                        <Typography
                                          variant="caption"
                                          color="text.secondary"
                                        >
                                          Uploading... {uploadProgress[doc.key]}
                                          %
                                        </Typography>
                                      </Box>
                                    )}

                                  {/* Upload Button */}
                                  <Button
                                    variant="outlined"
                                    component="label"
                                    startIcon={<CloudUploadIcon />}
                                    fullWidth
                                    sx={{
                                      py: 1.5,
                                      borderRadius: 2,
                                      borderStyle: "dashed",
                                      borderWidth: 2,
                                      transition: "all 0.3s ease",
                                      fontSize: { xs: "0.85rem", sm: "1rem" },
                                      "&:hover": {
                                        borderStyle: "solid",
                                        bgcolor: "primary.main",
                                        color: "white",
                                      },
                                    }}
                                  >
                                    Choose File
                                    <input
                                      type="file"
                                      hidden
                                      accept=".jpg,.jpeg,.pdf"
                                      onChange={(e) => {
                                        const file =
                                          e.target.files?.[0] || null;
                                        handleFileUpload(doc.key, file);
                                        formik.setFieldValue(doc.key, file);
                                      }}
                                    />
                                  </Button>
                                </Box>
                              )}
                            </Stack>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>

                    {/* Submit Button */}
                    <Box
                      display="flex"
                      flexDirection={{ xs: "column", sm: "row" }}
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mt: 4, mb: 2, gap: { xs: 2, sm: 0 } }}
                    >
                      <Button
                        variant="contained"
                        size="medium"
                        type="submit"
                        disabled={
                          !formik.isValid ||
                          formik.isSubmitting ||
                          Object.values(formik.values).some((val) => !val) || // ensures all values filled
                          Object.keys(uploadedFiles).length <
                            documentFields.length // all uploads done
                        }
                        onClick={() =>
                          setSnackbar({
                            open: true,
                            message: "Application submitted successfully!",
                            severity: "success",
                          })
                        }
                        startIcon={<CheckCircleIcon />}
                        sx={{
                          px: { xs: 2, sm: 6 },
                          py: 1.5,
                          borderRadius: 3,
                          fontSize: "1rem",
                          fontWeight: 600,
                          background: "#1976D2",
                          width: { xs: "100%", sm: "auto" },
                        }}
                      >
                        Submit Application
                      </Button>

                      <Button
                        variant="outlined"
                        size="medium"
                        type="reset"
                        onClick={(e) => {
                          formik.handleReset(e);

                          setSnackbar({
                            open: true,
                            message: "Form has been reset!",
                            severity: "info",
                          });
                        }}
                        startIcon={<RefreshIcon />}
                        sx={{
                          px: { xs: 2, sm: 6 },
                          py: 1.5,
                          borderRadius: 3,
                          fontSize: "1rem",
                          fontWeight: 600,
                          background: "#f5f5f5",
                          color: "#333",
                          width: { xs: "100%", sm: "auto" },
                        }}
                      >
                        Reset
                      </Button>
                      <Snackbar
                        open={snackbar.open}
                        autoHideDuration={3000}
                        onClose={handleCloseSnackbar}
                        anchorOrigin={{
                          vertical: "bottom",
                          horizontal: "center",
                        }}
                      >
                        <Alert
                          onClose={handleCloseSnackbar}
                          severity={
                            snackbar.severity as
                              | "success"
                              | "info"
                              | "warning"
                              | "error"
                          }
                          sx={{ width: "100%" }}
                        >
                          {snackbar.message}
                        </Alert>
                      </Snackbar>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            </Fade>
          </Box>
        </form>
      </Box>

      {isCompact ? (
        <React.Fragment>
          <Box sx={{ display: activeTab === 1 ? "block" : "none" }}>
            <Fade in={activeTab === 1} timeout={800}>
              <Box>
                <Grid container spacing={3} sx={{ mb: 3 }}>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: alpha("#4caf50", 0.05),
                        border: "1px solid",
                        borderColor: alpha("#4caf50", 0.2),
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                          sx={{ bgcolor: "#4caf50", width: 40, height: 40 }}
                        >
                          <AssignmentTurnedInIcon />
                        </Avatar>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, color: "#4caf50" }}
                          >
                            {
                              applicationData.filter(
                                (app) => app.status === "Approved"
                              ).length
                            }
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Approved
                          </Typography>
                        </Box>
                      </Box>
                    </Card>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: alpha("#ff9800", 0.05),
                        border: "1px solid",
                        borderColor: alpha("#ff9800", 0.2),
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                          sx={{ bgcolor: "#ff9800", width: 40, height: 40 }}
                        >
                          <HourglassEmptyIcon />
                        </Avatar>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, color: "#ff9800" }}
                          >
                            {
                              applicationData.filter(
                                (app) => app.status === "In Process"
                              ).length
                            }
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            In Process
                          </Typography>
                        </Box>
                      </Box>
                    </Card>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: alpha("#2196f3", 0.05),
                        border: "1px solid",
                        borderColor: alpha("#2196f3", 0.2),
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                          sx={{ bgcolor: "#2196f3", width: 40, height: 40 }}
                        >
                          <TimelineIcon />
                        </Avatar>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, color: "#2196f3" }}
                          >
                            {applicationData.length}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Total Applications
                          </Typography>
                        </Box>
                      </Box>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: alpha("#9c27b0", 0.05),
                        border: "1px solid",
                        borderColor: alpha("#9c27b0", 0.2),
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                          sx={{ bgcolor: "#9c27b0", width: 40, height: 40 }}
                        >
                          <CreditCardIcon />
                        </Avatar>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, color: "#9c27b0" }}
                          >
                            ₹
                            {applicationData
                              .reduce((sum, app) => sum + app.amountSettled, 0)
                              .toLocaleString()}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Total Amount
                          </Typography>
                        </Box>
                      </Box>
                    </Card>
                  </Grid>
                  <Card sx={{ mb: 3, borderRadius: 2 }}>
                    <CardContent>
                      <Grid container spacing={2} alignItems="center">
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                          <TextField
                            fullWidth
                            placeholder="Search by Loan ID, UTR, or Receipt..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <SearchIcon />
                                </InputAdornment>
                              ),
                            }}
                            sx={{
                              "& .MuiOutlinedInput-root": { borderRadius: 2 },
                            }}
                          />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                          <FormControl fullWidth>
                            <InputLabel>Status Filter</InputLabel>
                            <Select
                              value={statusFilter}
                              onChange={(e) => setStatusFilter(e.target.value)}
                              label="Status Filter"
                              startAdornment={
                                <FilterListIcon sx={{ mr: 1, color: "#666" }} />
                              }
                              sx={{ borderRadius: 2 }}
                            >
                              <MenuItem value="all">All Status</MenuItem>
                              <MenuItem value="approved">Approved</MenuItem>
                              <MenuItem value="in process">In Process</MenuItem>
                              <MenuItem value="rejected">Rejected</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 12, md: 5 }}>
                          <Box display="flex" gap={1} justifyContent="flex-end">
                            <Button
                              variant="outlined"
                              startIcon={<DownloadIcon />}
                              sx={{ borderRadius: 2 }}
                            >
                              Export
                            </Button>
                            {/* <Button
                        variant="contained"
                        startIcon={<RefreshIcon />}
                        sx={{ borderRadius: 2 }}
                      >
                        Refresh
                      </Button> */}
                          </Box>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid container spacing={2}>
                  {filteredData
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((app, index) => (
                      <Grid size={{ xs: 12 }} key={app.id}>
                        <Card
                          sx={{
                            p: 2,
                            borderLeft: `4px solid ${
                              getStatusColor(app.status).color
                            }`,
                            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                            borderRadius: 2,
                          }}
                        >
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            mb={1}
                          >
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 600, color: "#1976d2" }}
                            >
                              Loan ID: {app.loanId}
                            </Typography>

                            <Chip
                              icon={getStatusIcon(app.status)}
                              label={app.status}
                              size="small"
                              sx={{
                                ...getStatusColor(app.status),
                                fontWeight: 600,
                                "& .MuiChip-icon": { color: "inherit" },
                              }}
                            />
                          </Box>

                          <Typography variant="body2">
                            <b>Amount Settled:</b> ₹
                            {app.amountSettled.toLocaleString()}
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{ wordBreak: "break-all" }}
                          >
                            <b>UTR:</b> {app.utrTransaction}
                          </Typography>

                          <Typography variant="body2">
                            <b>SSV Recommendation:</b> {app.recommendationSSV}
                          </Typography>

                          <Typography variant="body2">
                            <b>SSV Remarks:</b> {app.remarksSSV}
                          </Typography>

                          <Typography variant="body2">
                            <b>Account Dept. Recommendation:</b>{" "}
                            {app.recommendationAccount}
                          </Typography>

                          <Typography variant="body2">
                            <b>Receipt No:</b> {app.receiptNo}
                          </Typography>

                          <Typography variant="body2">
                            <b>Date Settled:</b> {app.dateSettled}
                          </Typography>
                        </Card>
                      </Grid>
                    ))}
                </Grid>
              </Box>
            </Fade>
          </Box>
        </React.Fragment>
      ) : (
        <Box>
          <Box sx={{ display: activeTab === 1 ? "block" : "none" }}>
            <Fade in={activeTab === 1} timeout={800}>
              <Box>
                {/* Status Overview Cards */}
                <Grid container spacing={3} sx={{ mb: 3 }}>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: alpha("#4caf50", 0.05),
                        border: "1px solid",
                        borderColor: alpha("#4caf50", 0.2),
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                          sx={{ bgcolor: "#4caf50", width: 40, height: 40 }}
                        >
                          <AssignmentTurnedInIcon />
                        </Avatar>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, color: "#4caf50" }}
                          >
                            {
                              applicationData.filter(
                                (app) => app.status === "Approved"
                              ).length
                            }
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Approved
                          </Typography>
                        </Box>
                      </Box>
                    </Card>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: alpha("#ff9800", 0.05),
                        border: "1px solid",
                        borderColor: alpha("#ff9800", 0.2),
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                          sx={{ bgcolor: "#ff9800", width: 40, height: 40 }}
                        >
                          <HourglassEmptyIcon />
                        </Avatar>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, color: "#ff9800" }}
                          >
                            {
                              applicationData.filter(
                                (app) => app.status === "In Process"
                              ).length
                            }
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            In Process
                          </Typography>
                        </Box>
                      </Box>
                    </Card>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: alpha("#2196f3", 0.05),
                        border: "1px solid",
                        borderColor: alpha("#2196f3", 0.2),
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                          sx={{ bgcolor: "#2196f3", width: 40, height: 40 }}
                        >
                          <TimelineIcon />
                        </Avatar>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, color: "#2196f3" }}
                          >
                            {applicationData.length}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Total Applications
                          </Typography>
                        </Box>
                      </Box>
                    </Card>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: alpha("#9c27b0", 0.05),
                        border: "1px solid",
                        borderColor: alpha("#9c27b0", 0.2),
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                          sx={{ bgcolor: "#9c27b0", width: 40, height: 40 }}
                        >
                          <CreditCardIcon />
                        </Avatar>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, color: "#9c27b0" }}
                          >
                            ₹
                            {applicationData
                              .reduce((sum, app) => sum + app.amountSettled, 0)
                              .toLocaleString()}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Total Amount
                          </Typography>
                        </Box>
                      </Box>
                    </Card>
                  </Grid>
                </Grid>

                {/* Filters and Search */}

                <Card sx={{ mb: 3, borderRadius: 2 }}>
                  <CardContent>
                    <Grid container spacing={2} alignItems="center">
                      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                        <TextField
                          fullWidth
                          placeholder="Search by Loan ID, UTR, or Receipt..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <SearchIcon />
                              </InputAdornment>
                            ),
                          }}
                          sx={{
                            "& .MuiOutlinedInput-root": { borderRadius: 2 },
                          }}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <FormControl fullWidth>
                          <InputLabel>Status Filter</InputLabel>
                          <Select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            label="Status Filter"
                            startAdornment={
                              <FilterListIcon sx={{ mr: 1, color: "#666" }} />
                            }
                            sx={{ borderRadius: 2 }}
                          >
                            <MenuItem value="all">All Status</MenuItem>
                            <MenuItem value="approved">Approved</MenuItem>
                            <MenuItem value="in process">In Process</MenuItem>
                            <MenuItem value="rejected">Rejected</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>

                      <Grid size={{ xs: 12, sm: 12, md: 5 }}>
                        <Box display="flex" gap={1} justifyContent="flex-end">
                          <Button
                            variant="outlined"
                            startIcon={<DownloadIcon />}
                            sx={{ borderRadius: 2 }}
                          >
                            Export
                          </Button>
                          {/* <Button
                        variant="contained"
                        startIcon={<RefreshIcon />}
                        sx={{ borderRadius: 2 }}
                      >
                        Refresh
                      </Button> */}
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>

                {/* Applications Table */}
                <Card
                  sx={{
                    borderRadius: 3,
                    overflow: "hidden",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                  }}
                >
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                          <TableCell sx={{ fontWeight: 600, color: "#1976d2" }}>
                            Sr. No.
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: "#1976d2" }}>
                            Loan ID
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: "#1976d2" }}>
                            Amount Settled
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: "#1976d2" }}>
                            UTR/Transaction No
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: "#1976d2" }}>
                            Recommendation By SSV Department
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: "#1976d2" }}>
                            Remarks By SSV Department
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: "#1976d2" }}>
                            Recommendation By Account Department
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: "#1976d2" }}>
                            Receipt No.
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: "#1976d2" }}>
                            Date Of Amount Settled
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: "#1976d2" }}>
                            Final Status
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredData
                          .slice(
                            page * rowsPerPage,
                            page * rowsPerPage + rowsPerPage
                          )
                          .map((app, index) => (
                            <TableRow
                              key={app.id}
                              sx={{
                                "&:hover": { bgcolor: alpha("#1976d2", 0.04) },
                                "&:nth-of-type(odd)": {
                                  bgcolor: "rgba(0, 0, 0, 0.02)",
                                },
                              }}
                            >
                              <TableCell>
                                {page * rowsPerPage + index + 1}
                              </TableCell>
                              <TableCell>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 500, color: "#1976d2" }}
                                >
                                  {app.loanId}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 500 }}
                                >
                                  ₹{app.amountSettled.toLocaleString()}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    fontFamily: "monospace",
                                    fontSize: "0.8rem",
                                  }}
                                >
                                  {app.utrTransaction}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Chip
                                  label={app.recommendationSSV}
                                  size="small"
                                  color={
                                    app.recommendationSSV === "Recommended"
                                      ? "success"
                                      : "warning"
                                  }
                                  sx={{ fontWeight: 500 }}
                                />
                              </TableCell>
                              <TableCell>
                                <Chip
                                  label={app.remarksSSV}
                                  size="small"
                                  color={
                                    app.remarksSSV === "Recommended"
                                      ? "success"
                                      : "default"
                                  }
                                  sx={{ fontWeight: 500 }}
                                />
                              </TableCell>
                              <TableCell>
                                <Chip
                                  label={app.recommendationAccount}
                                  size="small"
                                  color={
                                    app.recommendationAccount === "Recommended"
                                      ? "success"
                                      : "warning"
                                  }
                                  sx={{ fontWeight: 500 }}
                                />
                              </TableCell>
                              <TableCell>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 500 }}
                                >
                                  {app.receiptNo}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 500 }}
                                >
                                  {app.dateSettled}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Chip
                                  icon={getStatusIcon(app.status)}
                                  label={app.status}
                                  size="small"
                                  sx={{
                                    ...getStatusColor(app.status),
                                    fontWeight: 600,
                                    "& .MuiChip-icon": {
                                      color: "inherit",
                                    },
                                  }}
                                />
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    component="div"
                    count={filteredData.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    sx={{ borderTop: "1px solid #e0e0e0" }}
                  />
                </Card>
              </Box>
            </Fade>
          </Box>
        </Box>
      )}
    </Box>
  );
};
export default ScholarCreditCardScheme;


