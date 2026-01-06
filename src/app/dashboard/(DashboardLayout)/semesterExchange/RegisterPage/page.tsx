"use client";
import React from 'react';
import PageContainer from '@/app/components/container/PageContainer';
import RegisterWizard from '@/app/components/views/semesterExchangeViews/RegisterView/RegisterWizard';
import RegisterPage from '@/app/components/views/semesterExchangeViews/RegisterView/RegisterWizard';

// Force dynamic rendering to prevent build-time window errors
export const dynamic = 'force-dynamic';

export default function Page() {
  return (
    <PageContainer title="Semester Exchange" description="Registration Portal">
      <RegisterPage />
    </PageContainer>
  );
}
// "use client";

// import React, { useState } from 'react';
// import { 
//   Box, Stepper, Step, StepLabel, Button, TextField, MenuItem, 
//   Typography, Card, CardContent, Divider, CircularProgress,
//   Alert, Backdrop, Container, Paper, Stack 
// } from '@mui/material';

// // RELATIVE IMPORT: Navigates from app/semester-exchange/register/ to actions/
// import { 
//   getApplicationDetails, 
//   getStudentDetailsWithMarks, 
//   submitFinalApplication 
// } from '../../../../actions/SemesterExchange/SemesterExchangeServices';

// const steps = ['Verify', 'Profile', 'Preferences', 'Submit'];

// export default function SemesterExchangeRegister() {
//   const [activeStep, setActiveStep] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [isEligible, setIsEligible] = useState(false);
//   const [gradeFCount, setGradeFCount] = useState(0);
//   const [student, setStudent] = useState<any>(null);

//   const [form, setForm] = useState({
//     registrationNo: '',
//     whatsappNo: '',
//     hasRelative: 'No',
//     passportStatus: 'No',
//     passportNo: ''
//   });

//   const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleCheck = async () => {
//     if (!form.registrationNo) return;
//     setLoading(true);
//     try {
//       const appCheck = await getApplicationDetails(form.registrationNo);
//       if (appCheck.data?.item1?.[0]?.applicationId > 0) {
//         alert("Application already exists.");
//         setLoading(false);
//         return;
//       }

//       const marksRes = await getStudentDetailsWithMarks(form.registrationNo);
//       if (marksRes.status === "success") {
//         const marks = marksRes.data?.item1 || [];
//         const fCount = marks.filter((m: any) => m.grade === 'F' || parseInt(m.gradeNum) <= 6).length;
//         setGradeFCount(fCount);
//         setStudent(marks[0]);

//         if (fCount === 0) {
//           setIsEligible(true);
//           setActiveStep(1);
//         }
//       }
//     } catch (e) { console.error(e); }
//     setLoading(false);
//   };

//   const onFinalSubmit = async () => {
//     setLoading(true);
//     const data = new FormData();
//     Object.entries(form).forEach(([k, v]) => data.append(k, v));
//     const res = await submitFinalApplication(data);
//     setLoading(false);
//     if (res.status === "success") {
//       alert("Submitted successfully!");
//       window.location.reload();
//     }
//   };

//   return (
//     <Container maxWidth="md" sx={{ py: 8 }}>
//       <Backdrop open={loading} sx={{ zIndex: 9999, color: '#fff' }}><CircularProgress color="inherit" /></Backdrop>
      
//       <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>
//         Semester Exchange Registration
//       </Typography>

//       <Stepper activeStep={activeStep} sx={{ mb: 5 }}>
//         {steps.map((label) => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
//       </Stepper>

//       {/* STEP 0: ELIGIBILITY */}
//       {activeStep === 0 && (
//         <Paper elevation={3} sx={{ p: 4, maxWidth: 450, mx: 'auto' }}>
//           <Stack spacing={3}>
//             <Typography variant="h6">Enter Registration Number</Typography>
//             <TextField fullWidth name="registrationNo" label="Registration No" onChange={handleInput} />
//             <Button variant="contained" size="large" onClick={handleCheck}>Verify Eligibility</Button>
//             {gradeFCount > 0 && (
//               <Alert severity="error">
//                 Not Eligible: {student?.studentName} has {gradeFCount} 'F' grades.
//               </Alert>
//             )}
//           </Stack>
//         </Paper>
//       )}

//       {/* STEP 1-3: FORM WIZARD */}
//       {isEligible && activeStep > 0 && (
//         <Card>
//           <CardContent sx={{ p: 4 }}>
//             <Stack spacing={4}>
//               {activeStep === 1 && (
//                 <Stack spacing={2}>
//                    <Typography variant="h6" color="primary">Student Information</Typography>
//                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
//                       <TextField fullWidth label="Name" value={student?.studentName} disabled variant="filled" />
//                       <TextField fullWidth label="Program" value={student?.programName} disabled variant="filled" />
//                    </Stack>
//                    <TextField fullWidth label="WhatsApp Number" name="whatsappNo" onChange={handleInput} />
//                 </Stack>
//               )}

//               {activeStep === 2 && (
//                 <Stack spacing={2}>
//                    <Typography variant="h6" color="primary">Preferences</Typography>
//                    <TextField select fullWidth label="Passport Status" name="passportStatus" value={form.passportStatus} onChange={handleInput}>
//                       <MenuItem value="Yes">Yes</MenuItem>
//                       <MenuItem value="No">No</MenuItem>
//                    </TextField>
//                    {form.passportStatus === 'Yes' && (
//                      <TextField fullWidth label="Passport Number" name="passportNo" onChange={handleInput} />
//                    )}
//                 </Stack>
//               )}

//               <Divider />
//               <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
//                 <Button onClick={() => setActiveStep(prev => prev - 1)}>Back</Button>
//                 {activeStep === steps.length - 1 ? (
//                   <Button variant="contained" color="success" onClick={onFinalSubmit}>Submit Application</Button>
//                 ) : (
//                   <Button variant="contained" onClick={() => setActiveStep(prev => prev + 1)}>Next</Button>
//                 )}
//               </Box>
//             </Stack>
//           </CardContent>
//         </Card>
//       )}
//     </Container>
//   );
// }