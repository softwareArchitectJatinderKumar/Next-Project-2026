'use client';
import React, { useEffect, useRef, useState } from "react";
import {
    Box, Button, FormControlLabel, Grid, InputAdornment, MenuItem, Radio, RadioGroup,
    Select, TextField, Typography, Card, CardContent,
    AlertColor,
    Snackbar,
    Alert
} from '@mui/material';
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useSession } from 'next-auth/react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { useSelector } from "react-redux";
import { AppState, ProfileState } from "@/store/store";
import theme from "@/utils/theme";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { getHostelStudentInfo } from "@/app/actions/Hostel/HostelDashboard/HostelDashboard";
import { InsertHostelSpecialLeave } from "@/app/actions/Hostel/HostelSpecialLeave/HostelSpecialLeave";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";

const BCrumb = [
    { to: "/dashboard", title: "Home" },
    { title: "Hostel Special Leave" }
];

interface FormValues {
    VId: number;
    LeaveRequired: string;
    Reason: string;
    LeaveType: string;
    LeaveTerm: string;
    AppovalFile: File | null;
}

const HostelSpecialLeave = () => {
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: string }[] };
    const [studentInfo, setStudentInfo] = useState<any[]>([]);
    const { data: session } = useSession();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const isDataFetched = useRef(false);
    const customizer = useSelector((state: AppState) => state.customizer);
    const borderColor = theme.palette.divider;
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>('success');

    debugger
    var xvid = profilee.profileData[0]?.registerationNumber;

    const formik = useFormik<FormValues>({
        initialValues: {
            VId: 0,
            LeaveRequired: "",
            Reason: "",
            LeaveType: "",
            LeaveTerm: "0",
            AppovalFile: null,
        },
        validationSchema: Yup.object({
            LeaveRequired: Yup.string().required("Please enter leave required"),
            Reason: Yup.string().required("Please enter leave reason"),
            LeaveTerm: Yup.string()
                .notOneOf(["0"], "Please select leave term")
                .required("Please select leave term"),
            LeaveType: Yup.string().required("Please select leave term"),
            AppovalFile: Yup.mixed()
                .required("Appoval file is required")
                .test("fileSize", "File is too large", (value) => {
                    const file = value as File;
                    return !file || file.size <= 5242880;
                })
                .test("AppovalFile", "Unsupported file type", (value) => {
                    const file = value as File;
                    return (
                        !file ||
                        [
                            "application/pdf",
                            "application/msword",
                            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                        ].includes(file.type)
                    );
                }),
        }),
        onSubmit: async (values) => {
            debugger;
            const formData = new FormData();
            formData.append("VId", xvid);
            formData.append("LeaveRequired", values.LeaveRequired);

            if (values.AppovalFile) {
                formData.append("AppovalFile", values.AppovalFile);
            }

            formData.append("LeaveTerm", values.LeaveTerm);
            formData.append("LeaveType", values.LeaveType);
            formData.append("Reason", values.Reason);

            try {
                const response = await InsertHostelSpecialLeave(formData);
                if (response?.status === "success" && response.ApiData) {
                    debugger
                    //const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                    //const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                    //   console.log("Decrypted Response:", JSON.parse(decryptedData));


                    formik.resetForm();
                    if (response.status === "success") {
                        setSnackbarMessage("Form submitted successfully!");
                        setSnackbarSeverity("success");
                        setSnackbarOpen(true);

                    }

                    else {
                        setSnackbarMessage(response?.message || "Submission failed");
                        setSnackbarSeverity("error");
                        setSnackbarOpen(true);
                    }

                } else {
                    console.error("Error:", response?.message || "Failed to submit data.");
                }
            } catch (err) {
                console.error("Submission error:", err);
            }
        },
    });

    useEffect(() => {

    }, []);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.currentTarget.files?.[0] || null;
        formik.setFieldValue("AppovalFile", file);
    };

    return (
        <>
            <Breadcrumb title="Hostel Special Leave" items={BCrumb} />


            {loading ? (
                <Typography variant="h6">Loading...</Typography>
            ) : error ? (
                <Typography color="error">{error}</Typography>
            ) : (
                <form onSubmit={formik.handleSubmit}>
                    <Snackbar
                        open={snackbarOpen}
                        autoHideDuration={50000}
                        onClose={() => setSnackbarOpen(false)}
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    >
                        <Alert onClose={() => setSnackbarOpen(false)} severity={snackbarSeverity}>
                            {snackbarMessage}
                        </Alert>
                    </Snackbar>

                    <Card
                        sx={{
                            mt: 2,
                            padding: 0,
                            border: !customizer.isCardShadow ? `1px solid ${borderColor}` : "none",
                        }}
                        elevation={customizer.isCardShadow ? 9 : 0}
                        variant={!customizer.isCardShadow ? "outlined" : undefined}
                    >
                        <CardContent sx={{ p: 2 }}>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Leave Term:</Typography>
                                    <Select
                                        name="LeaveTerm"
                                        value={formik.values.LeaveTerm}
                                        onChange={formik.handleChange}
                                        fullWidth
                                        size="small"
                                    >
                                        <MenuItem value="0">Select a term</MenuItem>
                                        <MenuItem value="Term-I">Term-I</MenuItem>
                                        <MenuItem value="Term-II">Term-II</MenuItem>
                                    </Select>

                                    {formik.touched.LeaveTerm && formik.errors.LeaveTerm && (
                                        <Typography color="error">{formik.errors.LeaveTerm}</Typography>
                                    )}


                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Type of Leave:</Typography>
                                    <RadioGroup
                                        row
                                        name="LeaveType"
                                        value={formik.values.LeaveType}
                                        onChange={formik.handleChange}
                                    >
                                        <FormControlLabel value="1" control={<Radio />} label="Night Leave" />
                                        <FormControlLabel value="3" control={<Radio />} label="Day Leave" />
                                    </RadioGroup>
                                    {formik.touched.LeaveType && formik.errors.LeaveType && (
                                        <Typography color="error">{formik.errors.LeaveType}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">No. of Leave Required:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        type="number"
                                        name="LeaveRequired"
                                        value={formik.values.LeaveRequired}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.LeaveRequired && formik.errors.LeaveRequired && (
                                        <Typography color="error">{formik.errors.LeaveRequired}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Upload Document:</Typography>
                                    <TextField
                                        type="file"
                                        name="AppovalFile"
                                        fullWidth
                                        variant="outlined"
                                        onChange={handleFileChange}
                                        inputRef={fileInputRef}
                                        inputProps={{ accept: ".pdf,.doc,.docx,.rar,.zip" }}
                                        InputLabelProps={{ shrink: true }}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <CloudUploadIcon color="action" />
                                                </InputAdornment>
                                            ),
                                        }}
                                    />

                                    {formik.touched.AppovalFile && formik.errors.AppovalFile && (
                                        <Typography color="error">{formik.errors.AppovalFile}</Typography>
                                    )}

                                </Grid>
                                <Grid size={{ xs: 12, md: 12 }}>
                                    <Typography variant="subtitle2">Reason:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        name="Reason"
                                        multiline
                                        rows={2}
                                        value={formik.values.Reason}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.Reason && formik.errors.Reason && (
                                        <Typography color="error">{formik.errors.Reason}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12 }}>
                                    <Box sx={{ textAlign: "center" }}>
                                        <Button type="submit" variant="contained" color="success">
                                            Submit
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="contained"
                                            color="warning"
                                            onClick={() => {
                                                formik.resetForm();
                                                if (fileInputRef.current) {
                                                    fileInputRef.current.value = "";
                                                }
                                            }}
                                            sx={{ ml: 2 }}
                                        >
                                            Reset
                                        </Button>

                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </form>
            )}
        </>
    );
};

export default HostelSpecialLeave;
