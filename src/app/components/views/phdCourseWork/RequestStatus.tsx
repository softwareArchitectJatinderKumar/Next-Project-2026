"use client";

import React from "react";
import {
  Box,
  Typography,
  Stepper,
  Step,
  StepLabel,
  StepConnector,
  stepConnectorClasses,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import CancelIcon from "@mui/icons-material/Cancel";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import VerifiedIcon from '@mui/icons-material/Verified';

const CustomConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 12,
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor: "transparent",
    backgroundImage: "repeating-linear-gradient(90deg, #000 0px, #000 5px, transparent 5px, transparent 10px)",
    borderRadius: 1,
  },
  [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
    backgroundColor: "#4caf50",
    backgroundImage: "none",
  },
  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
    backgroundColor: "#4caf50",
    backgroundImage: "none",
  },
}));

export default function RequestStatus({
  CourseWorkStatus,
}: {
  CourseWorkStatus: string;
}) {
  const steps = ["Request", "PCWC Approval"];

  const getIcon = (stepName: string) => {
    if (stepName === "Request") return <CheckCircleOutlineIcon color="error" />;

    if (stepName === "PCWC Approval") {
      if (CourseWorkStatus === "") return <HourglassEmptyIcon color="disabled" />;
      if (CourseWorkStatus === "False") return <CancelIcon color="error" />;
      if (CourseWorkStatus === "True") return <VerifiedIcon color="success" />;
    }
  };

  // Determine active step based on status
  const getActiveStep = () => {
    if (CourseWorkStatus === "true") return 1; // Both steps completed
    if (CourseWorkStatus === "False" || CourseWorkStatus === "") return 0; // Only first step
    return -1;
  };

  return (
    <Box sx={{ width: "100%", position: "relative", py: 4 }}>
      <Stepper
        alternativeLabel
        activeStep={getActiveStep()}
        connector={<CustomConnector />}
      >
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel icon={getIcon(label)}>
              {label === "PCWC Approval" && CourseWorkStatus === ""
                ? "Pending"
                : label === "PCWC Approval" && CourseWorkStatus === "False"
                ? "Rejected"
                : label === "PCWC Approval" && CourseWorkStatus === "True"
                ? "Approved"
                : label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}