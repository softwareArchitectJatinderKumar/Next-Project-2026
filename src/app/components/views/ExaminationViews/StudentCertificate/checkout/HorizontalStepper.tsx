// HorizontalStepper.tsx
import React from 'react';
import { Stepper, Step, StepLabel, Box, Button } from '@mui/material';
import { JSX } from 'react/jsx-runtime';

type Props = {
  children: React.ReactNode;
  steps: string[];
  activeStep: number;
  handleReset: () => void;
  finalStep: React.ReactNode;
};

const HorizontalStepper = ({ children, steps, activeStep, handleReset, finalStep }: Props): JSX.Element => {
  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
        {steps.map((label, index) => (
          <Step key={index}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <Box>
        {activeStep === steps.length ? (
          <Box>
            {finalStep}
            <Box mt={2}>
              <Button variant="outlined" onClick={handleReset}>
                Reset
              </Button>
            </Box>
          </Box>
        ) : (
          children
        )}
      </Box>
    </Box>
  );
};

export default HorizontalStepper;
