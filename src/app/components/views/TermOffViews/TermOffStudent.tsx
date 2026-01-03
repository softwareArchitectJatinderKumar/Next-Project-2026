'use client'
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import {Grid,Tooltip,Zoom,FormHelperText} from "@mui/material";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { useFormik } from 'formik';
import Snackbar from "@mui/material/Snackbar";  // ✅ Import Snackbar for alerts
import Alert from "@mui/material/Alert";                
    // ✅ Import Alert for styling

import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";                                      




import {  GetTermoffData,GetTermOffEligibility,SaveTermOffData} from '@/app/actions/termOffAction/termOffStudentAction';

import { Formik,useFormikContext , Form, Field } from "formik";

import * as Yup from "yup";
import React from "react";

import {
  Container,
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Typography,
  Box,
  
  alertTitleClasses,
} from "@mui/material";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";

const TermOffStudent =()=>
{   
 const BCrumb = [
     {
       to: "/dashboard",
       title: "Home",
     },
     {
       title: "TermOff",
       
     },
   ];
  const [alertMessage, setAlertMessage] = useState<string>("");
const [openAlert, setOpenAlert] = useState(false); 
const [isDisabled, setIsDisabled] = useState(false);
const [loadingMessage, setLoadingMessage] = useState("Loading...");

const[reason,setReason]=useState("");
const [error, setError] = useState(null); // Ensure error state is defined
const [isPopupVisible, setIsPopupVisible] = useState(false);

const [fileUploadButtonColor,setFileUploadButtonColor]=useState<boolean>(true);
const [termOffSession, settermOffSession] = useState('');
const [fileName,setFileName]=useState<string>('');
const [fileName1,setFileName1]=useState<string>('');
 const { data: session } = useSession();

 const [loading, setLoading] = useState(true);

type FormData = {
  registrationNo: string;
  phoneNo: string;
  parentContactNo: string;
  email: string;
  reason: string;
  relevantDocument: File | null;
  applicationForm: File | null;
  feeType:string;
  termOffCharges:string;

};
const [apiDataa, setApiData] = useState<FormData | null>(null);
  
  // ✅ Close alert function
  const handleCloseAlert = () => {
    setOpenAlert(false);
  };
useEffect(() => {
  const fetchData = async () => {
    try {
      
      // const profilee = useSelector((state: ProfileState) => state.profile) as {
      //   profileData: { registerationNumber: number }[];
      // };
      // alert("Profile State:\n" + JSON.stringify(profilee, null, 2));
     // setLoading(true); // Start loading
      const tokenPart = session?.user?.token?.split("NEXT2121ANG")[1];
      if (!tokenPart) {
        console.warn("Token part missing. Skipping API calls.");
        return;
      }

      // --- 1. Check Eligibility ---
      try {
        const response = await GetTermOffEligibility();
        if (!response) throw new Error("No response received from eligibility check.");

        if (response.status === "success") {
          const decrypted = decryptDataforResponse(response.ApiData, tokenPart);
          const parsed = JSON.parse(decrypted);
          const data11 = parsed.Result[0];
          settermOffSession(data11.TermId);
          if (data11.PaymentStatus === "Y" || (data11.IsSuccess == 1 && data11.TermOffCharges === "0")) {
           // setAlertMessage("Your Term Off Application is in Process");
        //    alert("Your Term Off Application is in Process");
      //  alert("done");
  //console.log(data11);
 

              setAlertMessage("Your Term Off Application is in Process");
           // setAlertSeverity("info");
            setOpenAlert(true);
            //setIsVisible(true);
           setIsDisabled(true);
          }

         // data11.Status = "NA"; // force NA for your test
          if (data11.Status === "NA") {
            setAlertMessage("Interface is not Open.....Go to Window");
           // alert("Interface is not Open.....Go to Window");
            //setIsPopupVisible(true);
            setOpenAlert(true);
            //setIsVisible(true);
            setIsDisabled(true);
          }

          if (data11.Approved === "N") {
            setIsDisabled(true);
            setAlertMessage("You are not Authorised to open this page....Go to Window");
            //setIsPopupVisible(true);
            setOpenAlert(true);
          }
        }
      } catch (eligibilityError) {
        console.error("Eligibility API error:", eligibilityError);
      }

      // --- 2. Get Applied Term-Off Data ---
      try {
        const response1 = await GetTermoffData();
        if (!response1) throw new Error("No response received from term-off data.");

        if (response1.status === "success") {
          const decrypted = decryptDataforResponse(response1.ApiData, tokenPart);
          const parsed = JSON.parse(decrypted);
          const data12 = parsed.Result[0];

         // alert("Data Of State111:\n" + JSON.stringify(parsed, null, 2));

          const mappedData = {
            registrationNo: data12.RegistrationNumber || "",
            phoneNo: data12.MobileNo || "",
            parentContactNo: data12.ParentContact || "",
            email: data12.EmailID || "",
            reason: data12.Reason || "",
            relevantDocument: null,
            applicationForm: null,
            feeType: data12.FeeType || "",
            termOffCharges: data12.TermOffCharges || "",
            
          };
          setApiData(mappedData);
        
          if (data12.PaymentStatus === "Y" || (data12.IsSuccess == 1 && data12.TermOffCharges === "0")) {
            setAlertMessage("Your Term Off Application is in Process");
            setIsDisabled(true);
            setOpenAlert(true);
          }

          if (data12.Status === "NA") {
            setIsDisabled(true);
            setAlertMessage("Interface is not Open.....Go to Window");
           // setIsPopupVisible(true);
           setOpenAlert(true);
          }

          if (data12.Approved === "N") {
            setIsDisabled(true);
            setAlertMessage("You are not Authorised to open this page....Go to Window");
            //setIsPopupVisible(true);
            setOpenAlert(true);
          }
        }
      } catch (termOffError) {
        console.error("Term-off data API error:", termOffError);
      }

    } catch (e) {
      console.error("Unexpected error during combined data fetch:", e);
    }
    finally{
     // setLoading(false); // Done loading
    }
  };

  fetchData();
}, []);

  const validationSchema = Yup.object({
    registrationNo: Yup.string()
      .required("Registration No is required")
      .matches(/^\d+$/, "Registration No must be a number"),
    phoneNo: Yup.string()
      .required("Phone/Mobile No is required")
      .matches(/^\d{10}$/, "Phone/Mobile No must be 10 digits"),
    parentContactNo: Yup.string()
      .required("Parent Contact No is required")
      .matches(/^\d{10}$/, "Parent Contact No must be 10 digits"),
    email: Yup.string()
      .required("Email is required")
      .email("Enter a valid email"),
    reason: Yup.string().required("Please select a reason"),
    relevantDocument: Yup.mixed().required("Please attach a relevant document"),
    applicationForm: Yup.mixed().required("Please attach the application form"),
  });

  const initialValues = {
    registrationNo: apiDataa?.registrationNo || "",
    phoneNo: apiDataa?.phoneNo || "",
    parentContactNo: apiDataa?.parentContactNo || "",
    email: apiDataa?.email || "",
    reason: apiDataa?.reason || "",
    relevantDocument: null, // Keep null unless you handle file uploads
    applicationForm: null,
    feeType:apiDataa?.feeType||"",
    termOffCharges:apiDataa?.termOffCharges || "",
    
  };     
  const handleTermOffSubmit = async (values:any) => {
    
      //setLoading(true);
      const tokenPart = session?.user?.token?.split("NEXT2121ANG")[1];
      if (!tokenPart) throw new Error("Invalid session token");
      const formfields = {
        LoginName: values.registrationNo,  // Replace with correct login name if different
        RegNo: values.registrationNo,
        StudentMobile: values.phoneNo,
        ParentsMobile: values.parentContactNo,
        EmailId: values.email,
        Reason: values.reason,
        AnyOther: values.reason === "Other" ? (values.otherReason || "") : "null",
        DocFileName: values.relevantDocument?.name || "",
        UnderTakingFileName: values.applicationForm?.name || "",
        ReceiptFileName: "", // ✅ explicitly set to null
        FeeType: values.feeType,
        TermOffCharges: values.termOffCharges,
        Typee: "Student",

      };
      
      alert("Payload:\n" + JSON.stringify(formfields, null, 2));
      
      // 🧾 2. Convert to JSON string
      const credentialsJson = JSON.stringify(formfields);
       if (!session || !session.user || !session.user.token) {
              throw new Error("Session or token is missing");
            }
            let splitValue = session.user.token.split("NEXT2121ANG");
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await SaveTermOffData(Data);
   if (response.status === "success") {
          let apiData = response.ApiData;
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          // alert(JSON.stringify(parsedData, null, 2));

   }
  }

  const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit: handleTermOffSubmit
        });
        useEffect(() => {
          if (apiDataa) {
           // alert("hellow");
           // alert(apiDataa.registrationNo);
            formik.setValues({
              registrationNo: apiDataa.registrationNo,
              phoneNo: apiDataa.phoneNo,
              parentContactNo: apiDataa.parentContactNo,
              email: apiDataa.email,
              reason: apiDataa.reason,
              relevantDocument: null,
              applicationForm: null,
              feeType: apiDataa.feeType,
              termOffCharges: apiDataa.termOffCharges,

            });
          }
        }, [apiDataa]);
        const handleFile = (
            event: React.ChangeEvent<HTMLInputElement>,
            fileType: 'file' | 'file1'
          ) => {
            const file = event.currentTarget.files?.[0];
            if (file) {
              setFileUploadButtonColor(true);
          
              if (fileType === 'file') {
                formik.setFieldValue('relevantDocument', file);
                setFileName(file.name); // for first button
              } else if (fileType === 'file1') {
                formik.setFieldValue('applicationForm', file);
                setFileName1(file.name); // for second button
              }
            } else {
              setFileUploadButtonColor(false);
          
              if (fileType === 'file') {
                formik.setFieldValue('relevantDocument', null);
                setFileName('');
              } else if (fileType === 'file1') {
                formik.setFieldValue('applicationForm', null);
                setFileName1('');
              }
            }
          };

  return (
   <>
      <Breadcrumb title="Term Off Application" items={BCrumb} />
    <Container 
      sx={{
        padding: 1,
      }}
    >
      <Card>
      
        <CardContent
          sx={{
            padding: "2rem",
          }}
        >
         
         <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={2}>
              <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>
                              
                <TextField
                  label="Registration No"
                  name="registrationNo"
                  fullWidth
                  margin="normal"
                  value={formik.values.registrationNo}
                  onChange={formik.handleChange}
                  error={formik.touched.registrationNo && Boolean(formik.errors.registrationNo)}
                  helperText={formik.touched.registrationNo && formik.errors.registrationNo}
                  
                />
                </Grid>
                <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>
                   
                     
                <TextField
                  label="Phone/Mobile No"
                  name="phoneNo"
                  value={formik.values.phoneNo}
  onChange={formik.handleChange}
                  fullWidth
                  margin="normal"
                  error={formik.touched.phoneNo && Boolean(formik.errors.phoneNo)}
                  helperText={formik.touched.phoneNo && formik.errors.phoneNo}
                  
                />
                 </Grid>
                 </Grid>
                 <Grid container spacing={2}>
              <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>
              <TextField
                  label="Parent Contact No"
                  name="parentContactNo"
                  value={formik.values.parentContactNo}
  onChange={formik.handleChange}
                  fullWidth
                  margin="normal"
                  error={formik.touched.parentContactNo && Boolean(formik.errors.parentContactNo)}
                  helperText={formik.touched.parentContactNo && formik.errors.parentContactNo}
                  
                />

              </Grid>
              <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>

              <TextField
                  label="Email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  fullWidth
                  margin="normal"
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                  
                />

              </Grid>
              </Grid>
             

              
              
<Grid container spacing={2}>
                   <Grid size={{lg: 6, sm: 6, xs: 12, md: 6 }}>
                   <TextField
                  label="Fee Type"
                  name="feeType"
                  value={formik.values.feeType}
                  onChange={formik.handleChange}
                  fullWidth
                  margin="normal"
                  error={formik.touched.feeType && Boolean(formik.errors.feeType)}
                  helperText={formik.touched.feeType && formik.errors.feeType}
                  InputProps={{
                    readOnly: true,
                  }}
                 
                  InputLabelProps={{
                    shrink: true, 
                    sx: {
                      color: "#000", // Makes the label black
                     // Makes the label bold
                    },
                  }} // Keeps the label above when data is present
                  sx={{
                   "& .MuiInputBase-root.Mui-disabled": {
      fontWeight: "bold", // Makes the text bold
      color: "#000", // Keeps the text black
      WebkitTextFillColor: "#000", // Fix for some browsers
                    },}}
                />
                   
                   </Grid>
                   <Grid size={{lg: 6, sm: 6, xs: 12, md: 6 }}>
                    <TextField
                  label="Processing Fee(Non Refundable)"
                  name="termOffCharges"
                  fullWidth
                  margin="normal"
                  value={formik.values.termOffCharges}
                  onChange={formik.handleChange}
                  error={formik.touched.termOffCharges && Boolean(formik.errors.termOffCharges)}
                  helperText={formik.touched.termOffCharges && formik.errors.termOffCharges}
                  InputProps={{
                    readOnly: true,
                  }}
                  InputLabelProps={{
                    shrink: true, 
                    sx: {
                      color: "#000", // Makes the label black
                      // Makes the label bold
                    },
                  }} // Keeps the label above when data is present
                  sx={{
                   "& .MuiInputBase-root.Mui-disabled": {
      fontWeight: "bold", // Makes the text bold
      color: "#000", // Keeps the text black
      WebkitTextFillColor: "#000", // Fix for some browsers
                    },}}
                />        
                   </Grid>
                   </Grid>
                   {/* //1111111 */}
                   <Grid container spacing={2}>
                   <Grid size={{lg: 6, sm: 6, xs: 12, md: 6 }}>
                    <div><Tooltip slots={{ transition: Zoom }} title="Upload Relevant Document" arrow placement="bottom"><Button fullWidth size="large" variant="outlined" color={fileUploadButtonColor?"primary":"error"} component="label">Upload File
                        <input hidden type="file" accept=".pdf" disabled={isDisabled} onChange={(e) => handleFile(e, 'file')}/></Button></Tooltip>
                        {fileName && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" >{fileName}</Typography>}
              
      {formik.touched.relevantDocument && formik.errors.relevantDocument && (
        <FormHelperText error>{formik.errors.relevantDocument}</FormHelperText>
      )}
                        </div></Grid>
                        <Grid size={{lg: 6, sm: 6, xs: 12, md: 6 }}>
                    <div><Tooltip slots={{ transition: Zoom }} title="Upload Application Form" arrow placement="bottom"><Button fullWidth size="large" variant="outlined" color={fileUploadButtonColor?"primary":"error"} component="label">Upload File
                        <input hidden type="file" accept=".pdf"   disabled={isDisabled} onChange={(e) => handleFile(e, 'file1')} /></Button></Tooltip>
                        {fileName1 && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{fileName1}</Typography>}
                         {formik.touched.applicationForm && formik.errors.applicationForm && (
        <FormHelperText error>{formik.errors.applicationForm}</FormHelperText>
      )}
                        </div></Grid>
                        
              </Grid>
                   <FormControl fullWidth margin="normal">
                  <InputLabel id="reason-select-label">Reason</InputLabel>
                  <Select
                    labelId="reason-select-label"
                    name="reason"
                    value={formik.values.reason}
                    onChange={formik.handleChange}
                   
                    error={formik.touched.reason && Boolean(formik.errors.reason)}
                  >
                    <MenuItem value="Health Issues">Health Issues</MenuItem>
                    <MenuItem value="Family Emergency">Family Emergency</MenuItem>
                    <MenuItem value="Medical ground">Medical Ground</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </Select>
                  {formik.touched.reason && formik.errors.reason && (
                    <Typography color="error">{formik.errors.reason}</Typography>
                  )}
                  {/* Show textbox only if "Other" is selected */}
{formik.values.reason === 'Other' && (
  <TextField
    fullWidth
    margin="normal"
    label="Please specify"
    name="otherReason"
    placeholder="Write Other Reason Here "
    //onChange={handleChange}
  />
)}


                </FormControl>    
                <Grid size={{ lg: 6, sm: 6, xs: 12, md: 6 }}>


<TextField
    label="Term Off Session"
    name="TermId"
    value={termOffSession || ''}
    onChange={formik.handleChange}
    fullWidth
    margin="normal"
  />

</Grid>              
                             
                {/* Submit Button */}
                <Grid size={{lg:4,sm:6,xs:12,md:4}}
                 display="flex" 
                 justifyContent="center" 
                 alignItems="center"
                 mt={2}>
                    <Button type="submit" disabled={isDisabled} variant="outlined" size="large" >  Submit & 💳 Pay</Button>
                    </Grid>
                
              </form>
          <Snackbar
                  open={openAlert}
                  autoHideDuration={10000} // Hide after 3 seconds
                  onClose={handleCloseAlert}
                  
                  anchorOrigin={{ vertical: "top", horizontal: "center" }} // ✅ Alert on right side
                >
                  <Alert onClose={handleCloseAlert} severity={"info"} sx={{ width: "100%" }}>
                    {alertMessage}
                  </Alert>
                </Snackbar>
            
        </CardContent>
      </Card>
    </Container>  
    </>  
             
  );       
  
}
export default TermOffStudent;                                           