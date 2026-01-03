import { FastField } from "formik";
import { Box, Button, InputAdornment, styled, TextField, Typography } from "@mui/material";
import React from "react";

const CustomFormLabel = styled(({ children, htmlFor, ...props }: any) => (
  <Typography
    variant="subtitle1"
    fontWeight={600}
    {...props}
    component="label"
    htmlFor={htmlFor}
  >
    {children}
  </Typography>
))(() => ({
  marginLeft: "5px",
  marginBottom: "5px",
  marginTop: "5px",
  display: "block",
}));

const FormikTextField = React.memo(({ label, name, sideElement, ...props }: any) => {
  console.log(`rendered: ${label}`);

  return (
    <FastField name={name}>
      {({ field, meta }: any) => (
        <Box>
          <CustomFormLabel htmlFor={name}>{label}</CustomFormLabel>
          <TextField
            fullWidth
            {...field} // value, onChange, onBlur
            {...props}
            InputProps={{
              ...sideElement,
            }}
            sx={props.type === "number" ? {
              "& input[type=number]": {
                MozAppearance: "textfield", // Firefox
              },
              "& input[type=number]::-webkit-outer-spin-button": {
                WebkitAppearance: "none",
                margin: 0,
              },
              "& input[type=number]::-webkit-inner-spin-button": {
                WebkitAppearance: "none",
                margin: 0,
              },
            } : {}}
            id={name}
            error={meta.touched && Boolean(meta.error)}
            helperText={meta.touched && meta.error}
            InputLabelProps={{
              shrink: true,
            }}
          />
        </Box>
      )}
    </FastField>
  );
});

export default FormikTextField;
