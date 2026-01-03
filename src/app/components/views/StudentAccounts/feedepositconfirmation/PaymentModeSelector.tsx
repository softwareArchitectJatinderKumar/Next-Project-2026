import { FormControl, RadioGroup, FormControlLabel, Radio, Box, Typography, Chip } from "@mui/material";
import { styled } from "@mui/material/styles";
import { CustomFormLabel } from "./NewEntry";
import { CheckBox, CheckCircle, RadioButtonUnchecked } from "@mui/icons-material";


export default function PaymentModeSelector({ formik, options }: any) {
  return (
    <FormControl fullWidth>
      <CustomFormLabel htmlFor="PaymentMode">Payment Mode</CustomFormLabel>

      <RadioGroup
        row
        sx={{ display: "flex", p: 1, pl: 2, gap: 1, backgroundColor: "background.default", borderRadius: 1, width: "fit-content", flexWrap: "wrap" }}
        name="PaymentMode"
        value={formik.values.PaymentMode || ""}
        onChange={(e) => formik.setFieldValue("PaymentMode", e.target.value)}
        onBlur={() => formik.setFieldTouched("PaymentMode", true)}
      >
        {options.map((opt: string) => (
          <FormControlLabel
            key={opt}
            value={opt}

            control={<Radio checkedIcon={<CheckCircle />} sx={{ display: "none" }} />} // hide actual radio
            label={
              <Chip
                icon={formik.values.PaymentMode === opt ? <CheckCircle color="inherit" /> : undefined}
                label={opt}
                sx={{ borderRadius: .5, bgcolor: formik.values.PaymentMode === opt ? "primary.main" : "background.paper", color: formik.values.PaymentMode === opt ? "primary.contrastText" : "text.primary" }}
                className={formik.values.PaymentMode === opt ? "selected" : ""}
              />
              // <OptionButton
              //   className={
              //     formik.values.PaymentMode === opt ? "selected" : ""
              //   }
              // >
              //   {opt}
              // </OptionButton>
            }
          />
        ))}
      </RadioGroup>
      {formik.touched.PaymentMode && formik.errors.PaymentMode && (
        <Typography variant="body2" sx={{ pl: 2, color: "error.main" }}>
          {formik.errors.PaymentMode}
        </Typography>
      )}
    </FormControl>
  );
}
