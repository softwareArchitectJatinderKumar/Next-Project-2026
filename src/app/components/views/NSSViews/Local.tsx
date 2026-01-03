 

import React from 'react'
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel'
import { Box, Button, Grid, MenuItem } from '@mui/material'
import CustomSelect from '../../forms/theme-elements/CustomSelect'
import CustomTextField from '../../forms/theme-elements/CustomTextField'
import { Field, Form, Formik } from 'formik'
import * as Yup from "yup";

interface FormValues {
  bloodGroup : string;
  program : string;
   
}
// Define props interface
interface NSSFormProps {
  onSubmit: (values: FormValues) => void;
  
   
}
const Local : React.FC<NSSFormProps> = ({ onSubmit }) => {
  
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
  const programs = [
    { value: "Samarpan..a lifeline", label: "Samarpan..a lifeline" },
    { value: "Indian Red Cross Society", label: "Indian Red Cross Society" }
   
  ];
  // Form validation schema using Yup
    const validationSchema = Yup.object({
      bloodGroup: Yup.string().required("Blood Group is required"),
       
    });

    
  return (
    <Box width='95%' m={5} > 
    
    <Formik
      initialValues={{
        bloodGroup: "",
        program:""
      }}
      validationSchema={validationSchema}
      onSubmit={(values, { resetForm }) => {
        onSubmit(values);
        resetForm(); // Clear form after submit
      }}
    >
      {({ values, handleChange, handleBlur, errors, touched, isSubmitting,setFieldTouched }) => (
        <Form >  
            <Grid container spacing={3}>
         <Grid size={{  sm: 6, xs: 12}}>       

         <CustomFormLabel htmlFor="bloodgroup">Blood Group</CustomFormLabel>
                <Field
                  as={CustomSelect}
                  name="bloodGroup"
                  fullWidth
                  value={values.bloodGroup}
                  placeholder="Select"
                //   onChange={handleChange}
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


             
        </Grid>
      <Grid  size={{  sm: 6, xs: 12}} >  
      <CustomFormLabel htmlFor="fs-program">Select Program</CustomFormLabel>
      <Field
                  as={CustomSelect}
                  name="program"
                  fullWidth
                  value={values.program}
                  placeholder="Select"
                //   onChange={handleChange}
                 onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
                                handleChange(e);
                                setFieldTouched("program", true);
                              }}
                  
                  onBlur={handleBlur}
                  error={touched.program && Boolean(errors.program)}
                >
                  {programs.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Field>
   
    </Grid>
    <Grid size={{ xs: 12}}  display="flex" justifyContent="flex-end" width="100%" mt={5}>
                <Button type="submit" variant="contained" color="primary"
                 disabled={isSubmitting}
                 >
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

export default Local