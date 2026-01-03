"use client";
import React, { useEffect, useState } from "react";
import { FormikErrors, FormikHelpers, FormikValues, useFormik } from 'formik';
import * as yup from 'yup';
import {
  Box,
  Typography,
  Container,
  MenuItem,
  Button,
  FormControlLabel,
  Divider,useMediaQuery,
  IconButton, Snackbar, Alert,
  CircularProgress
} from "@mui/material";
import CustomFormLabel from "../../../forms/theme-elements/CustomFormLabel";
import CustomTextField from "../../../forms/theme-elements/CustomTextField"; 
import CustomCheckbox from '@/app/components/forms/theme-elements/CustomCheckbox';
import { Download } from '@mui/icons-material';  
import Grid from "@mui/material/Grid";
import { IconDownload } from "@tabler/icons-react";
import { getStudentCGPAAction, postCoordinatorRegistrationAction } from "@/app/actions/placementAction/CoordinatorRegistrationActions/CoordinatorRegistrationAction";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";


const validationSchema = yup.object({   
  briefWrite: yup
    .string()   
    .required('Brief description required to be filled / Mention NA(in case of blank)'),

    likedislike: yup
    .string()   
    .required('Likes and Dislikes required to be filled / Mention NA(in case of blank)'),

    participationactivities: yup
    .string()   
    .required('Participation Activities are required to be filled / Mention NA(in case of blank)'),


    participationsports: yup
    .string()   
    .required('Participation Sports are required to be filled / Mention NA(in case of blank)'),


    participationevents: yup
    .string()   
    .required('Participation Events are required to be filled / Mention NA(in case of blank)'),

    appointearlier: yup
    .string()   
    .required('Mention Earlier Appointed as SPC / Mention NA(in case of blank)'),
});


// Form data state interface
interface FormData {
  briefWrite: string;
  likedislike: string;
  participationactivities: string;
  participationsports: string;
  participationevents: string;
  appointearlier: string;
  isCertified: boolean;
}
 
const PlacementCoordinatorRegForm = () => {
   const [loading, setLoading] = useState<boolean>(true);
   const [studentcgpa, setstudentcgpa] = useState(0); 
   const [error, setError] = useState<string | null>(null);
   const { data: session } = useSession();
   let [submiterrors, setSubmiterrors] = useState<string|null>(null);
   const [openToast, setOpenToast] = useState(false);
   let [message, setMessage] = useState<string|null>(null);

   useEffect(() => {
      const fetchStudentCGPA = async () => {
        
        try {
          setLoading(true);
    
          const response = await getStudentCGPAAction();
          if (response.status === "success") {
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(
              response.ApiData,
              splitValue[1]
            );
            const parsedData = JSON.parse(decryptedData);
            setstudentcgpa(parsedData[0]?.cgpa);
       
            if(parsedData[0]?.cgpa <= 5.0 )
            {
              setMessage("Student with CGPA below 5.0 can not apply for SPC.");
              setOpenToast(true); 

            }
            
          } else {
            setError(response.message);
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : "Unknown error occurred");
        } finally {
          setLoading(false);
           
        }
      };
  
      fetchStudentCGPA();
    }, []);

    const handleCloseToast = () => {
      setOpenToast(false);
    };

  const [formData, setFormData] = React.useState<FormData>({
    briefWrite: "",
    likedislike: "",
    participationactivities: "",
    participationsports: "",
    participationevents: "",
    appointearlier: "",
    isCertified: true,  // default checked state for checkbox
  });



  const formik = useFormik<FormData>({
    initialValues: {
      briefWrite: '',
      likedislike:'',
      participationactivities:'',
      participationsports:'',
      participationevents:'',
      appointearlier:'',
      isCertified:true,
    },
    validationSchema,
    onSubmit:  async (values: FormData, formikHelpers: FormikHelpers<FormData>) => {
      const { setErrors } = formikHelpers;

     
      const errors: FormikErrors<FormData> = {};
     
        if (!values.briefWrite) {
          errors.briefWrite = 'Please fill out this field';
        }

        if (Object.keys(errors).length > 0) {
          setErrors(errors);  
          setSubmiterrors("Please fill mandatory fields");
          return;  
        }

    },
  
  });

  const handleDownload = () => {
     
    const fileUrl = 'https://ums.lpu.in/lpuums/Static%20Information/Guidelines%20for%20SPC%20Appointment%202021-22%20onwards%20(04.03.22)%20Student%20version.pdf';   
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = 'downloaded-file.pdf';  
    link.click();  
  };
   
   

  const handleSubmit = async () => {
    setSubmiterrors(null);
        
    if (formik.values.briefWrite == "" || formik.values.likedislike == "" || formik.values.participationactivities == ""
       || formik.values.participationsports == ""|| formik.values.participationevents == ""||formik.values.appointearlier == "" || formik.values.isCertified == false) {
      setSubmiterrors("Please fill mandatory fields / Click on checkbox to Certify");
 
       
      return;
      
    }
    else
    {
   
     let newformData = new FormData();
     
     newformData.append("briefWrite", formik.values.briefWrite);
     newformData.append("likeDislike", formik.values.likedislike);
     newformData.append("participationActivities", formik.values.participationactivities);
     newformData.append("participationSports", formik.values.participationsports);
     newformData.append("participationEvents", formik.values.participationevents);
     newformData.append("appointedEarlier", formik.values.appointearlier);
     newformData.append("isCertified", formik.values.isCertified.toString());
  
      try {
        setLoading(true);
      const response = await postCoordinatorRegistrationAction(newformData); 
      console.log('response of submittion is',JSON.stringify(response));

      if (response.status === "success") {
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );
        const parsedData = JSON.parse(decryptedData);
 
          setMessage(parsedData[0]?.Message);
          setOpenToast(true); 
          setLoading(false);
          formik.resetForm();
                
      }
      else{

      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setLoading(false);
       
    }
  }
  };

  return (<>
 
    <Box p={3} flexGrow={1}>
         
           <Grid container spacing={3} justifyContent="center">
          <Grid
            alignItems="center"
            size={{
              xs: 12,
              lg: 8
            }}>
           <form  onSubmit={formik.handleSubmit}>
              <Grid container spacing={3} justifyContent="center">
                
              <Snackbar
                    open={openToast}
                    autoHideDuration={5000}  
                    onClose={handleCloseToast}
                    anchorOrigin={{
                      vertical: 'top', // Position at the top
                      horizontal: 'right', // Position at the right
                    }}
                    sx={{ zIndex: 1300 }} // Ensure it overlays other components
                      >
                    <Alert onClose={handleCloseToast} severity="info"  sx={{
                        width: '100%',
                        fontSize: '0.9rem', // Larger text size
                        padding: '16px 24px', // Adjust padding to make it larger
                        borderRadius: '8px', // Optional, rounded corners
                      }}>
                       {message}

                    </Alert>
                 </Snackbar>
                <Grid
                  alignItems="center"
                  size={{
                    xs: 12,
                    lg: 6
                  }}>
                  <CustomFormLabel htmlFor="bwrite" sx={{ mt: 0 }}>
                  A brief Write on ‘Why I want to become a Student Placement Coordinator?
                  </CustomFormLabel>
                  
                    <CustomTextField
                      fullWidth
                      id="txt-briefwrite"
                      multiline
                      rows={4}
                      name="briefWrite"
                      value={formik.values.briefWrite}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.briefWrite && Boolean(formik.errors.briefWrite)}
                      helperText={formik.touched.briefWrite && formik.errors.briefWrite}
                    />
                     
                </Grid>
                <Grid
                  alignItems="center"
                  size={{
                    xs: 12,
                    lg: 6
                  }}>
                  <CustomFormLabel htmlFor="likedislike" sx={{ mt: 0 }}>
                  Write three likes and dislikes about your own University?
                  </CustomFormLabel>
                  <CustomTextField
                    id="txt-likedislike"
                    multiline
                    rows={4}
                    fullWidth
                    name="likedislike"
                    value={formik.values.likedislike}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.likedislike && Boolean(formik.errors.likedislike)}
                    helperText={formik.touched.likedislike && formik.errors.likedislike}

                  />
                </Grid>
                <Grid
                  alignItems="center"
                  size={{
                    xs: 12,
                    lg: 6
                  }}>
                  <CustomFormLabel  htmlFor="lparticipationactivities" sx={{ mt: 0 }}>
                  Participation in co-curricular activities (Please provide details. Certificates may be verified at the time of selection interview):
                  </CustomFormLabel>
                  <CustomTextField
                    id="txt-participationactivities"
                    multiline
                    rows={4}
                    fullWidth
                    name="participationactivities"
                    value={formik.values.participationactivities}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.participationactivities && Boolean(formik.errors.participationactivities)}
                    helperText={formik.touched.participationactivities && formik.errors.participationactivities}
                  />
                </Grid>
                <Grid
                  alignItems="center"
                  size={{
                    xs: 12,
                    lg: 6
                  }}>
                  <CustomFormLabel htmlFor="lparticipationsports" sx={{ mt: 0 }}>
                  Participation in Sports (Please provide details. Certificates may be verified at the time of selection interview):
                  </CustomFormLabel>
                  <CustomTextField
                    id="txt-participationsports"
                    multiline
                    rows={4}
                    fullWidth
                    name="participationsports"
                    value={formik.values.participationsports}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.participationsports && Boolean(formik.errors.participationsports)}
                    helperText={formik.touched.participationsports && formik.errors.participationsports}
                  />
                </Grid>
                <Grid
                  alignItems="center"
                  size={{
                    xs: 12,
                    lg: 6
                  }}>
                  <CustomFormLabel  htmlFor="lparticipationevents" sx={{ mt: 0 }}>
                  Participation in Cultural Events. (Please provide details. Certificates may be verified at the time of selection interview):
                  </CustomFormLabel>
                  <CustomTextField
                    id="txt-participationevents"
                    multiline
                    rows={4}
                    fullWidth
                    name="participationevents"
                    value={formik.values.participationevents}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.participationevents && Boolean(formik.errors.participationevents)}
                    helperText={formik.touched.participationevents && formik.errors.participationevents}
                  />
                </Grid>
                <Grid
                  alignItems="center"
                  size={{
                    xs: 12,
                    lg: 6
                  }}>
                  <CustomFormLabel htmlFor="lappointearlier" sx={{ mt: 0 }}>
                  Whether appointed as SPC earlier? Give Details................
                  </CustomFormLabel>
                  <CustomTextField
                    id="txt-appointearlier"
                    multiline
                    rows={4}
                    fullWidth
                    name="appointearlier"
                    value={formik.values.appointearlier}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.appointearlier && Boolean(formik.errors.appointearlier)}
                    helperText={formik.touched.appointearlier && formik.errors.appointearlier}
                  />
                </Grid>
                <Grid alignItems="center" size={{ xs: 12,lg: 12 }}>
             <Box borderRadius="12px" position="relative">
           
             <Box p="10px" zIndex={1}>
                <Box display="flex" alignItems="center">
                    <FormControlLabel
                     control={<CustomCheckbox checked={formik.values.isCertified} onChange={() => formik.setFieldValue('isCertified', !formik.values.isCertified)} />}
                    label=""  
                    sx={{ marginRight: '10px' }} 
                    />
                    <Typography variant="body1" color="primary" lineHeight={1.6}>
                    I certify that the above information is correct and if any mistake is found in above information, my application for the post of SPC will stand rejected.
                    </Typography>
                 </Box>
                    <Divider sx={{ opacity: 0.3, my: '10px' }} />
                    <Box display="flex" alignItems="center">
                        <IconButton color="primary"  onClick={handleDownload} >
                          <IconDownload width={22} />
                          </IconButton>
                 
                    <Typography variant="body1" color="primary" lineHeight={1.6}>
                    Student Placement Coordinator Policy
                    </Typography>
                 </Box>
                </Box>
            
                    </Box>
                    </Grid>
                <Grid alignItems="right"  size={{ xs: 12,lg: 4 }}>
                {submiterrors ? 
                <Typography variant="body1" color="primary" lineHeight={1.6} >
                   {submiterrors }
                  </Typography> : ""}
                  <Button variant="contained" size="large" onClick={handleSubmit}
                   disabled= {studentcgpa<=5.0}>
                   {loading ? <CircularProgress size={24} /> : 'Submit'}
                    
                  </Button>
                  
                </Grid>
              </Grid>
            </form>
          </Grid>
          

        </Grid>
     
            </Box>
            
  </>);
};

export default PlacementCoordinatorRegForm;
