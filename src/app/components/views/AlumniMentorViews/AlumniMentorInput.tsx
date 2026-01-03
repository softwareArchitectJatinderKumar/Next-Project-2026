import React, { useEffect, useRef, useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import {
  Grid,
  Typography,
  InputAdornment,
  Button,
  Paper,
  useTheme,
  Snackbar,
  Alert,
  Dialog,
  DialogContentText,
  DialogTitle,
  DialogContent,
  Box,
} from "@mui/material";
import { IconMail, IconPhone } from "@tabler/icons-react";
import CustomOutlinedInput from "../../forms/theme-elements/CustomOutlinedInput";
import CustomFormLabel from "../../forms/theme-elements/CustomFormLabel";
import { Mentor } from "./AlumniMentor";
import { useSession } from "next-auth/react";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import UserAgentInfo from "./userAgent";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { CallApiUniversal_4 } from "@/app/actions/alumniMentorAction/AlumniMentorDataAction";
import { AppLoader } from "./Loader";

const validationSchema = Yup.object({
  Email: Yup.string().email("Invalid email").required("Required"),
  Phone: Yup.string()
    .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit number")
    .max(10, "Phone number cannot exceed 10 digits")
    .required("Required"),
});

interface AlumniMentorInputProps {
  selectedMentor: Mentor | null;
}

const AlumniMentorInput: React.FC<AlumniMentorInputProps> = ({
  selectedMentor,

}) => {
  const [mentorError, setMentorError] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const theme = useTheme();
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [deviceType, setDeviceType] = React.useState<string>("");
  const [submittedData, setSubmittedData] = useState<any>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedMentorDialog, setSelectMentorDialog] = useState(false)

  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: {
      registerationNumber: number;
      name: string;
      programName: string;
      batchYear: number;
    }[];
  };



  const formik = useFormik({
    initialValues: { Email: "", Phone: "" },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {

      try {
        setLoading(true);
        if (!selectedMentor) {
          setMentorError("Please select a mentor before submitting.");
          setSelectMentorDialog(true)
          return;
        }
        setMentorError('')
        const { registerationNumber } = profilee?.profileData?.[0] || {};
        const token = session?.user?.token;
        if (!token) {
          setError("Session token missing");
          setOpenSnackbar(true);
          return;
        }
        const formData = {
          routeKey: "alumni.SaveAlumniMentor",
          method: "Post",
          body: {
            SelectedMentorId: selectedMentor?.id,
            RegNo: String(registerationNumber),
            Device: deviceType,
            ...values,
          },
          IsFormData: false,
          IsQueryString: false,
        };
  
        const key = token.split("NEXT2121ANG")[1];
        const encrypted = encryptData(JSON.stringify(formData), key);

        const response = await CallApiUniversal_4(encrypted.Data);

        if (response?.status === "success") {
          const decryptedData = decryptDataforResponse(response.ApiData, key);
          const parsedData = JSON.parse(decryptedData);

          setSuccessMessage(parsedData[0].message);
          setError(null);
          setOpenSnackbar(true);

          const data = {
            Email: values.Email,
            Phone: values.Phone,
            Mentor: selectedMentor,
          };
          setSubmittedData(data);
          setOpenDialog(true);
          resetForm();
        } else {
          throw new Error(response?.message || "Failed to save mentor");
        }
      } catch (err) {
        setSuccessMessage("");
        setError(err instanceof Error ? err.message : "Unknown error");
        setOpenSnackbar(true);
      } finally {
        setLoading(false);
      }
    },
  });



  const formatSkills = (skills?: string[] | string | null) => {
    if (!skills) return "N/A";
    const arr = Array.isArray(skills)
      ? skills
      : skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    return arr.length ? arr.join(", ") : "N/A";
  };
  if (loading) {
    return <AppLoader />
  }

  return (
    <>
      <form onSubmit={formik.handleSubmit}>
        {/* update-05/12/25 */}
        <Dialog
          open={selectedMentorDialog}
          onClose={() => setSelectMentorDialog(false)}
          PaperProps={{
            sx: {
              p: 3,
              minWidth: 380,
              animation: "pop 0.3s ease-out",
            },
          }}
        >
          <DialogTitle
            sx={{
              py: 3,
              fontFamily: "Inter, sans-serif",
              fontSize: "20px",
              fontWeight: 600,
              color: "#ff4f4fff",
              textAlign: "center",
            }}
          >
            ⚠ {mentorError}
          </DialogTitle>
          <Box sx={{ textAlign: "center", pb: 1 }}>
            <Button
              variant="text"
              sx={{
                textTransform: "none",
                fontSize: "16px",
                color: "#1976d2",
                fontWeight: 500,
                "&:hover": { textDecoration: "underline" },
              }}
              onClick={() => {
                setSelectMentorDialog(false);
                setTimeout(() => {
                  window.scrollTo({
                    top: window.scrollY + 500,
                    behavior: "smooth",
                  });
                }, 150);
              }}
            >
              👉 Click here to select a mentor
            </Button>
          </Box>

          <style>{`
    @keyframes pop {
      0% { transform: scale(0.8); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
  `}</style>
        </Dialog>


        <Grid container spacing={2} sx={{ my: 2 }}>
          {/* Email */}
          <Grid container spacing={2} alignItems="flex-end" sx={{ width: "100%" }}>
            <Grid size={{ xs: 12, sm: 3 }}>
              <CustomFormLabel htmlFor="Email">Email:</CustomFormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 9 }}>
              <CustomOutlinedInput
                id="Email"
                name="Email"
                placeholder="john.doe@example.com"
                fullWidth
                startAdornment={
                  <InputAdornment position="start">
                    <IconMail size={20} />
                  </InputAdornment>
                }
                value={formik.values.Email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.Email && Boolean(formik.errors.Email)}
              />
            </Grid>
          </Grid>

          {/* Phone */}
          <Grid container spacing={2} alignItems="flex-end" sx={{ width: "100%" }}>
            <Grid size={{ xs: 12, sm: 3 }}>
              <CustomFormLabel htmlFor="Phone">Contact No:</CustomFormLabel>
            </Grid>
            <Grid size={{ xs: 12, sm: 9 }}>
              <CustomOutlinedInput
                id="Phone"
                name="Phone"
                placeholder="9876543210"
                fullWidth
                startAdornment={
                  <InputAdornment position="start">
                    <IconPhone size={20} />
                  </InputAdornment>
                }
                value={formik.values.Phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.Phone && Boolean(formik.errors.Phone)}
                inputProps={{
                  maxLength: 10,
                  inputMode: "numeric",
                  pattern: "[0-9]*",
                }}
              />
            </Grid>
          </Grid>

          {/* Mentor Info */}
          <Grid size={{ xs: 12 }}>
            {selectedMentor ? (
              <Paper
                sx={{
                  p: 2,
                  borderLeft: `4px solid ${theme.palette.primary.main}`,
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? theme.palette.grey[900]
                      : theme.palette.primary.light + "33",
                  borderRadius: 1,
                }}
              >
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Selected Mentor
                </Typography>
                <Typography variant="body2">
                  <strong>Name:</strong> {selectedMentor.name}
                </Typography>
                <Typography variant="body2">
                  <strong>Company:</strong> {selectedMentor.company || "N/A"}
                </Typography>
                <Typography variant="body2">
                  <strong>Designation:</strong> {selectedMentor.designation || "N/A"}
                </Typography>
                <Typography variant="body2">
                  <strong>Skills:</strong> {formatSkills(selectedMentor.skills)}
                </Typography>
              </Paper>
            ) : (
              <Paper
                sx={{
                  p: 2,
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? theme.palette.background.paper
                      : theme.palette.error.light,
                  borderLeft: `4px solid ${theme.palette.error.main}`,
                  borderRadius: 1,
                }}
              >
                <Typography variant="body2" fontWeight={600}>
                  {mentorError || "No mentor selected."}
                </Typography>
              </Paper>
            )}
          </Grid>


          <Grid size={{ xs: 12 }} sx={{ display: "flex", justifyContent: "center" }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ mt: 2 }}
            >
              {loading ? <AppLoader /> : "Submit"}
            </Button>
          </Grid>
        </Grid>

        {/* Snackbar */}
        <Snackbar
          open={openSnackbar}
          autoHideDuration={4000}
          onClose={() => {
            setOpenSnackbar(false);
            setSuccessMessage("");
            setError(null);
          }}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            onClose={() => setOpenSnackbar(false)}
            severity={successMessage ? "success" : "error"}
            variant="filled"
          >
            {successMessage || error}
          </Alert>
        </Snackbar>

        {/* ✅ Dialog showing submitted mentor data */}
        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ textAlign: "center", fontWeight: 700 }}>
            Submitted Mentor Details
          </DialogTitle>
          <DialogContent>
            <DialogContentText component="div">
              {submittedData && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mt: 1 }}>
                  <Typography><strong>Email:</strong> {submittedData.Email}</Typography>
                  <Typography><strong>Phone:</strong> {submittedData.Phone}</Typography>
                  {submittedData.Mentor && (
                    <>
                      <Typography><strong>Mentor Name:</strong> {submittedData.Mentor.name}</Typography>
                      <Typography><strong>Company:</strong> {submittedData.Mentor.company || "N/A"}</Typography>
                      <Typography><strong>Designation:</strong> {submittedData.Mentor.designation || "N/A"}</Typography>
                    </>
                  )}
                </Box>
              )}
            </DialogContentText>
          </DialogContent>
        </Dialog>

      </form>

      <UserAgentInfo setDeviceType={setDeviceType} />
    </>
  );
};

export default AlumniMentorInput;
