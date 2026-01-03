"use client";
import React, { useState } from "react";
import { useCertificate } from "../context/CertificateContext";
import {
  Stepper,
  Step,
  StepLabel,
  Typography,
  Stack,
  Button,
  Box,
  useTheme,
  useMediaQuery,
  Grid,
  Paper,
  Divider,
} from "@mui/material";
import ChildCard from "@/app/components/shared/ChildCard";
import DeliveryAddressMode from "./DeliveryMode";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import DescriptionIcon from "@mui/icons-material/Description";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const steps = [
  { label: "Cart" },
  { label: "Billing & address" },
  { label: "Payment" },
];

const Myaddress = [
  {
    id: 1,
    name: "Self",
  },
  {
    id: 2,
    name: "By an authorized person",
  },
  {
    id: 3,
    name: "By Post & scan copy",
  },
];
type ConsentInfo = {
  studentName?: string;
  authorizedPerson?: string;
  fatherName?: string;
  guardianName?: string;
  idProof?: string;
};
type PostalAddress = {
  name?: string;
  country?: string;
  mobileNo?: number;
  state?: string;
  city?: string;
  pin?: string;
  address?: string;
};

const CheckoutSteps = () => {
  const { selectedCertificates, total } = useCertificate();
  const [addressSelected, setAddressSelected] = useState(false);
  const [deliveryOption, setDeliveryOption] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<string>("");

  const [consentInfo, setConsentInfo] = useState<ConsentInfo>({});

  const [postalAddress, setPostalAddress] = useState<PostalAddress>({});

  const [deliveryMode, setDeliveryMode] = React.useState<number | null>(null);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [deliveryCharge, setDeliveryCharge] = useState<number>(0);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // 📱 Detect small screens

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };
  const handleBack = () => setActiveStep((prev) => prev - 1);
  const handleReset = () => setActiveStep(0);

  const handleAddress = (id: number) => {
    setDeliveryMode(id);
    setAddressSelected(true);
  };
  console.log("Delivery Option:", deliveryOption);
  console.log("Payment Method:", paymentMethod);

  return (
    <Box my={3}>
      {/* 🔷 Responsive Stepper Wrapper */}
      <Box sx={{ width: "100%", mb: 3 }}>
        <Stepper
          activeStep={activeStep}
          alternativeLabel={!isMobile}
          sx={{
            width: "100%",
            "& .MuiStep-root": {
              flex: 1,
            },
            "& .MuiStepLabel-label": {
              fontWeight: 600,
              color: "text.primary",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              flexDirection: "row", // Make label and icon side by side
              whiteSpace: "nowrap",
            },
            "& .MuiStepIcon-root.Mui-completed": {
              color: theme.palette.success.main,
            },
            "& .MuiStepIcon-root.Mui-active": {
              color: theme.palette.primary.main,
            },
          }}
        >
          {steps.map((step, index) => (
            <Step key={index}>
              <StepLabel icon={null}>
                <Typography variant="body1">{step.label}</Typography>
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      {/* 🔶 Step Content */}

      {activeStep === 0 ? (
        <>
          <ChildCard>
            <Box p={2}>
              <Typography variant="h5" fontWeight={600} mb={3}>
                Order Summary
              </Typography>

              {selectedCertificates.length > 0 ? (
                selectedCertificates.map((item, index) => (
                  <Stack
                    key={index}
                    direction="row"
                    justifyContent="space-between"
                    mb={1}
                  >
                    <Typography>{item.name}</Typography>
                    <Typography>₹{item.price}</Typography>
                  </Stack>
                ))
              ) : (
                <Typography>No certificates selected.</Typography>
              )}

              <Divider sx={{ my: 2 }} />

              {/* <Stack direction="row" justifyContent="space-between" mb={3}>
                <Typography variant="h6" fontWeight={400}>
                  Sub Total
                </Typography>
                <Typography variant="h6">₹{total}</Typography>
              </Stack>

              <Stack direction="row" justifyContent="space-between" mb={3}>
                <Typography variant="h6" fontWeight={400}>
                  Shipping
                </Typography>
                <Typography variant="h6">Free</Typography>
              </Stack> */}

              <Stack direction="row" justifyContent="space-between" mb={3}>
                <Typography variant="h6">Total</Typography>
                <Typography variant="h5" color="success.main">
                  ₹{total}
                </Typography>
              </Stack>
            </Box>
          </ChildCard>
        </>
      ) : null}

      {activeStep === 1 ? (
        <>
          <Grid container spacing={3} mb={3} mt={1}>
            {Myaddress.map((address) => (
              <Grid
                key={address.id}
                size={{ xs: 12, sm: 4 }}
                onClick={() => handleAddress(address.id)}
              >
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    cursor: "pointer",
                    borderColor:
                      deliveryMode === address.id ? "primary.main" : "grey.300",
                    backgroundColor:
                      deliveryMode === address.id
                        ? "primary.light"
                        : "grey.100",
                    position: "relative",
                    transition: "all 0.3s ease-in-out",
                    "&:hover": {
                      borderColor: "primary.main",
                      backgroundColor: "primary.light",
                    },
                  }}
                >
                  <Typography variant="h6" align="center" mb={1}>
                    {address.name}
                  </Typography>

                  {/* ✅ Tick Icon for selected */}
                  {deliveryMode === address.id && (
                    <CheckCircleIcon
                      color="primary"
                      sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                      }}
                    />
                  )}
                </Paper>
              </Grid>
            ))}

            {deliveryMode !== null && (
              <Grid size={{ xs: 12 }}>
                <DeliveryAddressMode
                  deliveryMode={deliveryMode}
                  onNext={handleNext}
                  setDeliveryOption={setDeliveryOption}
                  setPaymentMethod={setPaymentMethod}
                  setConsentInfo={setConsentInfo}
                  setPostalAddress={setPostalAddress}
                  setDeliveryCharge={setDeliveryCharge}
                />
              </Grid>
            )}
          </Grid>

          {/* Order Summary Card below remains the same */}
          <ChildCard>
            <Box p={2}>
              <Typography variant="h5" fontWeight={600} mb={3}>
                Order Summary
              </Typography>
              <Stack direction="row" justifyContent="space-between" mb={3}>
                <Typography variant="h6" fontWeight={400}>
                  Sub Total
                </Typography>
                <Typography variant="h6">₹{total}</Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between" mb={3}>
                <Typography variant="h6" fontWeight={400}>
                  Shipping
                </Typography>
                <Typography variant="h6">Free</Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between" mb={3}>
                <Typography variant="h6">Total</Typography>
                <Typography variant="h5" color="success.main">
                  ₹{total}
                </Typography>
              </Stack>
            </Box>
          </ChildCard>
        </>
      ) : null}

      {activeStep === 2 ? (
        <ChildCard>
          <Box sx={{ p: { xs: 2, md: 6 } }}>
            {/* Header */}
            <Box sx={{ textAlign: "center", mb: 3 }}>
              <Typography
                variant="h4"
                fontWeight={600}
                sx={{
                  background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                  backgroundClip: "text",
                  // WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: "transparent",
                  mb: 0,
                }}
              >
                🧾 Review Your Order
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Please review your order details before proceeding
              </Typography>
            </Box>

            {/* Delivery Details Card */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                mb: 3,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 1,
                background:
                  "linear-gradient(135deg, #ffffffff 0%, #ffffffff 100%)",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                  }}
                >
                  <LocalShippingIcon
                    sx={{ color: "white", fontSize: "1.2rem" }}
                  />
                </Box>
                <Typography variant="h6" fontWeight={600} color="text.primary">
                  Delivery Information
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box
                    sx={{
                      p: 2,
                      backgroundColor: "rgba(25, 118, 210, 0.05)",
                      borderRadius: 1,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontWeight: 500 }}
                    >
                      DELIVERY MODE
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {Myaddress.find((addr) => addr.id === deliveryMode)?.name}
                    </Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box
                    sx={{
                      p: 2,
                      backgroundColor: "rgba(25, 118, 210, 0.05)",
                      borderRadius: 1,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontWeight: 500 }}
                    >
                      DELIVERY OPTION
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {deliveryOption}
                    </Typography>
                  </Box>
                </Grid>
                {/* <Grid size={{ xs: 12, md: 4 }}>
                  <Box
                    sx={{
                      p: 2,
                      backgroundColor: "rgba(25, 118, 210, 0.05)",
                      borderRadius: 1,
                    }}
                  >
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontWeight: 500 }}
                    >
                      PAYMENT METHOD
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {paymentMethod}
                    </Typography>
                  </Box>
                </Grid> */}
              </Grid>
            </Paper>

            {/* Conditional Consent Info */}
            {deliveryMode === 2 && (
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  mb: 3,
                  border: "1px solid",
                  borderColor: "warning.light",
                  borderRadius: 1,
                  background:
                    "linear-gradient(135deg, #ffffffff 0%, #ffffffff 100%)",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mr: 2,
                    }}
                  >
                    <AssignmentIndIcon
                      sx={{ color: "white", fontSize: "1.2rem" }}
                    />
                  </Box>
                  <Typography
                    variant="h6"
                    fontWeight={600}
                    color="text.primary"
                  >
                   Authorized Person
                  </Typography>
                </Box>

                <Grid container spacing={2}>
                  {[
                    { label: "Student Name", value: consentInfo?.studentName },
                    {
                      label: "Authorized Person",
                      value: consentInfo?.authorizedPerson,
                    },
                    { label: "Father's Name", value: consentInfo?.fatherName },
                    {
                      label: "Guardian Name",
                      value: consentInfo?.guardianName,
                    },
                    { label: "ID Proof", value: consentInfo?.idProof },
                  ].map((item, index) => (
                    <Grid size={{ xs: 12, md: 6 }} key={index}>
                      <Box sx={{ p: 1.5 }}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ fontWeight: 500 }}
                        >
                          {item.label.toUpperCase()}
                        </Typography>
                        <Typography variant="body1" fontWeight={500}>
                          {item.value || "—"}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            )}

            {/* Conditional Postal Address */}
            {deliveryMode === 3 && (
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  mb: 3,
                  border: "1px solid black",
                  borderColor: "divider",
                  borderRadius: 1,
                  background:
                    "linear-gradient(135deg, #ffffffff 0%, #ffffffff 100%)",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mr: 2,
                    }}
                  >
                    <LocationOnIcon
                      sx={{ color: "white", fontSize: "1.2rem" }}
                    />
                  </Box>
                  <Typography
                    variant="h6"
                    fontWeight={600}
                    color="text.primary"
                  >
                    Postal Address
                  </Typography>
                </Box>

                <Grid container spacing={0}>
                  {[
                    { label: "Name", value: postalAddress?.name, span: 6 },
                    {
                      label: "Mobile",
                      value: postalAddress?.mobileNo,
                      span: 6,
                    },
                    {
                      label: "Country",
                      value: postalAddress?.country,
                      span: 6,
                    },
                    { label: "State", value: postalAddress?.state, span: 6 },
                    { label: "City", value: postalAddress?.city, span: 6 },
                    { label: "Pin Code", value: postalAddress?.pin, span: 6 },
                    {
                      label: "Address",
                      value: postalAddress?.address,
                      span: 12,
                    },
                  ].map((item, index) => (
                    <Grid size={{ xs: 12, md: item.span }} key={index}>
                      <Box sx={{ p: 1.5 }}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ fontWeight: 500 }}
                        >
                          {item.label.toUpperCase()}
                        </Typography>
                        <Typography variant="body1" fontWeight={500}>
                          {item.value}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            )}

            {/* Certificates Summary */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                mb: 2,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 1,
                background:
                  "linear-gradient(135deg, #ffffffff 0%, #ffffffff 100%)",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                  }}
                >
                  <DescriptionIcon
                    sx={{ color: "white", fontSize: "1.2rem" }}
                  />
                </Box>
                <Typography variant="h6" fontWeight={600} color="text.primary">
                  Selected Certificates
                </Typography>
              </Box>

              <Stack spacing={0}>
                {selectedCertificates.map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      p: 2,
                      backgroundColor: " #ffffffff",
                      borderRadius: 1,
                      border: "1px solid #ffffffff",
                    }}
                  >
                    <Typography variant="body1" fontWeight={500}>
                      {item.name}
                    </Typography>
                    <Typography
                      variant="h6"
                      fontWeight={600}
                      sx={{
                        color: "success.main",
                        background: "rgba(76, 175, 80, 0.1)",
                        px: 2,
                        py: 0.5,
                        borderRadius: 1,
                      }}
                    >
                      ₹{item.price}
                    </Typography>
                  </Box>
                ))}
                {deliveryCharge > 0 && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      p: 2,
                      backgroundColor: " #ffffffff",
                      borderRadius: 1,
                      border: "1px solid #eeeeee",
                    }}
                  >
                    <Typography variant="body1" fontWeight={500}>
                      Delivery Charge
                    </Typography>
                    <Typography
                      variant="h6"
                      fontWeight={600}
                      sx={{
                        color: "success.main",
                        background: "rgba(188, 219, 189, 0.1)",
                        px: 2,
                        py: 0.5,
                        borderRadius: 1,
                      }}
                    >
                      ₹{deliveryCharge}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Paper>

            {/* Total Summary */}
            <Paper
              elevation={2}
              sx={{
                p: 3,
                background:
                  "linear-gradient(135deg, #ffffffff 0%, #ffffffff 100%)",
                color: "white",
                borderRadius: 1,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ color: "rgba(0, 0, 0, 0.9)", mb: 0.5 }}
                  >
                    Total Amount
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "rgba(0, 0, 0, 0.7)" }}
                  >
                    Including all applicable charges
                  </Typography>
                </Box>
                <Typography
                  variant="h4"
                  fontWeight={700}
                  sx={{
                    background: "rgba(255, 0, 0, 0.2)",
                    px: 3,
                    py: 1,
                    borderRadius: 2,
                    backdropFilter: "blur(10px)",
                  }}
                >
                  ₹{total + deliveryCharge}
                </Typography>
              </Box>
            </Paper>
          </Box>
        </ChildCard>
      ) : null}

      <Stack direction="row" justifyContent="space-between" mt={3}>
        <Button onClick={handleBack} disabled={activeStep === 0}>
          Back
        </Button>

        <Button
          variant="contained"
          onClick={() => {
            if (activeStep === steps.length - 1) {
              // 🔽 Call your place order logic here
              alert("Order placed successfully!");
              handleReset(); // Optional: reset after placing order
            } else {
              handleNext();
            }
          }}
          disabled={activeStep === 1 && !addressSelected}
        >
          {activeStep === steps.length - 1
            ? "Place Order"
            : activeStep === 1 && !addressSelected
            ? "Select address to go next"
            : "Next"}
        </Button>
      </Stack>
    </Box>
  );
};

export default CheckoutSteps;
