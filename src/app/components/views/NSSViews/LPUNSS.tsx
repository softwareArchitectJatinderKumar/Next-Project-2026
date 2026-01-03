import React, { useEffect, useState } from 'react'
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel'
import { Box, Button, FormControl, Grid, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import CustomSelect from '../../forms/theme-elements/CustomSelect'
import CustomTextField from '../../forms/theme-elements/CustomTextField'
import * as Yup from "yup";
import { Formik, Form, Field, ErrorMessage } from "formik";

// Define form values interface
interface FormValues {
  bloodGroup: string;
  reason: string;
  experience: string;
  talent: string;
  achievement: string;
}

// Define props interface
interface NSSFormProps {
  onSubmit: (values: FormValues) => void;
  reason : string;
  experience : string;
  Enrolltypes:string[]
}

const LPUNSSNCC: React.FC<NSSFormProps> = ({ onSubmit ,reason,experience,Enrolltypes}) => {
  
  const [submitactiveNSS,setSubmitactiveNSS] =useState(true);
  const [submitactiveNCC,setSubmitactiveNCC] =useState(true);
    
  useEffect(() => {

      let disabletype  = Enrolltypes.some(type => type.includes("NCC"));
      if(disabletype == true)
      {
        setSubmitactiveNSS(false);
      }
      else{
        disabletype  = Enrolltypes.some(type => type.includes("NSS"));
        if(disabletype == true)
          {
            setSubmitactiveNCC(false);
          }
      }
      
 
     
   }, []);
  const bloodGroups = [
    { value: "A-", label: "A-" },
    { value: "A+", label: "A+" },
    { value: "B-", label: "B-" },
    { value: "B+", label: "B+" },
    { value: "AB+", label: "AB+" },
    { value: "AB-", label: "AB-" },
    { value: "O-", label: "O-" },
    { value: "O+", label: "O+" },
    { value: "Not Known", label: "Not Known" },
  ];
   
   

  // Form validation schema using Yup
  const validationSchema = Yup.object({
    bloodGroup: Yup.string().required("Blood Group is required"),
    reason: Yup.string().required("Reason is required"),
    experience: Yup.string().required("Experience is required"),
    talent: Yup.string().required("Talent is required"),
    achievement: Yup.string().required("Achievement is required"),
  });
 
  

  return (
     <Box width='95%' m={5} > 
    
    <Formik
      initialValues={{
        bloodGroup: "",
        reason: "",
        experience: "",
        talent: "",
        achievement: "",
      }}
      validationSchema={validationSchema}
      onSubmit={(values, { resetForm }) => {
      //  console.log("Form Submitted:", values);
        onSubmit(values);
        resetForm(); // Clear form after submit
      }}
    >
      {({ values, handleChange, handleBlur, errors, touched, isSubmitting,setFieldTouched }) => (
        <Form >  
          <Grid container spacing={3}>
            {/* Blood Group */}
            <Grid size={{ xs: 12, sm: 6, lg: 6 }}>             
              <CustomFormLabel htmlFor="bloddgroup">Blood Group</CustomFormLabel>
                <Field
                  as={CustomSelect}
                  name="bloodGroup"
                  fullWidth
                  value={values.bloodGroup}
                
                 onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
                                handleChange(e);
                                setFieldTouched("bloodGroup", true);
                              }}
                  
                  onBlur={handleBlur}
                  error={touched.bloodGroup && Boolean(errors.bloodGroup)}
                >
                  {bloodGroups.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Field>
                
              
            

         
            <CustomFormLabel htmlFor="fs-reason" sx={{ mt: { sm: 0 } }}>
            
             {reason}
           </CustomFormLabel>
              <Field
                as={CustomTextField}
                name="reason"           
                fullWidth
                variant="outlined"
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.reason && Boolean(errors.reason)}
                helperText={touched.reason && errors.reason}
              />
           
            <CustomFormLabel htmlFor="fs-exp" sx={{ mt: { sm: 0 } }}>
            
            {experience}
           </CustomFormLabel>

              <Field
                as={CustomTextField}
                name="experience"            
                fullWidth
                variant="outlined"
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.experience && Boolean(errors.experience)}
                helperText={touched.experience && errors.experience}
              />
             

            {/* Talent */}
            </Grid>
            <Grid size={{ xs: 12, sm: 6}}>
            <CustomFormLabel htmlFor="fs-talent">Any Talent?</CustomFormLabel>

              <Field
                as={CustomTextField}
                name="talent"           
                fullWidth
                variant="outlined"
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.talent && Boolean(errors.talent)}
                helperText={touched.talent && errors.talent}
              />
           
            
            {/* Achievement */}
           
            <CustomFormLabel htmlFor="fs-achievement">Any Achievement, If any (NSS,NCC,Scout & Guide Rajya Puraskar, Rashterpati Puraskar etc.)</CustomFormLabel>

              <Field
                as={CustomTextField}
                name="achievement"            
                fullWidth
                variant="outlined"
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.achievement && Boolean(errors.achievement)}
                helperText={touched.achievement && errors.achievement}
              />
            </Grid>

            {/* Submit Button */}
          
            <Grid size={{ xs: 12 }} display="flex" justifyContent="flex-end" width="100%" mt={5}>
                <Button type="submit" variant="contained" color="primary" disabled={isSubmitting  }>
                    Submit
                </Button>
           </Grid>            
          </Grid> 
        </Form>
      )}
    </Formik>
    </Box>
  );
};

export default LPUNSSNCC;
