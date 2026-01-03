"use client";
import React, { useState } from "react";
import { useTheme } from "@mui/material/styles";
import {
  Box,
  Grid,
  Typography,
  Button,
  Stepper,
  Step,
  StepLabel,
  Paper,
  FormControlLabel,
  Checkbox,
  Snackbar,
  CircularProgress,
  Modal,
  FormControl,
  FormGroup,
  FormHelperText,
  Radio,
  Alert,
  Dialog,
  DialogTitle,
} from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import { ProfileState } from "@/store/store";
import { useSelector } from "@/store/hooks";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import * as yup from 'yup';
import { Form, Formik } from "formik";
import OJTAcademicDetails from "./OJTAcademicDetails";
import CloseIcon from "@mui/icons-material/Close";
import * as Yup from "yup";
import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { OJTApplyOffer } from "@/app/actions/OJTDashboard/ApplyOfferAction";
import { Any } from "react-spring";
import Scrollbar from "@/app/components/custom-scroll/Scrollbar";



interface OJTApplyProps {
  isOpen: boolean;
  closeModal: (data?: boolean) => void;
  currentItem: any



}

const validationSchema = yup.object({
  color: yup.string().required('Required'),
});



// Define the types for profile data structure

const top100Films = [
  { title: "Online Test", year: 1994 },
  { title: "Technical Interview", year: 1972 },
  { title: "Telephonic Interview", year: 1974 },
  { title: "Assignment", year: 2008 },
];

const Companies = [
  {
    value: "Cognizant Pvt.Ltd.",
    label: "Cognizant Pvt.Ltd.",
  },
  {
    value: "Teleperformance",
    label: "Teleperformance",
  },
  {
    value: "other",
    label: "Other",
  },
];

const checkboxes = [
  {
    name: "agreeToTerms",
    label:
      "I have read and understood all regulations of On-Job Training (OJT) Policy applicable to me and I am fully aware of all terms and conditions specified in the OJT Policy.",
  },
  {
    name: "subscribeNewsletter",
    label:
      "I shall abide by OJT Policy and Code of Conduct during OJT duration.",
  },
  {
    name: "receiveUpdates",
    label:
      "I understand that before proceeding to OJT, I will ensure that my OJT application is approved in writing by all competent authorities. My OJT will be rejected if I proceed on OJT without prior written approval.",
  },
  {
    name: "receiveUpdates",
    label:
      "I will send monthly reports of OJT progress to my School’s Placement Coordinator, duly certified by the authorized signatory of the organization, stating the details of OJT work done within that month.",
  },
  {
    name: "receiveUpdates",
    label:
      "I will submit my bank statements / salary slips on a monthly basis through UMS, for the entire period of OJT/Internship, as a proof of my salary/stipend being provided to me by the OJT/Internship organization.",
  },
  {
    name: "receiveUpdates",
    label:
      "I understand that if my OJT is terminated by the Organization or if it is cancelled by the University or if I quit the OJT on my own or in case I violate any of the regulations of OJT, I shall report back to the University for completing my academic obligations as applicable. I will neither be eligible for nor seek any relaxation in attendance or academic obligations as prescribed by the University. This may require me to register course(s) as backlog(s).",
  },
  {
    name: "receiveUpdates",
    label:
      "I understand that I will have to appear for all the exams as per the examination schedule announced by the university. I understand that I have to fulfill my professional responsibility in organization and academics requirements like ETE/ETP, Fields project, and CA etc. simultaneously.",
  },
  { name: "receiveUpdates", label: "This has the consent of my parents." },
  {
    name: "receiveUpdates",
    label:
      "I will spend  minimum 6 working hours per day in the organization at least five days per week.",
  },
  {
    name: "receiveUpdates",
    label:
      "Salaries/Stipend should be avoided in cash. Online/Bank Transfers should be recommended.",
  },
];

const OJTApplyUni: React.FC<OJTApplyProps> = ({ isOpen, closeModal, currentItem }) => {

  if (!isOpen) return null;
  const [openApplyform, setOpenApplyform] = React.useState(false);
  const handleOpenApplyform = () => setOpenApplyform(true);
  const handleCloseApplyform = () => setOpenApplyform(false);
  const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, name: string, }[] };





  const [company, setCompany] = React.useState("");

  const handleChange2 = (event: any) => {
    setCompany(event.target.value);
  };

  const handleChange3 = (event: any) => {
    setSelectedValue(event.target.value);
  };
  const [selectedValue, setSelectedValue] = React.useState("");
  const [selectAll, setSelectAll] = useState(false);

  const [loading, setLoading] = useState(true); // Add loading state
  // const profile = useSelector((state: ProfileState) => state.profile) as {
  //   profileData: {
  //     aggrAttendance: number;
  //     studentUid: number;
  //     name: string;
  //     fatherName: string;
  //     motherName: string;
  //     gender: string;
  //     studentEmail: any;
  //     dateOfBirth: number;
  //     fatherMobile: number;
  //     motherMobile: number;
  //     studentMobile: number;
  //     fatherEmail: any;

  //     paLine1: any;
  //     paCityName: string;
  //     paDistrictName: any;
  //     paStateName: string;
  //     paCountryName: string;
  //     paPincode: number;

  //     caLine1: any;
  //     cCityName: string;
  //     cDistrictName: string;
  //     cStateName: string;
  //     cCountryName: string;
  //     cPincode: number;
  //   }[];
  // };



  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";

  const [activeStep, setActiveStep] = useState(0);

  // const [isAgreed, setIsAgreed] = useState(false);
  const [checkboxStates, setCheckboxStates] = useState<{ [key: string]: boolean }>({});
  const [ErroropenToast, setErrorOpenToast] = useState(false);
  // const [openToast, setOpenToast] = useState(false);
  const [academicData, setAcademicData] = useState<any[]>([]);


  // const handleNext = () => setActiveStep((prevStep) => prevStep + 1);
  const handleBack = () => setActiveStep((prevStep) => prevStep - 1);

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setCheckboxStates((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };


  const handleUpdate = () => {
    const allChecked = checkboxes.every((_, index) =>
      checkboxStates[`receiveUpdates-${index}`] || checkboxStates[`agreeToTerms-${index}`] || checkboxStates[`subscribeNewsletter-${index}`]
    );

    if (allChecked) {
      setOpenToast(true);
    } else {
      alert("Please agree to all terms before proceeding.");
    }
    setOpenToast(true);

  };



  const Step1InitialValues = {
    offerProofType: '',
    packageMentioned: '',
    offerLetter: null as File | null,

    joiningdate: '',
    Completiondate: ''
  };

  const Step1ValidationSchema = Yup.object().shape({
    offerProofType: Yup.string().required("Offer proof type is required"),
    packageMentioned: Yup.string().required("Package mention status is required"),
    offerLetter: Yup.mixed().required("Offer letter is required"),
    joiningdate: Yup.mixed().required("date of joing is required"),
    Completiondate: Yup.mixed().required("date of joing is required"),
  });

  const handleNext = async (formik: any) => {
    // Only validate on step 1, where you have the fields to check
    if (activeStep === 1) {
      const errors = await formik.validateForm();

      // Mark all fields as touched so validation errors are visible
      formik.setTouched({
        offerProofType: true,
        packageMentioned: true,
        offerLetter: true,
        nocFile: true,
        joiningdate: true,
        Completiondate: true
      });

      if (Object.keys(errors).length === 0) {
        setActiveStep((prev) => prev + 1);
      } else {
        return; // Don't move to next step
      }
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  const [show, setShow] = useState(true);
  const handleClose = () => {
    closeModal(false)
    setShow(!show);
  };

  const [offerProofType, setOfferProofType] = useState("");
  const [packageMentioned, setPackageMentioned] = useState("");
  const [confirmReadUndertaking, setConfirmReadUndertaking] = useState(false);

  const [fileName, setFileName] = useState('');

  const handleFileChange = (event: any) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
    }
  };
  const [noc, setNoc] = useState('');
  const handlenocChange = (event: any) => {
    const file = event.target.files[0];
    if (file) {
      setNoc(file.name);
    }
  };


  const allChecked =
    checkboxes.every((_, index) =>
      checkboxStates[`receiveUpdates-${index}`] ||
      checkboxStates[`agreeToTerms-${index}`] ||
      checkboxStates[`subscribeNewsletter-${index}`]
    );

  const handleSelectAllChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectAll(checked);

    const newStates: Record<string, boolean> = {};

    checkboxes.forEach(({ name }, index) => {
      newStates[`${name}-${index}`] = checked;
    });

    setCheckboxStates(newStates);
  };





  // api fetch
  const { data: session } = useSession();
  const [openToast, setOpenToast] = useState(false);


  const [Message, setMessage] = useState<any>("");

  const handleConfirm = async (formik: any) => {
    if (!formik || !formik.values) {
    
      return;
    }




    const formfields = {
      RegistrationNumber: profilee.profileData[0]?.registerationNumber?.toString() || "N/A",
      Attendance: academicData[0]?.AttPercentage?.toString() || "",
      Cgpa: academicData[0]?.Cgpa?.toString() || "",
      ERGGrades: academicData[0]?.StandingERG?.toString() || "",
      Fgrades: academicData[0]?.FGrade?.toString() || "",
      AttendanceBeforeDOJ:academicData[0]?.AttendanceBeforeDOJ.toString() ||"",
      Driveid: currentItem?.DriveId || "",
      PackageProof: formik.values.packageMentioned || "",
      OfferProofType: formik.values.offerProofType || "",
      DateofJoining: formik.values.joiningdate || "",
      TentativeDate: formik.values.Completiondate || "",
      // OfferLetter: formik.values.offerLetter?.name || "",
      OfferType: currentItem?.Drivetype?.toString() || "",
      OfferSource: "Offer through University",
  
      

    };

   

    if (!session || !session.user || !session.user.token) {
      throw new Error("Session or token is missing");
    }
    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);

    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response1 = await OJTApplyOffer(Data, formik.values.nocFile ,formik.values.offerLetter);

 
 
    const decryptedData = decryptDataforResponse(response1.apiResponse.data, splitValue[1]);
 
    const parsedData = JSON.parse(decryptedData);

    

    if (Array.isArray(parsedData) && parsedData[0]?.msg) {
      setMessage(parsedData[0].msg);
    } else if (parsedData.msg) {
      setMessage(parsedData.msg);
    } else {
      setMessage("Unexpected response");
    }
    setOpenToast(true);


  };



  if (!loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return show && (
    <>
      <Snackbar
        open={ErroropenToast}
        autoHideDuration={3000}
        onClose={() => setErrorOpenToast(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setErrorOpenToast(false)} severity="error" sx={{ width: "150%" }}>
          Please choose a PDF file only.
        </Alert>

      </Snackbar>



      <Dialog
        open={isOpen}
        onClose={handleClose}
        scroll="paper"
        fullWidth
        maxWidth="lg"
        PaperProps={{
          sx: {
            width: { xs: "90%", md: "60%" },
            height: { md: "70%" },
            p: 2
          },
        }}
      >
        <Scrollbar sx={{ height: { xs: "300px", md: "900px" } }}>
          {/* Close Button */}
          <Box
            onClick={handleClose}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              float: "right",
              marginRight: "10px",
              padding: "2px",
              color: "black",
              backgroundColor: "lightgrey",
              borderRadius: "50%",
              m: 2,
            }}
          >
            <CloseIcon sx={{ width: "15px", height: "15px" }} />
          </Box>



          <DialogTitle sx={{
            mb: 3,
            textAlign: "center",
            color: "primary.main",
            fontWeight: 600,
          }}>
            Offer Through University

          </DialogTitle>


          <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 3 }}>
            <Step>
              <StepLabel>Academic Information</StepLabel>
            </Step>
            <Step>
              <StepLabel>Offer Details</StepLabel>
            </Step>

            <Step>
              <StepLabel>Undertaking</StepLabel>
            </Step>
          </Stepper>

          <Formik
            initialValues={Step1InitialValues}
            validationSchema={Step1ValidationSchema}
            enableReinitialize
            onSubmit={(values) => {


            }}
          >
            {(formik) => (
              <>
                <Form onSubmit={formik.handleSubmit}>
                  <Grid container spacing={2}>
                    {activeStep === 0 && <OJTAcademicDetails onDataFetched={setAcademicData} />}

                    {activeStep === 1 && (
                      <>
                        <Grid size={{ xs: 4 }}>
                          <Typography variant="body2" color="text.secondary">
                            Company Name
                          </Typography>
                          <Typography variant="subtitle1" mb={0.5} fontWeight={600}>
                          { currentItem.Company}
                          </Typography>
                        </Grid>

                        <Grid size={{ xs: 4 }}>
                          <Typography variant="body2" color="text.secondary">
                            Offer Type
                          </Typography>

                          <Typography variant="subtitle1" mb={0.5} fontWeight={600}>
                        { currentItem.Drivetype}
                          </Typography>

                        </Grid>
                        <Grid size={{ xs: 4 }}>
                          <Typography variant="body2" color="text.secondary">
                            Offer Source
                          </Typography>

                          <Typography variant="subtitle1" mb={0.5} fontWeight={600}>
                          Offer Through University

                          </Typography>

                        </Grid>
                        <Grid size={{ xs: 4 }}>
                          <Typography variant="body2" color="text.secondary">
                            Offer Proof Type
                          </Typography>

                          <FormControl
                            sx={{ width: "100%" }}
                            error={Boolean(formik.touched.offerProofType && formik.errors.offerProofType)}
                          >
                            <Box>
                              <FormControlLabel
                                value="Email"
                                label="E-mail"
                                name="offerProofType"
                                control={
                                  <Radio
                                    checked={formik.values.offerProofType === "Email"}
                                    onChange={formik.handleChange}
                                  />
                                }
                              />
                              <FormControlLabel
                                value="letter"
                                label="Offer Letter"
                                name="offerProofType"
                                control={
                                  <Radio
                                    checked={formik.values.offerProofType === "letter"}
                                    onChange={formik.handleChange}
                                  />
                                }
                              />
                            </Box>

                            <FormHelperText>
                              {formik.touched.offerProofType && formik.errors.offerProofType}
                            </FormHelperText>
                          </FormControl>

                        </Grid>

                        <Grid size={{ xs: 4 }}>
                          <Typography variant="body2" color="text.secondary">
                            Package Mentioned on Offer Letter
                          </Typography>

                          <FormControl
                            sx={{ width: "100%" }}
                            error={Boolean(formik.touched.packageMentioned && formik.errors.packageMentioned)}
                          >
                            <Box>
                              <FormControlLabel
                                value="Yes"
                                label="Yes"
                                name="packageMentioned"
                                control={
                                  <Radio
                                    checked={formik.values.packageMentioned === "Yes"}
                                    onChange={formik.handleChange}
                                  />
                                }
                              />
                              <FormControlLabel
                                value="No"
                                label="No"
                                name="packageMentioned"
                                control={
                                  <Radio
                                    checked={formik.values.packageMentioned === "No"}
                                    onChange={formik.handleChange}
                                  />
                                }
                              />
                            </Box>

                            <FormHelperText>
                              {formik.touched.packageMentioned && formik.errors.packageMentioned}
                            </FormHelperText>
                          </FormControl>

                        </Grid>

                        <Grid size={{ xs: 6, sm: 4 }}>
                          <Typography variant="body2" color="text.secondary">
                            Offer Letter
                          </Typography>

                          <Box
                            sx={{
                              display: 'flex',
                              flexDirection: { xs: 'column', sm: 'row' },
                              alignItems: { xs: 'center', sm: 'flex-end' },
                              gap: { xs: 1, sm: 1 },
                            }}
                          >
                            <Button
                              component="label"
                              variant="outlined"
                              startIcon={<CloudUploadIcon />}
                              sx={{
                                borderRadius: 1,
                                height: { xs: 36, sm: 40 },
                                width: { xs: '100%', sm: 'auto' },
                                fontSize: { xs: 12, sm: 14 },
                                padding: { xs: '6px 12px', sm: '8px 16px' },
                                minWidth: 120,
                              }}
                            >
                              Choose file
                              <input
                                type="file"
                                hidden
                                accept="application/pdf"
                                name="offerLetter"
                                onChange={(event) => {
                                  const file = event.currentTarget.files?.[0];
                                  if (file) {
                                    if (file.type === "application/pdf") {
                                      formik.setFieldValue("offerLetter", file);
                                    } else {
                                      // Trigger error toast/snackbar
                                      setErrorOpenToast(true);
                                      event.target.value = ""; // Clear file input
                                    }
                                  }
                                }}
                              />
                            </Button>

                            {formik.values.offerLetter && (
                              <Typography
                                component="span"
                                sx={{
                                  fontSize: { xs: 10, sm: 12 },
                                  alignSelf: 'flex-end',
                                  wordBreak: 'break-word',
                                  maxWidth: '100%',
                                  textAlign: 'center',
                                  marginTop: { xs: 0.5, sm: 0 },
                                  color: "#1769aa"
                                }}
                              >
                                {formik.values.offerLetter.name}
                              </Typography>
                            )}
                          </Box>

                          {formik.touched.offerLetter && formik.errors.offerLetter && (
                            <FormHelperText error>{formik.errors.offerLetter}</FormHelperText>
                          )}
                        </Grid>



                        <Grid size={{ xs: 6, sm: 4 }}>
                          <Typography variant="body2" color="text.secondary">
                            Date of Joining
                          </Typography>

                          <CustomTextField
                            id="joiningdate"
                            name="joiningdate"
                            type="date"
                            variant="outlined"
                            // fullWidth
                            value={formik.values.joiningdate}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.joiningdate && Boolean(formik.errors.joiningdate)}
                            helperText={formik.touched.joiningdate && formik.errors.joiningdate}
                            InputLabelProps={{
                              shrink: true,
                            }}
                             inputProps={{
      min: new Date().toISOString().split('T')[0] // Only allow today and future dates
    }}
                          />

                        </Grid>
                        <Grid size={{ xs: 6, sm: 4 }}>
                          <Typography variant="body2" color="text.secondary">
                            Tentative Completion Date
                          </Typography>

                          <CustomTextField
                            id="Completiondate"
                            name="Completiondate"
                            type="date"
                            variant="outlined"
                            // fullWidth
                            value={formik.values.Completiondate}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.Completiondate && Boolean(formik.errors.Completiondate)}
                            helperText={formik.touched.Completiondate && formik.errors.Completiondate}
                            InputLabelProps={{
                              shrink: true,
                            }}
                          />
                        </Grid>

                      </>
                    )}

                    {activeStep === 2 && (
                      <Box
                        sx={{
                          // mt: 4,
                          mx: 2,
                          maxHeight: "400px",
                          overflowY: "auto",
                        }}
                      >
                        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: "bold",
                              alignSelf: "center",
                              color: isDarkMode ? "#fff" : "#333",
                            }}
                          >
                            Undertaking
                          </Typography>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={selectAll}
                                onChange={handleSelectAllChange}


                              />
                            }
                            label="Select All"
                          />
                        </Box>
                        <FormGroup>


                          {checkboxes.map(({ name, label }, index) => (
                            <FormControlLabel
                              key={`${name}-${index}`}
                              control={
                                <Checkbox
                                  name={`${name}-${index}`}
                                  checked={checkboxStates[`${name}-${index}`] || false}
                                  onChange={handleCheckboxChange}
                                />
                              }
                              label={label}
                            />
                          ))}
                        </FormGroup>
                         {/* Show extra checkbox when Select All is checked */}
                                              {selectAll && (
                                                <FormControlLabel
                                                  control={
                                                    <Checkbox
                                                      checked={confirmReadUndertaking}
                                                      onChange={(e) => setConfirmReadUndertaking(e.target.checked)}
                                                    />
                                                  }
                                                  label="Have you read all undertaking?"
                                                />
                                              )}

                        <Box display="flex" justifyContent="center" mt={3}>
                          <Button
                            onClick={() => handleConfirm(formik)}
                            variant="contained"
                            disabled={
                              !checkboxes.every(({ name }, index) => checkboxStates[`${name}-${index}`])
                            }
                            sx={{
                              bgcolor: "#1976d2",
                              color: "white",
                              "&:hover": {
                                bgcolor: "#1565c0",
                              },
                            }}
                          >
                            Update
                          </Button>
                        </Box>
                      </Box>
                    )}

                    {/* {activeStep === 4 && (
                      <Button
                        //     // onClick={handleUpdate}
                        //  onClick={() => handleConfirm(formik)}
                        onClick={() => {
                          handleUpdate();
                          handleConfirm(formik);
                        }}


                        variant="contained"
                        disabled={
                          !checkboxes.every(({ name }, index) => checkboxStates[`${name}-${index}`])
                        }
                        sx={{
                          bgcolor: "#1976d2",
                          color: "white",
                          "&:hover": {
                            bgcolor: "#1565c0",
                          },
                        }}
                      >
                        Update
                      </Button>
                    )} */}
                  </Grid>
                </Form>

                {/* Step Navigation Buttons */}
                <Box mt={3} display="flex" justifyContent="space-between">
                  <Button
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    variant="contained"
                    sx={{
                      bgcolor: "#6c757d",
                      color: "white",
                      "&:hover": { bgcolor: "#5a6268" },
                    }}
                  >
                    Back
                  </Button>

                  <Box flex="1 1 auto" />

                  <Button
                    onClick={() => handleNext(formik)}
                    variant="contained"
                    sx={{
                      bgcolor: "#1976d2",
                      color: "white",
                      "&:hover": { bgcolor: "#1565c0" },
                    }}
                    disabled={activeStep === 2 || (activeStep === 2 && !allChecked)}
                  >
                    Next
                  </Button>

                </Box>



              </>
            )}
          </Formik>
        </Scrollbar>
      </Dialog>



      {/* </Box> */}

      {/* Toast Notification */}<h3>
      <Snackbar
        open={openToast}
        autoHideDuration={10000}
        onClose={() => setOpenToast(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <MuiAlert
          onClose={() => setOpenToast(false)}
         
          severity="error"
          sx={{ width: "100%",fontWeight: 'bold' }}
        >
          {Message}
        </MuiAlert>
      </Snackbar>

</h3>
    </>
  );
};

export default OJTApplyUni;
function setSelectedValue(value: any) {
  throw new Error("Function not implemented.");
}




// "use client";
// import React, { useState } from "react";
// import { useTheme } from "@mui/material/styles";
// import {
//   Box,
//   Grid,
//   Typography,
//   Button,
//   Stepper,
//   Step,
//   StepLabel,
//   Paper,
//   FormControlLabel,
//   Checkbox,
//   Snackbar,
//   CircularProgress,
//   Modal,
//   FormControl,
//   FormGroup,
//   FormHelperText,
//   Radio,
//   Alert,
//   Dialog,
//   DialogTitle,
// } from "@mui/material";
// import MuiAlert from "@mui/material/Alert";
// import { ProfileState } from "@/store/store";
// import { useSelector } from "@/store/hooks";
// import CloudUploadIcon from '@mui/icons-material/CloudUpload';
// import * as yup from 'yup';
// import { Form, Formik } from "formik";
// import OJTAcademicDetails from "./OJTAcademicDetails";
// import CloseIcon from "@mui/icons-material/Close";
// import * as Yup from "yup";
// import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
// import { useSession } from "next-auth/react";
// import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
// import { OJTApplyOffer } from "@/app/actions/OJTDashboard/ApplyOfferAction";
// import { Any } from "react-spring";
// import Scrollbar from "@/app/components/custom-scroll/Scrollbar";



// interface OJTApplyProps {
//   isOpen: boolean;
//   closeModal: (data?: boolean) => void;
//   currentItem: any



// }

// const validationSchema = yup.object({
//   color: yup.string().required('Required'),
// });



// // Define the types for profile data structure

// const top100Films = [
//   { title: "Online Test", year: 1994 },
//   { title: "Technical Interview", year: 1972 },
//   { title: "Telephonic Interview", year: 1974 },
//   { title: "Assignment", year: 2008 },
// ];

// const Companies = [
//   {
//     value: "Cognizant Pvt.Ltd.",
//     label: "Cognizant Pvt.Ltd.",
//   },
//   {
//     value: "Teleperformance",
//     label: "Teleperformance",
//   },
//   {
//     value: "other",
//     label: "Other",
//   },
// ];

// const checkboxes = [
//   {
//     name: "agreeToTerms",
//     label:
//       "I have read and understood all regulations of On-Job Training (OJT) Policy applicable to me and I am fully aware of all terms and conditions specified in the OJT Policy.",
//   },
//   {
//     name: "subscribeNewsletter",
//     label:
//       "I shall abide by OJT Policy and Code of Conduct during OJT duration.",
//   },
//   {
//     name: "receiveUpdates",
//     label:
//       "I understand that before proceeding to OJT, I will ensure that my OJT application is approved in writing by all competent authorities. My OJT will be rejected if I proceed on OJT without prior written approval.",
//   },
//   {
//     name: "receiveUpdates",
//     label:
//       "I will send monthly reports of OJT progress to my School’s Placement Coordinator, duly certified by the authorized signatory of the organization, stating the details of OJT work done within that month.",
//   },
//   {
//     name: "receiveUpdates",
//     label:
//       "I will submit my bank statements / salary slips on a monthly basis through UMS, for the entire period of OJT/Internship, as a proof of my salary/stipend being provided to me by the OJT/Internship organization.",
//   },
//   {
//     name: "receiveUpdates",
//     label:
//       "I understand that if my OJT is terminated by the Organization or if it is cancelled by the University or if I quit the OJT on my own or in case I violate any of the regulations of OJT, I shall report back to the University for completing my academic obligations as applicable. I will neither be eligible for nor seek any relaxation in attendance or academic obligations as prescribed by the University. This may require me to register course(s) as backlog(s).",
//   },
//   {
//     name: "receiveUpdates",
//     label:
//       "I understand that I will have to appear for all the exams as per the examination schedule announced by the university. I understand that I have to fulfill my professional responsibility in organization and academics requirements like ETE/ETP, Fields project, and CA etc. simultaneously.",
//   },
//   { name: "receiveUpdates", label: "This has the consent of my parents." },
//   {
//     name: "receiveUpdates",
//     label:
//       "I will spend  minimum 6 working hours per day in the organization at least five days per week.",
//   },
//   {
//     name: "receiveUpdates",
//     label:
//       "Salaries/Stipend should be avoided in cash. Online/Bank Transfers should be recommended.",
//   },
// ];

// const OJTApplyUni: React.FC<OJTApplyProps> = ({ isOpen, closeModal, currentItem }) => {

//   if (!isOpen) return null;
//   const [openApplyform, setOpenApplyform] = React.useState(false);
//   const handleOpenApplyform = () => setOpenApplyform(true);
//   const handleCloseApplyform = () => setOpenApplyform(false);
//   const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, name: string, }[] };





//   const [company, setCompany] = React.useState("");

//   const handleChange2 = (event: any) => {
//     setCompany(event.target.value);
//   };

//   const handleChange3 = (event: any) => {
//     setSelectedValue(event.target.value);
//   };
//   const [selectedValue, setSelectedValue] = React.useState("");
//   const [selectAll, setSelectAll] = useState(false);

//   const [loading, setLoading] = useState(true); // Add loading state
//   // const profile = useSelector((state: ProfileState) => state.profile) as {
//   //   profileData: {
//   //     aggrAttendance: number;
//   //     studentUid: number;
//   //     name: string;
//   //     fatherName: string;
//   //     motherName: string;
//   //     gender: string;
//   //     studentEmail: any;
//   //     dateOfBirth: number;
//   //     fatherMobile: number;
//   //     motherMobile: number;
//   //     studentMobile: number;
//   //     fatherEmail: any;

//   //     paLine1: any;
//   //     paCityName: string;
//   //     paDistrictName: any;
//   //     paStateName: string;
//   //     paCountryName: string;
//   //     paPincode: number;

//   //     caLine1: any;
//   //     cCityName: string;
//   //     cDistrictName: string;
//   //     cStateName: string;
//   //     cCountryName: string;
//   //     cPincode: number;
//   //   }[];
//   // };



//   const theme = useTheme();
//   const isDarkMode = theme.palette.mode === "dark";

//   const [activeStep, setActiveStep] = useState(0);

//   // const [isAgreed, setIsAgreed] = useState(false);
//   const [checkboxStates, setCheckboxStates] = useState<{ [key: string]: boolean }>({});
//   const [ErroropenToast, setErrorOpenToast] = useState(false);
//   // const [openToast, setOpenToast] = useState(false);
//   const [academicData, setAcademicData] = useState<any[]>([]);
//   const [confirmReadUndertaking, setConfirmReadUndertaking] = useState(false);



//   // const handleNext = () => setActiveStep((prevStep) => prevStep + 1);
//   const handleBack = () => setActiveStep((prevStep) => prevStep - 1);

//   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, checked } = event.target;
//     setCheckboxStates((prev) => ({
//       ...prev,
//       [name]: checked,
//     }));
//   };


//   const handleUpdate = () => {
//     const allChecked = checkboxes.every((_, index) =>
//       checkboxStates[`receiveUpdates-${index}`] || checkboxStates[`agreeToTerms-${index}`] || checkboxStates[`subscribeNewsletter-${index}`]
//     );

//     if (allChecked) {
//       setOpenToast(true);
//     } else {
//       alert("Please agree to all terms before proceeding.");
//     }
//     setOpenToast(true);

//   };



//   const Step1InitialValues = {
//     offerProofType: '',
//     packageMentioned: '',
//     offerLetter: null as File | null,

//     joiningdate: '',
//     Completiondate: ''
//   };

//   const Step1ValidationSchema = Yup.object().shape({
//     offerProofType: Yup.string().required("Offer proof type is required"),
//     packageMentioned: Yup.string().required("Package mention status is required"),
//     offerLetter: Yup.mixed().required("Offer letter is required"),
//     joiningdate: Yup.mixed().required("date of joing is required"),
//     Completiondate: Yup.mixed().required("date of joing is required"),
//   });

//   const handleNext = async (formik: any) => {
//     // Only validate on step 1, where you have the fields to check
//     if (activeStep === 1) {
//       const errors = await formik.validateForm();

//       // Mark all fields as touched so validation errors are visible
//       formik.setTouched({
//         offerProofType: true,
//         packageMentioned: true,
//         offerLetter: true,
//         nocFile: true,
//         joiningdate: true,
//         Completiondate: true
//       });

//       if (Object.keys(errors).length === 0) {
//         setActiveStep((prev) => prev + 1);
//       } else {
//         return; // Don't move to next step
//       }
//     } else {
//       setActiveStep((prev) => prev + 1);
//     }
//   };

//   const [show, setShow] = useState(true);
//   const handleClose = () => {
//     closeModal(false)
//     setShow(!show);
//   };

//   const [offerProofType, setOfferProofType] = useState("");
//   const [packageMentioned, setPackageMentioned] = useState("");

//   const [fileName, setFileName] = useState('');

//   const handleFileChange = (event: any) => {
//     const file = event.target.files[0];
//     if (file) {
//       setFileName(file.name);
//     }
//   };
//   const [noc, setNoc] = useState('');
//   const handlenocChange = (event: any) => {
//     const file = event.target.files[0];
//     if (file) {
//       setNoc(file.name);
//     }
//   };


//   const allChecked =
//     checkboxes.every((_, index) =>
//       checkboxStates[`receiveUpdates-${index}`] ||
//       checkboxStates[`agreeToTerms-${index}`] ||
//       checkboxStates[`subscribeNewsletter-${index}`]
//     );

//   const handleSelectAllChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const checked = e.target.checked;
//     setSelectAll(checked);

//     const newStates: Record<string, boolean> = {};

//     checkboxes.forEach(({ name }, index) => {
//       newStates[`${name}-${index}`] = checked;
//     });

//     setCheckboxStates(newStates);

//     if (!checked) {
//       setConfirmReadUndertaking(false); // reset
//     }
//   };





//   // api fetch
//   const { data: session } = useSession();
//   const [openToast, setOpenToast] = useState(false);


//   const [Message, setMessage] = useState<any>("");

//   const handleConfirm = async (formik: any) => {



//     if (!formik || !formik.values) {
//       console.error("formik or formik.values is undefined");
//       return;
//     }

//     // console.log("formik.values", formik.values);
//     // console.log("academicData", academicData);


//     const formfields = {
//       RegistrationNumber: profilee.profileData[0]?.registerationNumber?.toString() || "N/A",
//       Attendance: academicData[0]?.AttPercentage?.toString() || "",
//       Cgpa: academicData[0]?.Cgpa?.toString() || "",
//       ERGGrades: academicData[0]?.StandingERG?.toString() || "",
//       Fgrades: academicData[0]?.FGrade?.toString() || "",
//       AttendanceBeforeDOJ: academicData[0]?.AttendanceBeforeDOJ?.toString() || "",
//       Driveid: currentItem.driveId,
//       PackageProof: formik.values.packageMentioned || "",
//       OfferProofType: formik.values.offerProofType || "",
//       DateofJoining: formik.values.joiningdate || "",
//       TentativeDate: formik.values.Completiondate || "",
//       OfferLetter: formik.values.offerLetter?.name || "",
//       OfferType: "Placement",
//       OfferSource: "Offer through University",



//     };

//     console.log("Sending to API:", formfields);

//     if (!session || !session.user || !session.user.token) {
//       throw new Error("Session or token is missing");
//     }
//     let splitValue = session.user.token.split("NEXT2121ANG");
//     const credentialsJson = JSON.stringify(formfields);

//     const { Data } = encryptData(credentialsJson, splitValue[1]);
//     const response1 = await OJTApplyOffer(Data);

//     let apiData = response1.ApiData;
//     const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
//     const parsedData = JSON.parse(decryptedData);

//     console.log("API Response:", parsedData);

//     if (Array.isArray(parsedData) && parsedData[0]?.msg) {
//       setMessage(parsedData[0].msg);
//     } else if (parsedData.msg) {
//       setMessage(parsedData.msg);
//     } else {
//       setMessage("Unexpected response");
//     }
//     setOpenToast(true);


//   };



//   if (!loading) {
//     return (
//       <Box
//         display="flex"
//         justifyContent="center"
//         alignItems="center"
//         minHeight="100vh"
//       >
//         <CircularProgress />
//       </Box>
//     );
//   }

//   return show && (
//     <>
//       <Snackbar
//         open={ErroropenToast}
//         autoHideDuration={3000}
//         onClose={() => setErrorOpenToast(false)}
//         anchorOrigin={{ vertical: "top", horizontal: "center" }}
//       >
//         <Alert onClose={() => setErrorOpenToast(false)} severity="error" sx={{ width: "150%" }}>
//           Please choose a PDF file only.
//         </Alert>

//       </Snackbar>



//       <Dialog
//         open={isOpen}
//         onClose={handleClose}
//         scroll="paper"
//         fullWidth
//         maxWidth="lg"
//         PaperProps={{
//           sx: {
//             width: { xs: "90%", md: "60%" },
//             height: { md: "70%" },
//             p: 2
//           },
//         }}
//       >
//         <Scrollbar sx={{ height: { xs: "300px", md: "900px" } }}>
//           {/* Close Button */}
//           <Box
//             onClick={handleClose}
//             sx={{
//               display: "inline-flex",
//               alignItems: "center",
//               justifyContent: "center",
//               cursor: "pointer",
//               float: "right",
//               marginRight: "10px",
//               padding: "2px",
//               color: "black",
//               backgroundColor: "lightgrey",
//               borderRadius: "50%",
//               m: 2,
//             }}
//           >
//             <CloseIcon sx={{ width: "15px", height: "15px" }} />
//           </Box>



//           <DialogTitle sx={{
//             mb: 3,
//             textAlign: "center",
//             color: "primary.main",
//             fontWeight: 600,
//           }}>
//             Offer Through University

//           </DialogTitle>


//           <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 3 }}>
//             <Step>
//               <StepLabel>Academic Information</StepLabel>
//             </Step>
//             <Step>
//               <StepLabel>Offer Details</StepLabel>
//             </Step>

//             <Step>
//               <StepLabel>Undertaking</StepLabel>
//             </Step>
//           </Stepper>

//           <Formik
//             initialValues={Step1InitialValues}
//             validationSchema={Step1ValidationSchema}
//             enableReinitialize
//             onSubmit={(values) => {


//             }}
//           >
//             {(formik) => (
//               <>
//                 <Form onSubmit={formik.handleSubmit}>
//                   <Grid container spacing={2}>
//                     {activeStep === 0 && <OJTAcademicDetails onDataFetched={setAcademicData} />}

//                     {activeStep === 1 && (
//                       <>
//                         <Grid size={{ xs: 4 }}>
//                           <Typography variant="body2" color="text.secondary">
//                             Company Name
//                           </Typography>
//                           <Typography variant="subtitle1" mb={0.5} fontWeight={600}>
//                             {currentItem.company}
//                           </Typography>
//                         </Grid>

//                         <Grid size={{ xs: 4 }}>
//                           <Typography variant="body2" color="text.secondary">
//                             Offer Type
//                           </Typography>

//                           <Typography variant="subtitle1" mb={0.5} fontWeight={600}>
//                             {/* {currentItem.drivetype} */}
//                             Placement
//                           </Typography>

//                         </Grid>
//                         <Grid size={{ xs: 4 }}>
//                           <Typography variant="body2" color="text.secondary">
//                             Offer Source
//                           </Typography>

//                           <Typography variant="subtitle1" mb={0.5} fontWeight={600}>
//                             {/* {currentItem.drivetype
//                           } */}Offer Through University

//                           </Typography>

//                         </Grid>
//                         <Grid size={{ xs: 4 }}>
//                           <Typography variant="body2" color="text.secondary">
//                             Offer Proof Type
//                           </Typography>

//                           <FormControl
//                             sx={{ width: "100%" }}
//                             error={Boolean(formik.touched.offerProofType && formik.errors.offerProofType)}
//                           >
//                             <Box>
//                               <FormControlLabel
//                                 value="email"
//                                 label="E-mail"
//                                 name="offerProofType"
//                                 control={
//                                   <Radio
//                                     checked={formik.values.offerProofType === "email"}
//                                     onChange={formik.handleChange}
//                                   />
//                                 }
//                               />
//                               <FormControlLabel
//                                 value="letter"
//                                 label="Offer Letter"
//                                 name="offerProofType"
//                                 control={
//                                   <Radio
//                                     checked={formik.values.offerProofType === "letter"}
//                                     onChange={formik.handleChange}
//                                   />
//                                 }
//                               />
//                             </Box>

//                             <FormHelperText>
//                               {formik.touched.offerProofType && formik.errors.offerProofType}
//                             </FormHelperText>
//                           </FormControl>

//                         </Grid>

//                         <Grid size={{ xs: 4 }}>
//                           <Typography variant="body2" color="text.secondary">
//                             Package Mentioned on Offer Letter
//                           </Typography>

//                           <FormControl
//                             sx={{ width: "100%" }}
//                             error={Boolean(formik.touched.packageMentioned && formik.errors.packageMentioned)}
//                           >
//                             <Box>
//                               <FormControlLabel
//                                 value="yes"
//                                 label="Yes"
//                                 name="packageMentioned"
//                                 control={
//                                   <Radio
//                                     checked={formik.values.packageMentioned === "yes"}
//                                     onChange={formik.handleChange}
//                                   />
//                                 }
//                               />
//                               <FormControlLabel
//                                 value="no"
//                                 label="No"
//                                 name="packageMentioned"
//                                 control={
//                                   <Radio
//                                     checked={formik.values.packageMentioned === "no"}
//                                     onChange={formik.handleChange}
//                                   />
//                                 }
//                               />
//                             </Box>

//                             <FormHelperText>
//                               {formik.touched.packageMentioned && formik.errors.packageMentioned}
//                             </FormHelperText>
//                           </FormControl>

//                         </Grid>

//                         <Grid size={{ xs: 6, sm: 4 }}>
//                           <Typography variant="body2" color="text.secondary">
//                             Offer Letter
//                           </Typography>

//                           <Box
//                             sx={{
//                               display: 'flex',
//                               flexDirection: { xs: 'column', sm: 'row' },
//                               alignItems: { xs: 'center', sm: 'flex-end' },
//                               gap: { xs: 1, sm: 1 },
//                             }}
//                           >
//                             <Button
//                               component="label"
//                               variant="outlined"
//                               startIcon={<CloudUploadIcon />}
//                               sx={{
//                                 borderRadius: 1,
//                                 height: { xs: 36, sm: 40 },
//                                 width: { xs: '100%', sm: 'auto' },
//                                 fontSize: { xs: 12, sm: 14 },
//                                 padding: { xs: '6px 12px', sm: '8px 16px' },
//                                 minWidth: 120,
//                               }}
//                             >
//                               Choose file
//                               <input
//                                 type="file"
//                                 hidden
//                                 accept="application/pdf"
//                                 name="offerLetter"
//                                 onChange={(event) => {
//                                   const file = event.currentTarget.files?.[0];
//                                   if (file) {
//                                     if (file.type === "application/pdf") {
//                                       formik.setFieldValue("offerLetter", file);
//                                     } else {
//                                       // Trigger error toast/snackbar
//                                       setErrorOpenToast(true);
//                                       event.target.value = ""; // Clear file input
//                                     }
//                                   }
//                                 }}
//                               />
//                             </Button>

//                             {formik.values.offerLetter && (
//                               <Typography
//                                 component="span"
//                                 sx={{
//                                   fontSize: { xs: 10, sm: 12 },
//                                   alignSelf: 'flex-end',
//                                   wordBreak: 'break-word',
//                                   maxWidth: '100%',
//                                   textAlign: 'center',
//                                   marginTop: { xs: 0.5, sm: 0 },
//                                   color: "#1769aa"
//                                 }}
//                               >
//                                 {formik.values.offerLetter.name}
//                               </Typography>
//                             )}
//                           </Box>

//                           {formik.touched.offerLetter && formik.errors.offerLetter && (
//                             <FormHelperText error>{formik.errors.offerLetter}</FormHelperText>
//                           )}
//                         </Grid>



//                         <Grid size={{ xs: 6, sm: 4 }}>
//                           <Typography variant="body2" color="text.secondary">
//                             Date of Joining
//                           </Typography>

//                           <CustomTextField
//                             id="joiningdate"
//                             name="joiningdate"
//                             type="date"
//                             variant="outlined"
//                             // fullWidth
//                             value={formik.values.joiningdate}
//                             onChange={formik.handleChange}
//                             onBlur={formik.handleBlur}
//                             error={formik.touched.joiningdate && Boolean(formik.errors.joiningdate)}
//                             helperText={formik.touched.joiningdate && formik.errors.joiningdate}
//                             InputLabelProps={{
//                               shrink: true,
//                             }}
//                           />

//                         </Grid>
//                         <Grid size={{ xs: 6, sm: 4 }}>
//                           <Typography variant="body2" color="text.secondary">
//                             Tentative Completion Date
//                           </Typography>

//                           <CustomTextField
//                             id="Completiondate"
//                             name="Completiondate"
//                             type="date"
//                             variant="outlined"
//                             // fullWidth
//                             value={formik.values.Completiondate}
//                             onChange={formik.handleChange}
//                             onBlur={formik.handleBlur}
//                             error={formik.touched.Completiondate && Boolean(formik.errors.Completiondate)}
//                             helperText={formik.touched.Completiondate && formik.errors.Completiondate}
//                             InputLabelProps={{
//                               shrink: true,
//                             }}
//                           />
//                         </Grid>

//                       </>
//                     )}

//                     {activeStep === 2 && (
//                       <Box
//                         sx={{
//                           mx: 2,
//                           maxHeight: "400px",
//                           overflowY: "auto",
//                         }}
//                       >
//                         {/* Heading and Select All */}
//                         <Box sx={{ display: "flex", justifyContent: "space-between" }}>
//                           <Typography
//                             variant="h5"
//                             sx={{
//                               fontWeight: "bold",
//                               alignSelf: "center",
//                               color: isDarkMode ? "#fff" : "#333",
//                             }}
//                           >
//                             Undertaking
//                           </Typography>
//                           <FormControlLabel
//                             control={
//                               <Checkbox
//                                 checked={selectAll}
//                                 onChange={handleSelectAllChange}
//                               />
//                             }
//                             label="Select All"
//                           />
//                         </Box>

//                         {/* Main checkboxes */}
//                         <FormGroup>
//                           {checkboxes.map(({ name, label }, index) => (
//                             <FormControlLabel
//                               key={`${name}-${index}`}
//                               control={
//                                 <Checkbox
//                                   name={`${name}-${index}`}
//                                   checked={checkboxStates[`${name}-${index}`] || false}
//                                   onChange={handleCheckboxChange}
//                                 />
//                               }
//                               label={label}
//                             />
//                           ))}
//                         </FormGroup>

//                         {/* Show extra checkbox when Select All is checked */}
//                         {selectAll && (
//                           <FormControlLabel
//                             control={
//                               <Checkbox
//                                 checked={confirmReadUndertaking}
//                                 onChange={(e) => setConfirmReadUndertaking(e.target.checked)}
//                               />
//                             }
//                             label="Have you read all undertaking?"
//                           />
//                         )}

//                         {/* Update Button */}
//                         <Box display="flex" justifyContent="center" mt={3}>
//                           <Button
//                             onClick={() => handleConfirm(formik)}
//                             variant="contained"
//                             disabled={
//                               !checkboxes.every(({ name }, index) => checkboxStates[`${name}-${index}`]) ||
//                               (selectAll && !confirmReadUndertaking)
//                             }
//                             sx={{
//                               bgcolor: "#1976d2",
//                               color: "white",
//                               "&:hover": {
//                                 bgcolor: "#1565c0",
//                               },
//                             }}
//                           >
//                             Update
//                           </Button>
//                         </Box>
//                       </Box>

//                     )}

//                     {activeStep === 4 && (
//                       <Button
//                         //     // onClick={handleUpdate}
//                         //  onClick={() => handleConfirm(formik)}
//                         onClick={() => {
//                           handleUpdate();
//                           handleConfirm(formik);
//                         }}


//                         variant="contained"
//                         disabled={
//                           !checkboxes.every(({ name }, index) => checkboxStates[`${name}-${index}`])
//                         }
//                         sx={{
//                           bgcolor: "#1976d2",
//                           color: "white",
//                           "&:hover": {
//                             bgcolor: "#1565c0",
//                           },
//                         }}
//                       >
//                         Update
//                       </Button>
//                     )}
//                   </Grid>
//                 </Form>

//                 {/* Step Navigation Buttons */}
//                 <Box mt={3} display="flex" justifyContent="space-between">
//                   <Button
//                     disabled={activeStep === 0}
//                     onClick={handleBack}
//                     variant="contained"
//                     sx={{
//                       bgcolor: "#6c757d",
//                       color: "white",
//                       "&:hover": { bgcolor: "#5a6268" },
//                     }}
//                   >
//                     Back
//                   </Button>

//                   <Box flex="1 1 auto" />

//                   <Button
//                     onClick={() => handleNext(formik)}
//                     variant="contained"
//                     sx={{
//                       bgcolor: "#1976d2",
//                       color: "white",
//                       "&:hover": { bgcolor: "#1565c0" },
//                     }}
//                     disabled={activeStep === 3 || (activeStep === 2 && !allChecked)}
//                   >
//                     Next
//                   </Button>

//                 </Box>



//               </>
//             )}
//           </Formik>
//         </Scrollbar>
//       </Dialog>



//       {/* </Box> */}

//       {/* Toast Notification */}
//       <Snackbar
//         open={openToast}
//         autoHideDuration={8000}
//         onClose={() => setOpenToast(false)}
//         anchorOrigin={{ vertical: "top", horizontal: "center" }}
//       >
//         <MuiAlert
//           onClose={() => setOpenToast(false)}
//           severity="info"
//           sx={{ width: "100%" }}
//         >
//           {Message}
//         </MuiAlert>
//       </Snackbar>


//     </>
//   );
// };

// export default OJTApplyUni;
// function setSelectedValue(value: any) {
//   throw new Error("Function not implemented.");
// }

