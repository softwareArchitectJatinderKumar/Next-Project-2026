"use client";
import { useEffect, useState } from "react";
import {
  Box, Grid,
  Typography,
  TextField,
  Button,
  Theme,
  Snackbar,
  Alert,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { styled } from "@mui/material/styles";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { StudentCaseStatementInsertAction } from "@/app/actions/StudentCaseStatementAction/StudentCaseStatementInsertAction";
import { GetStudentInfoActionAction } from "@/app/actions/StudentCaseStatementAction/GetStudentInfoAction";

type FormValues = {
  statement: string;
  signature: File | null;
};

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export default function StudentCaseStatement() {
  const { data: session } = useSession();
  const [caseinfo, setCaseInfo] = useState<any>({});

  // ✅ Snackbar state
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "warning" | "info";
  }>({ open: false, message: "", severity: "info" });

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const formik = useFormik<FormValues>({
    initialValues: {
      statement: "",
      signature: null,
    },
    validationSchema: Yup.object({
  statement: Yup.string().required("Please enter statement"),
  signature: Yup.mixed<File>()
    .test("fileRequired", "Please upload signature", (value) => {
      return value instanceof File; // ensures it's a file
    })
    .nullable(),
}),
    onSubmit: async (values) => {
      try {
        GetStudentInfo();
        if (caseinfo?.caseId) {
          setSnackbar({
            open: true,
            message: "You have already submitted this case statement.",
            severity: "warning",
          });
          return; 
        }

        const payload = {
          Statement: values.statement,
        };

        const token = session?.user?.token;
        if (!token) throw new Error("Token missing");

        const splitValue = token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(payload);
        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const formData = new FormData();
        formData.append("Data", Data);
        if (values.signature) {
          formData.append("signature", values.signature, values.signature.name);
        }

        const response = await StudentCaseStatementInsertAction(formData);

        if (response?.status === "success" && response.ApiData) {
          const splitValue2 = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(
            response.ApiData,
            splitValue2[1]
          );
          const parsedData = JSON.parse(decryptedData);
          const msgObj = parsedData?.[0];
          const msg = msgObj?.caseId;
          setSnackbar({
            open: true,
            message: msg || "Request submitted successfully",
            severity: "success",
          });
        }
      } catch (err) {
      
        setSnackbar({
          open: true,
          message: "Error submitting form",
          severity: "error",
        });
      }
    },
    onReset: () => {
      formik.resetForm();
    },
  });

  const GetStudentInfo = async () => {
    try {
      const response = await GetStudentInfoActionAction();
      if (response?.status === "success" && response.ApiData) {
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(
          response.ApiData,
          splitValue[1]
        );

        const parsedData = JSON.parse(decryptedData);
        setCaseInfo(parsedData[0]);
      }
    } catch (error) {
      console.error("Error fetching Student Info:", error);
    }
  };

  useEffect(() => {
    GetStudentInfo();
  }, []);

  return (
    <Box sx={{
            backgroundColor: (theme) => theme.palette.background.paper,
            borderRadius: (theme: Theme) => Number(theme.shape.borderRadius) / 18,
            p: "30px 25px 20px",
            marginBottom: "30px",
            position: "relative",
            overflow: "hidden",
          }}>
    
      <form onSubmit={formik.handleSubmit} onReset={formik.handleReset}>
        <Grid container spacing={3}>
          {/* Statement */}
          <Grid size={{ xs: 12 }}>
            <TextField
              id="statement"
              name="statement"
              label="Statement"
              fullWidth
              multiline
              rows={6}
              value={formik.values.statement}
              onChange={formik.handleChange}
              error={formik.touched.statement && Boolean(formik.errors.statement)}
              helperText={formik.touched.statement && formik.errors.statement}
            />
          </Grid>

          {/* File Upload */}
          <Grid size={{ xs: 12 }}>
            <Button
              component="label"
              role={undefined}
              variant="contained"
              startIcon={<CloudUploadIcon />}
              fullWidth
              color={
                formik.touched.signature && formik.errors.signature
                  ? "error"
                  : "primary"
              }
            >
              {formik.values.signature
                ? formik.values.signature.name
                : "Upload Signature"}
              <VisuallyHiddenInput
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0] || null;
                  formik.setFieldValue("signature", file);
                }}
              />
            </Button>
            {formik.touched.signature && formik.errors.signature && (
              <Typography variant="caption" color="error">
                {formik.errors.signature}
              </Typography>
            )}
          </Grid>

          {/* Buttons */}
          <Grid size={{ xs: 12 }} display="flex" justifyContent="center" gap={2}>
            <Button type="submit" variant="contained" color="primary">
              Submit
            </Button>
            <Button type="reset" variant="outlined" color="secondary">
              Reset
            </Button>
          </Grid>
        </Grid>
      </form>

      {/* ✅ Snackbar Component */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
