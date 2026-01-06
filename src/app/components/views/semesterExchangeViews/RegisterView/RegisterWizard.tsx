"use client";

import React, { useState, useEffect } from "react";
import { useSelector } from "@/store/hooks";
import { AppState, ProfileState } from "@/store/store";
import { useTheme } from "@mui/material/styles";
import {
  Box, Card, CardContent, Typography, TextField, Button, Stepper, Step, 
  StepLabel, Divider, MenuItem, Select, FormControl, InputLabel, Checkbox, 
  FormControlLabel, Paper, Table, TableBody, TableCell, TableContainer, 
  TableRow, Alert, Stack, Chip, FormHelperText, Dialog, DialogTitle, 
  DialogContent, DialogActions, Snackbar, Grid
} from "@mui/material";
import { 
  IconFileUpload, IconEye, IconCheck, IconAlertCircle, IconUser, 
  IconCash, IconCircleCheck, IconUsersGroup 
} from "@tabler/icons-react";

// Exact steps from your Angular TS logic
const steps = [
  "Academic Check", 
  "Contact & Preferences", 
  "Passport & English", 
  "Sponsor & Declaration", 
  "Documents", 
  "Review"
];

const RegisterPage = () => {
  const theme = useTheme();
  const profilee = useSelector((state: ProfileState) => state.profile) as any;
  const student = profilee.profileData[0];

  const [activeStep, setActiveStep] = useState(1);
  const [openSubmitDialog, setOpenSubmitDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" as any });

  // Exactly matching your Angular FormGroup keys
  const [formData, setFormData] = useState<any>({
    // Step 1: Contact & Preferences
    EmailId: student?.studentEmail || "",
    CountryName: "India",
    WhatsAppNo: "", 
    PhoneNumber: "", 
    ParentContact: "",
    ApplyingOption: "",
    UniversityOption1: "", UniversityOption2: "", UniversityOption3: "",
    
    // Relative Details (Missing in previous attempts)
    HasRelativeDetails: "No",
    RelativeName: "", RelativeCountryName: "", RelativeRelation: "",
    RelativePhone: "", RelativeEmail: "",

    // Step 2: Passport & English
    PassportStatus: "", PassportNumber: "", PassportIssueDate: "", PassportValidUpto: "",
    IsVisaRejected: "No", VisaRejectedReason: "", VisaRejectedCountry: "",
    EnglishTestType: "Select", 
    TestName: "", TestDate: "",
    ListeningScore: "", SpeakingScore: "", ReadingScore: "", WritingScore: "", OverallScore: "",

    // Step 3: Sponsorship
    SponsorType: "", AvailableFunds: "", AcceptPolicy: false,

    // Step 4: Documents (Matched to your Angular Backend keys)
    uploadedFiles: {} 
  });

  // Requirement #1: Distinct Phone Numbers Logic (Validator matching Angular .ts)
  const areContactsUnique = () => {
    const { WhatsAppNo, PhoneNumber, ParentContact } = formData;
    const nums = [WhatsAppNo, PhoneNumber, ParentContact].filter(n => n && n.trim() !== "");
    return new Set(nums).size === nums.length;
  };

  const isStepValid = () => {
    switch (activeStep) {
      case 1: 
        return formData.EmailId && formData.WhatsAppNo && areContactsUnique() && 
               formData.UniversityOption1 && formData.UniversityOption2 && formData.UniversityOption3;
      case 2: 
        if (formData.EnglishTestType === "Appeared / Given") return !!formData.OverallScore;
        return formData.EnglishTestType !== "Select" && !!formData.PassportStatus;
      case 3: 
        return !!formData.SponsorType && !!formData.AvailableFunds && formData.AcceptPolicy;
      case 4: 
        return !!formData.uploadedFiles['ResumeDocumentPath']; // Compulsory
      default: return true;
    }
  };

  const handleInputChange = (e: any) => {
    const { name, value, checked, type } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleFileChange = (field: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev: any) => ({
          ...prev,
          uploadedFiles: { ...prev.uploadedFiles, [field]: { name: file.name, data: reader.result } }
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const viewFile = (fileObj: any) => {
    const win = window.open();
    if (win) win.document.write(`<iframe src="${fileObj.data}" frameborder="0" style="border:0; width:100%; height:100%;"></iframe>`);
  };

  return (
    <Box sx={{ width: '100%', p: 2 }}>
      {/* HEADER: MIRRORING ANGULAR UI ROW STRUCTURE */}
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <Paper variant="outlined" sx={{ p: 2, flex: 1, borderLeft: `5px solid ${theme.palette.error.main}` }}>
          <Stack spacing={0.5}>
            <Typography variant="caption" sx={{ fontWeight: 800, color: 'error.main' }}>NAME: {student?.name}</Typography>
            <Typography variant="caption" sx={{ fontWeight: 800, color: 'error.main' }}>REGISTRATION: {student?.registerationNumber}</Typography>
          </Stack>
        </Paper>
        <Paper variant="outlined" sx={{ p: 2, flex: 1, borderLeft: `5px solid ${theme.palette.primary.main}` }}>
          <Stack spacing={0.5}>
            <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main' }}>CGPA: {student?.cgpa}</Typography>
            <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main' }}>SECTION: {student?.studentSection}</Typography>
          </Stack>
        </Paper>
      </Stack>

      <Card elevation={9} sx={{ borderRadius: '16px' }}>
        <CardContent sx={{ p: 4 }}>
          <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 5 }}>
            {steps.map((label) => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
          </Stepper>

          <Box sx={{ minHeight: '450px' }}>
            {/* STEP 1: CONTACTS, PREFERENCES & RELATIVES */}
            {activeStep === 1 && (
              <Stack spacing={4}>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700} color="primary" gutterBottom>1. Contact Information</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <TextField sx={{ flex: '1 1 45%' }} label="Official Email *" name="EmailId" value={formData.EmailId} onChange={handleInputChange} />
                    <TextField select sx={{ flex: '1 1 45%' }} label="Country *" name="CountryName" value={formData.CountryName} onChange={handleInputChange}>
                       <MenuItem value="India">India</MenuItem><MenuItem value="Nepal">Nepal</MenuItem>
                    </TextField>
                    <TextField sx={{ flex: '1 1 30%' }} label="WhatsApp No *" name="WhatsAppNo" value={formData.WhatsAppNo} onChange={handleInputChange} />
                    <TextField sx={{ flex: '1 1 30%' }} label="Phone Number" name="PhoneNumber" value={formData.PhoneNumber} onChange={handleInputChange} />
                    <TextField sx={{ flex: '1 1 30%' }} label="Parent Contact" name="ParentContact" value={formData.ParentContact} onChange={handleInputChange} />
                  </Box>
                  {!areContactsUnique() && <FormHelperText error>Error: All three contact numbers must be unique.</FormHelperText>}
                </Box>

                <Box>
                  <Typography variant="subtitle1" fontWeight={700} color="primary" gutterBottom>2. Relative Abroad Details</Typography>
                  <TextField select fullWidth label="Any Relative Living Abroad? *" name="HasRelativeDetails" value={formData.HasRelativeDetails} onChange={handleInputChange} sx={{ mb: 2 }}>
                    <MenuItem value="No">No</MenuItem><MenuItem value="Yes">Yes</MenuItem>
                  </TextField>
                  {formData.HasRelativeDetails === "Yes" && (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                      <TextField sx={{ flex: '1 1 45%' }} label="Relative Name" name="RelativeName" onChange={handleInputChange} />
                      <TextField sx={{ flex: '1 1 45%' }} label="Relative Country" name="RelativeCountryName" onChange={handleInputChange} />
                    </Box>
                  )}
                </Box>

                <Box>
                  <Typography variant="subtitle1" fontWeight={700} color="primary" gutterBottom>3. University Preferences</Typography>
                  <TextField select fullWidth label="Applying Intake *" name="ApplyingOption" value={formData.ApplyingOption} onChange={handleInputChange} sx={{ mb: 2 }}>
                    <MenuItem value="Spring (Jan to May Intake)">Spring (Jan to May Intake)</MenuItem>
                    <MenuItem value="Fall (Aug to Dec Intake)">Fall (Aug to Dec Intake)</MenuItem>
                  </TextField>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    {[1, 2, 3].map(i => (
                      <TextField key={i} select sx={{ flex: '1 1 30%' }} label={`Preference ${i} *`} name={`UniversityOption${i}`} value={formData[`UniversityOption${i}`]} onChange={handleInputChange}>
                        <MenuItem value="Oxford Brookes">Oxford Brookes (UK)</MenuItem>
                        <MenuItem value="UNA">Univ. North Alabama (USA)</MenuItem>
                        <MenuItem value="Curtin">Curtin University (AUS)</MenuItem>
                      </TextField>
                    ))}
                  </Box>
                </Box>
              </Stack>
            )}

            {/* STEP 2: PASSPORT, VISA HISTORY & ENGLISH */}
            {activeStep === 2 && (
              <Stack spacing={4}>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700} gutterBottom>4. Passport & Visa History</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
                    <TextField select sx={{ flex: '1 1 45%' }} label="Passport Status *" name="PassportStatus" value={formData.PassportStatus} onChange={handleInputChange}>
                      <MenuItem value="Yes">Yes, I have</MenuItem><MenuItem value="No">No</MenuItem><MenuItem value="Applied">Applied</MenuItem>
                    </TextField>
                    <TextField select sx={{ flex: '1 1 45%' }} label="Any Visa Rejection? *" name="IsVisaRejected" value={formData.IsVisaRejected} onChange={handleInputChange}>
                      <MenuItem value="No">No</MenuItem><MenuItem value="Yes">Yes</MenuItem>
                    </TextField>
                  </Box>
                  {formData.IsVisaRejected === "Yes" && (
                    <TextField fullWidth label="Reason for Visa Rejection" name="VisaRejectedReason" onChange={handleInputChange} />
                  )}
                </Box>

                <Box>
                  <Typography variant="subtitle1" fontWeight={700} gutterBottom>5. English Proficiency</Typography>
                  <TextField select fullWidth label="English Test Type *" name="EnglishTestType" value={formData.EnglishTestType} onChange={handleInputChange}>
                    <MenuItem value="Select">Select</MenuItem>
                    <MenuItem value="Applied">Applied</MenuItem>
                    <MenuItem value="Not Required">Not Required</MenuItem>
                    <MenuItem value="Not Given">Not Given</MenuItem>
                    <MenuItem value="Appeared / Given">Appeared / Given</MenuItem>
                  </TextField>

                  {formData.EnglishTestType === "Appeared / Given" && (
                    <Stack spacing={2} sx={{ mt: 2, p: 2, bgcolor: 'action.hover', borderRadius: 2 }}>
                      <TextField type="date" label="Test Date *" name="TestDate" InputLabelProps={{ shrink: true }} onChange={handleInputChange} />
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                        {['ListeningScore', 'SpeakingScore', 'ReadingScore', 'WritingScore', 'OverallScore'].map(f => (
                          <TextField key={f} sx={{ flex: '1 1 18%' }} label={f.replace('Score','')} name={f} onChange={handleInputChange} />
                        ))}
                      </Box>
                    </Stack>
                  )}
                </Box>
              </Stack>
            )}

            {/* STEP 3: SPONSOR & DECLARATION */}
            {activeStep === 3 && (
              <Stack spacing={4}>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700} gutterBottom>6. Sponsorship Details</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <TextField select sx={{ flex: '1 1 45%' }} label="Sponsor Type *" name="SponsorType" value={formData.SponsorType} onChange={handleInputChange}>
                      <MenuItem value="Parents">Parents</MenuItem><MenuItem value="Guardian">Guardian</MenuItem><MenuItem value="Self">Self</MenuItem>
                    </TextField>
                    <TextField select sx={{ flex: '1 1 45%' }} label="Available Funds *" name="AvailableFunds" value={formData.AvailableFunds} onChange={handleInputChange}>
                      <MenuItem value="2 to 4 Lakhs">2 to 4 Lakhs</MenuItem>
                      <MenuItem value="4 to 6 Lakhs">4 to 6 Lakhs</MenuItem>
                      <MenuItem value="6 to 8 Lakhs">6 to 8 Lakhs</MenuItem>
                      <MenuItem value="8 to 10 Lakhs">8 to 10 Lakhs</MenuItem>
                    </TextField>
                  </Box>
                </Box>
                
                <Paper variant="outlined" sx={{ p: 2, borderLeft: `5px solid ${theme.palette.warning.main}`, bgcolor: 'warning.light' }}>
                  <FormControlLabel 
                    control={<Checkbox checked={formData.AcceptPolicy} name="AcceptPolicy" onChange={handleInputChange} />} 
                    label={<Typography variant="body2" sx={{ fontWeight: 600 }}>I hereby declare that all information provided is true. I am aware that the University is not responsible for any Visa rejection or personal expenses incurred during the exchange.</Typography>} 
                  />
                </Paper>
              </Stack>
            )}

            {/* STEP 4: DOCUMENTS */}
            {activeStep === 4 && (
              <Stack spacing={2}>
                <Typography variant="subtitle1" fontWeight={700}>7. Document Uploads</Typography>
                {[
                  { id: 'ResumeDocumentPath', label: 'Resume / CV (Compulsory) *' },
                  { id: 'PassportDocumentPath', label: 'Passport (Front & Back)' },
                  { id: 'EnglishDocumentPath', label: 'English Score Card' },
                  { id: 'FeesDocumentPath', label: 'LPU Fee Receipt' },
                  { id: 'ConsentLetterDocumentPath', label: 'Parental Consent Letter' }
                ].map((doc) => (
                  <Box key={doc.id} sx={{ 
                    p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                    border: '1px solid', borderRadius: 2, borderColor: doc.id === 'ResumeDocumentPath' && !formData.uploadedFiles[doc.id] ? 'error.main' : 'divider'
                  }}>
                    <Typography variant="body2">{doc.label}</Typography>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      {formData.uploadedFiles[doc.id] && <Chip label="Ready" size="small" color="success" icon={<IconCheck size={14} />} />}
                      <Button component="label" variant="contained" size="small" startIcon={<IconFileUpload size={16} />}>
                        Upload <input type="file" hidden onChange={(e) => handleFileChange(doc.id, e)} />
                      </Button>
                    </Box>
                  </Box>
                ))}
              </Stack>
            )}

            {/* STEP 5: REVIEW */}
            {activeStep === 5 && (
              <Stack spacing={3}>
                <Typography variant="h6" color="primary">8. Review Application Summary</Typography>
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableBody>
                      <TableRow><TableCell sx={{ fontWeight: 700 }}>WhatsApp & Parent</TableCell><TableCell>{formData.WhatsAppNo} / {formData.ParentContact}</TableCell></TableRow>
                      <TableRow><TableCell sx={{ fontWeight: 700 }}>Intake & Preferences</TableCell><TableCell>{formData.ApplyingOption} - ({formData.UniversityOption1}, {formData.UniversityOption2})</TableCell></TableRow>
                      <TableRow><TableCell sx={{ fontWeight: 700 }}>English Status</TableCell><TableCell>{formData.EnglishTestType} {formData.OverallScore && `- Score: ${formData.OverallScore}`}</TableCell></TableRow>
                      <TableRow><TableCell sx={{ fontWeight: 700 }}>Documents</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {Object.keys(formData.uploadedFiles).map(key => (
                              <Button key={key} size="small" startIcon={<IconEye size={16} />} onClick={() => viewFile(formData.uploadedFiles[key])}>View {key.replace('DocumentPath','')}</Button>
                            ))}
                          </Box>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            )}
          </Box>

          <Divider sx={{ my: 4 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button disabled={activeStep === 1} onClick={() => setActiveStep(s => s - 1)}>Back</Button>
            <Button variant="contained" disabled={!isStepValid()} onClick={() => activeStep === 5 ? setOpenSubmitDialog(true) : setActiveStep(s => s + 1)}>
              {activeStep === 5 ? "Submit Application" : "Next Stage"}
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* SUBMISSION DIALOG (MUI REPLACEMENT FOR SWAL) */}
      <Dialog open={openSubmitDialog} onClose={() => setOpenSubmitDialog(false)}>
        <DialogTitle>Confirm Submission</DialogTitle>
        <DialogContent>Are you sure you want to submit your registration? You will not be able to edit this later.</DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSubmitDialog(false)}>Cancel</Button>
          <Button variant="contained" color="primary" onClick={() => { setOpenSubmitDialog(false); setSnackbar({ open: true, message: "Application Submitted Successfully!", severity: "success" }); }}>Confirm & Submit</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} variant="filled">{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default RegisterPage;
// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import { useSession } from "next-auth/react";
// import { useSelector } from "@/store/hooks";
// import { AppState, ProfileState } from "@/store/store";
// import { useTheme } from "@mui/material/styles";
// import { 
//   Avatar, Box, Card, CardContent, Typography, 
//   Divider, Button, Chip, Stack, Paper 
// } from "@mui/material";
// import { 
//   IconSchool, IconUser, IconHome, IconPhone, 
//   IconCreditCard, IconTrophy 
// } from "@tabler/icons-react";

// import { getApplicationDetailsAction } from "@/app/actions/SemesterExchange/SemesterExchangeServices";

// const RegisterPage = ({ onDataFetched }: any) => {
//   const theme = useTheme();
//   const customizer = useSelector((state: AppState) => state.customizer);
//   const profilee = useSelector((state: ProfileState) => state.profile) as any;
//   const student = profilee.profileData[0];

//   const { data: session } = useSession();
//   const isDataFetched = useRef(false);
//   const [loading, setLoading] = useState<boolean>(true);

//   useEffect(() => {
//     const fetchPlacementData = async () => {
//       if (isDataFetched.current || !session?.user?.token || !student?.registerationNumber) return;
//       try {
//         setLoading(true);
//         const response = await getApplicationDetailsAction(student.registerationNumber);
//         if (response.status === "success") {
//           const parsed = typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
//           onDataFetched(parsed);
//         }
//       } catch (err) {
//         console.error("Fetch error:", err);
//       } finally {
//         setLoading(false);
//         isDataFetched.current = true;
//       }
//     };
//     fetchPlacementData();
//   }, [session, student, onDataFetched]);

//   // Sub-component for Data Rows
//   const DataRow = ({ label, value, color = "textPrimary" }: any) => (
//     <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.75, borderBottom: `1px dashed ${theme.palette.divider}`, '&:last-child': { borderBottom: 0 } }}>
//       <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, mr: 2 }}>{label}</Typography>
//       <Typography variant="body2" sx={{ color: color, fontWeight: 500, textAlign: 'right' }}>{value || "—"}</Typography>
//     </Box>
//   );

//   // Sub-component for Info Sections
//   const InfoSection = ({ title, icon: Icon, children }: any) => (
//     <Box sx={{ 
//       flex: { xs: '1 1 100%', md: '1 1 calc(50% - 20px)', lg: '1 1 calc(33.33% - 20px)' },
//       minWidth: '300px',
//       mb: 3
//     }}>
//       <Paper variant="outlined" sx={{ p: 2, height: '100%', borderRadius: '12px', border: `1px solid ${theme.palette.divider}` }}>
//         <Stack direction="row" spacing={1} alignItems="center" mb={2}>
//           <Icon size={18} color={theme.palette.primary.main} />
//           <Typography variant="subtitle2" sx={{ fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>{title}</Typography>
//         </Stack>
//         <Box sx={{ display: 'flex', flexDirection: 'column' }}>{children}</Box>
//       </Paper>
//     </Box>
//   );

//   return (
//     <Stack spacing={3}>
//       <Card
//         elevation={customizer.isCardShadow ? 9 : 0}
//         variant={!customizer.isCardShadow ? "outlined" : undefined}
//         sx={{ borderRadius: '16px', overflow: 'hidden' }}
//       >
//         <CardContent sx={{ p: 0 }}>
//           {/* HEADER: FLEX CONTAINER */}
//           <Box sx={{ 
//             p: 3, 
//             display: 'flex', 
//             flexDirection: { xs: 'column', sm: 'row' }, 
//             gap: 3, 
//             alignItems: 'center',
//             background: theme.palette.mode === 'dark' ? '#1e2129' : '#f4f7fb',
//             borderBottom: `1px solid ${theme.palette.divider}`
//           }}>
//             <Avatar
//               src={`data:image/jpg;base64,${student?.snap}`}
//               variant="rounded"
//               sx={{ width: 120, height: 140, borderRadius: '12px', boxShadow: theme.shadows[4] }}
//             />
            
//             <Box sx={{ flex: 1, textAlign: { xs: 'center', sm: 'left' } }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', sm: 'flex-start' }, gap: 1, mb: 0.5 }}>
//                 <Typography variant="h4" sx={{ fontWeight: 800 }}>{student?.name}</Typography>
//                 <Chip label={student?.studentStatus} size="small" color="success" />
//               </Box>
//               <Typography variant="h6" color="textSecondary" sx={{ fontWeight: 400, mb: 2 }}>{student?.programName}</Typography>
              
//               <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: { xs: 'center', sm: 'flex-start' } }}>
//                 {[
//                   { label: 'CGPA', val: student?.cgpa, bg: 'primary.light', c: 'primary.main' },
//                   { label: 'ATTENDANCE', val: `${student?.aggrAttendance}%`, bg: 'success.light', c: 'success.main' },
//                   { label: 'PENDING FEE', val: `₹${student?.pendingFee}`, bg: 'error.light', c: 'error.main' }
//                 ].map((item) => (
//                   <Box key={item.label} sx={{ px: 2, py: 1, bgcolor: item.bg, color: item.c, borderRadius: '8px', minWidth: '100px', textAlign: 'center' }}>
//                     <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }}>{item.label}</Typography>
//                     <Typography variant="h6" sx={{ fontWeight: 800 }}>{item.val}</Typography>
//                   </Box>
//                 ))}
//               </Box>
//             </Box>
//           </Box>

//           {/* CONTENT: FLEX WRAP CONTAINER */}
//           <Box sx={{ 
//             p: 3, 
//             display: 'flex', 
//             flexWrap: 'wrap', 
//             gap: 2.5,
//             justifyContent: 'flex-start'
//           }}>
//             <InfoSection title="Academic ID" icon={IconSchool}>
//               <DataRow label="Registration" value={student?.registerationNumber} />
//               <DataRow label="Section" value={student?.studentSection} />
//               <DataRow label="Roll No" value={student?.studentRollNumber} />
//               <DataRow label="Batch" value={student?.batchYear} />
//               <DataRow label="Category" value={student?.categoryCode} />
//             </InfoSection>

//             <InfoSection title="Contact Info" icon={IconUser}>
//               <DataRow label="Email" value={student?.studentOfficialEmail} />
//               <DataRow label="Personal" value={student?.studentEmail} />
//               <DataRow label="Mobile" value={student?.studentMobile} />
//               <DataRow label="Gender" value={student?.gender === 'M' ? 'Male' : 'Female'} />
//             </InfoSection>

//             <InfoSection title="Parental Details" icon={IconPhone}>
//               <DataRow label="Father" value={student?.fatherName} />
//               <DataRow label="F-Mobile" value={student?.fatherMobile} />
//               <DataRow label="Mother" value={student?.motherName} />
//               <DataRow label="M-Mobile" value={student?.motherMobile} />
//             </InfoSection>

//             <InfoSection title="Scholarship" icon={IconTrophy}>
//               <DataRow label="Basis" value={student?.scholarshipBase} />
//               <DataRow label="Amount" value={`₹${student?.scholarshipAmount}`} color="success.main" />
//               <DataRow label="Bracket" value={student?.scholarshipCategoryDetail} />
//             </InfoSection>

//             <InfoSection title="Hostel & Food" icon={IconHome}>
//               <DataRow label="Hostel" value={student?.hostelName} />
//               <DataRow label="Room" value={student?.roomNo} />
//               <DataRow label="Type" value={student?.roomType} />
//               <DataRow label="Mess" value={student?.messName} />
//             </InfoSection>

//             <InfoSection title="Current Address" icon={IconCreditCard}>
//               <DataRow label="City" value={student?.paCityName} />
//               <DataRow label="State" value={student?.paStateName} />
//               <DataRow label="Pincode" value={student?.paPincode} />
//               <DataRow label="Address" value={student?.paLine1} />
//             </InfoSection>
//           </Box>
//         </CardContent>
//       </Card>
//     </Stack>
//   );
// };

// export default RegisterPage;






// import Button from "@mui/material/Button";
// import Card from "@mui/material/Card";
// import CardContent from "@mui/material/CardContent";
// import Typography from "@mui/material/Typography";
// import { useSelector } from "@/store/hooks";
// import { AppState, ProfileState } from "@/store/store";
// import { useTheme } from "@mui/material/styles";
// import { Avatar, Box, useMediaQuery } from "@mui/material";
// import { useEffect, useRef, useState } from "react";

// import { useSession } from "next-auth/react";
// import { encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { getApplicationDetailsAction } from "@/app/actions/SemesterExchange/SemesterExchangeServices";
// const RegisterPage = ({ onDataFetched }: any) => {
//   const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any, batchYear: number }[] };
//   const customizer = useSelector((state: AppState) => state.customizer);
//   const theme = useTheme();
//   const borderColor = theme.palette.divider;

//   const isDataFetched = useRef(false);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const { data: session } = useSession();
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [parsedData, setParsedData] = useState<any[]>([]);

//   const isCompact = useMediaQuery(theme.breakpoints.down("lg"));
//   const mobileContainerRef = useRef<HTMLDivElement>(null);
//   useEffect(() => {
//     const fetchPlacementData = async () => {
//       if (isDataFetched.current) return;

//       try {
//         setLoading(true);

//         if (!session?.user?.token) {
//           throw new Error("Token is undefined");
//         }
//         else {
//           const formfields = {
//             reg: profilee.profileData[0]?.registerationNumber
//           };
//           // let splitValue = session.user.token.split("NEXT2121ANG");
//           const credentialsJson = JSON.stringify(formfields);

//           // Encrypt the data
//           // const { Data } = encryptData(credentialsJson, splitValue[1]);
//           console.log("registration", profilee.profileData[0]?.registerationNumber)
//           console.log("registration", credentialsJson)
//           const response = await getApplicationDetailsAction(profilee.profileData[0]?.registerationNumber);

//           if (response.status === "success") {
//             //   let splitValue = String(session?.user?.token).split("NEXT2121ANG");
//             //   const decryptedData = decryptDataforResponse(
//             //     response.ApiData,
//             //     splitValue[1]
//             //   );

//             const parsed = JSON.parse(response);
//             console.log("library", parsed)
//             // setRows(parsed);
//             setParsedData(parsed);
//             onDataFetched(parsed);
//           } else {
//             setError(response.message);
//           }
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error occurred");
//       } finally {
//         setLoading(false);
//         isDataFetched.current = true;
//       }
//     };
//     if (session?.user?.token) {
//       fetchPlacementData();
//       console.log(JSON.stringify(profilee) )
//     }
//   }, [session?.user?.token]);

//   return (
//     <>
//       <Card
//         sx={{
//           height: { xs: "310px", sm: "140px", lg: "150px" },
//           mt: { xs: 3, lg: 0, md: 0, sm: 0 }, // ✅ Equal margin from top & bottom
//           padding: 0,
//           border: !customizer.isCardShadow ? `1px solid ${borderColor}` : "none",
//           overflow: "unset",
//           display: "flex", // ✅ Ensures vertical alignment
//           alignItems: "center", // ✅ Centers content
//         }}
//         elevation={customizer.isCardShadow ? 9 : 0}
//         variant={!customizer.isCardShadow ? "outlined" : undefined}
//       >
//         <CardContent sx={{ width: "100%", py: 2 }}> {/* ✅ Equal padding from top & bottom */}
//           <Box
//             sx={{
//               display: "flex",
//               flexDirection: { xs: "column", sm: "row" }, // Stack vertically on mobile
//               justifyContent: "center",
//               alignItems: "center",
//               gap: 2, // Equal spacing
//               width: "100%",
//             }}
//           >
//             {/* Profile Picture */}
//             {profilee.profileData[0]?.snap ? (
//               <img
//                 src={`data:image/jpg;base64,${profilee.profileData[0]?.snap}`}
//                 alt="Profile Picture"
//                 style={{
//                   width: 82,
//                   objectFit: "cover",
//                   borderRadius: "10%",
//                   objectPosition: "center",
//                 }}

//               />
//             ) : (
//               <Avatar style={{
//                 width: 82,
//                 height: 82,
//                 objectFit: "cover",
//                 borderRadius: "10%",
//                 objectPosition: "center",
//               }} />
//             )
//             }


//             {/* Profile Information */}
//             <Box
//               sx={{
//                 flex: 1,
//                 color: "#c6d1e9",
//                 cursor: "default",
//                 textAlign: "center",
//               }}
//             >
//               <Typography fontSize={"20px"} variant="h4" color="primary.main">
//                 {profilee.profileData[0]?.name || "N/A"}
//               </Typography>
//               <Typography
//                 variant="subtitle2"
//                 color="textSecondary"
//                 sx={{ fontSize: "13px", fontWeight: "bold" }}
//               >
//                 VID: {profilee.profileData[0]?.registerationNumber || "N/A"} | Section:{" "}
//                 {profilee.profileData[0]?.studentSection || "N/A"} | Batch:{" "} {profilee.profileData[0]?.batchYear || "N/A"}
//               </Typography>



//               <Typography
//                 variant="subtitle2"
//                 color="textSecondary"
//                 sx={{
//                   fontSize: "13px",
//                   fontWeight: "bold",
//                   wordBreak: "break-word",
//                   overflowWrap: "break-word",
//                   whiteSpace: "normal",
//                 }}
//               >
//                 {profilee.profileData[0]?.programName || "N/A"}
//               </Typography>

//             </Box>

//             {/* Button */}
//             <Button
//               id="rms"
//               size="large"
//               variant="text"
//               color="primary"
//               href="https://ums.lpu.in/lpuums/frmMtsMessage.aspx"
//               sx={{
//                 whiteSpace: "nowrap",
//               }}
//             >
//               Raise RMS
//             </Button>
//           </Box>
//         </CardContent>
//       </Card>

//     </>
//   );
// };

// export default RegisterPage;
