'use client';
import React, { useEffect, useRef, useState } from "react";
import {
    Box, Button, FormControlLabel, Grid, InputAdornment, MenuItem, Radio, RadioGroup,
    Select, TextField, Typography, Card, CardContent,
    AlertColor,
    Snackbar,
    Alert,
    SelectChangeEvent
} from '@mui/material';
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useSession } from 'next-auth/react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { useSelector } from "react-redux";
import { AppState, ProfileState } from "@/store/store";
import theme from "@/utils/theme";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { GetPaymentModeAction, GetRFIDFeeAction, InsertStudentRFIDRequestAction } from "@/app/actions/HostelRfidLogs/StudentRfidAction";

const BCrumb = [
    { to: "/dashboard", title: "Home" },
    { title: "Student Rfid" }
];

interface FormValues {
    VId: number;
    PaymentMode: string;
    VehicleType: string;
    VehicleNo: string;
    Make: string;
    Model: string;
    Parking: string;
    Fee: string;
    Mobile: string;
    Email: string;
    ReceiptDate: string;
    ReceiptNo: string;
    PlaceOfParking: string;
    RequestType: string;
    DL: File | null;
    Insurance: File | null;
    RC: File | null;
}

const StudentRfid = () => {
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
    const [reasonOptions, setReasonOptions] = useState([]);
    const [showReceiptDate, setShowReceiptDate] = React.useState(false);
    const [showFee, setShowFee] = React.useState(false);


    var xvid = profilee.profileData[0]?.registerationNumber;



    const formik = useFormik<FormValues>({

        initialValues: {
            VId: 0,
            PaymentMode: "0",
            VehicleType: "",
            VehicleNo: "",
            Make: "",
            Model: "",
            Parking: "0",
            Fee: "",
            Mobile: "",
            Email: "",
            ReceiptDate: "",
            ReceiptNo: "",
            PlaceOfParking: "",
            RequestType: "",
            DL: null,
            Insurance: null,
            RC: null,
        },
        validationSchema: Yup.object({
            PaymentMode: Yup.string().notOneOf(["0"], "Please select payment mode").
                required("Please select payment mode"),
            VehicleType: Yup.string().required("Please select vehicle type"),
            VehicleNo: Yup.string().required("Please enter vehicle no"),
            Make: Yup.string().required("Please enter make"),
            Model: Yup.string().required("Please enter model"),
            Parking: Yup.string().notOneOf(["0"], "Please select parking").
                required("Please select parking"),
            //Fee: Yup.string().required("Please enter leave required"),
            Mobile: Yup.string().required("Please enter your mobile number"),
            Email: Yup.string().required("Please enter your email address"),
            ReceiptDate: Yup.string().required("Please select receipt date"),
            ReceiptNo: Yup.string().required("Please select receipt no"),
            DL: Yup.mixed()
                .required("Driving license file is required")
                .test("fileSize", "File is too large (max 5 MB)", value => {
                    const file = value as File | null;
                    return !file || file.size <= 5 * 1024 * 1024;
                })
                .test("DL", "Unsupported file type", value => {
                    const file = value as File | null;
                    const allowed = [
                        "image/jpeg",
                        "image/png",
                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    ];
                    return !file || allowed.includes(file.type);
                }),
            Insurance: Yup.mixed()
                .required("Insurance file is required")
                .test("fileSize", "File is too large", (value) => {
                    const file = value as File;
                    return !file || file.size <= 5242880;
                })
                .test("Insurance", "Unsupported file type", value => {
                    const file = value as File | null;
                    const allowed = [
                        "image/jpeg",
                        "image/png",
                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    ];
                    return !file || allowed.includes(file.type);
                }),
            RC: Yup.mixed()
                .required("RC file is required")
                .test("fileSize", "File is too large", (value) => {
                    const file = value as File;
                    return !file || file.size <= 5242880;
                })
                .test("RC", "Unsupported file type", value => {
                    const file = value as File | null;
                    const allowed = [
                        "image/jpeg",
                        "image/png",
                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    ];
                    return !file || allowed.includes(file.type);
                }),
        }),
        onSubmit: async (values) => {
            debugger;
            const formData = new FormData();
            formData.append("VId", xvid);
            formData.append("PaymentMode", values.PaymentMode);
            formData.append("VehicleType", values.VehicleType);
            formData.append("VehicleNo", values.VehicleNo);
            formData.append("Make", values.Make);
            formData.append("Model", values.Model);
            formData.append("Parking", values.Parking);
            formData.append("Fee", values.Fee);
            formData.append("Mobile", values.Mobile);
            formData.append("Email", values.Email);
            formData.append("ReceiptDate", values.ReceiptDate);
            formData.append("ReceiptNo", values.ReceiptNo);
            formData.append("PlaceOfParking", values.PlaceOfParking);
            formData.append("RequestType", values.RequestType);

            if (values.DL) {
                formData.append("DL", values.DL);
            }
            if (values.Insurance) {
                formData.append("Insurance", values.Insurance);
            }
            if (values.RC) {
                formData.append("RC", values.RC);
            }

            try {
                const response = await InsertStudentRFIDRequestAction(formData);
                if (response?.status === "success" && response.ApiData) {

                    debugger
                    var result = response.ApiData[0].status;

                    if (result === "ok") {
                        setSnackbarMessage("Form submitted successfully!");
                        setSnackbarSeverity("success");
                        setSnackbarOpen(true);
                        formik.resetForm();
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
        GetPaymentMode();

    }, []);

    const DLhandleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.currentTarget.files?.[0] || null;
        formik.setFieldValue("DL", file);
    };
    const InsurencehandleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.currentTarget.files?.[0] || null;
        formik.setFieldValue("Insurence", file);
    };
    const RChandleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.currentTarget.files?.[0] || null;
        formik.setFieldValue("RC", file);
    };


    const GetPaymentMode = async () => {
        try {
            const response = await GetPaymentModeAction();
            if (response?.status === "success" && response.ApiData) {
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                setReasonOptions(parsedData);
            } else {
                setReasonOptions([]);
            }
        } catch (error) {
            console.error("Error fetching appointment reasons:", error);
            setReasonOptions([]);
        }



    };



    const GetRFIDFee = async (selectedParking: any) => {
        try {
            debugger
            const formfields = {
                VehicleType: formik.values.VehicleType, Parking: selectedParking,
            };



            if (!session || !session.user || !session.user.token) {
                throw new Error("Session or token is missing");
            }

            const splitValue = session.user.token.split("NEXT2121ANG");
            const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);

            const response = await GetRFIDFeeAction(Data);

            const decryptedData = decryptDataforResponse(
                response.ApiData,
                splitValue[1]
            );

            const parsed = JSON.parse(decryptedData);

            if (!parsed || parsed.length === 0) {
                alert("NA");
            }

            if (response?.status === "success" && response.ApiData) {

                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );

                debugger

                const parsedData = JSON.parse(decryptedData);


                const lblFee = document.getElementById("lblFee");
                if (lblFee) {
                    lblFee.textContent = parsedData[0].fee;
                    setShowFee(true);
                } else {
                    setShowFee(false);
                    console.warn("Fee not found");
                }




            } else {

            }
        } catch (error) {
            console.error("Error fetching appointment reasons:", error);

        }
    };

    const handleResetClick = () => {
        formik.values.Parking = "0";
        setShowFee(false);
    };

    const handlePaymentModeClick = (value: string) => {

        if (value == "C") {
            setShowReceiptDate(true);
        }
        else {
            setShowReceiptDate(false);
        }
    };


    return (
        <>
            <Breadcrumb title="Student RFID" items={BCrumb} />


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
                                    <Typography variant="subtitle2">Payment Mode:</Typography>
                                    <Select
                                        style={{ width: 350 }}
                                        labelId="reason-label"
                                        id="PaymentMode"
                                        name="PaymentMode"
                                        label="PaymentMode"
                                        value={formik.values.PaymentMode || ""}
                                        onChange={(e) => {
                                            const v = e.target.value;
                                            formik.setFieldValue("PaymentMode", v);
                                            handlePaymentModeClick(v);
                                        }}
                                        onBlur={formik.handleBlur}
                                    >
                                        <MenuItem value="0">Select</MenuItem>
                                        {reasonOptions.map((item: any) => (
                                            <MenuItem key={item.id} value={item.id}>
                                                {item.mode}
                                            </MenuItem>
                                        ))}
                                    </Select>



                                    {formik.touched.PaymentMode && formik.errors.PaymentMode && (
                                        <Typography color="error">{formik.errors.PaymentMode}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Type of Vehicle:</Typography>
                                    <RadioGroup
                                        row
                                        name="VehicleType"
                                        value={formik.values.VehicleType}
                                        onChange={formik.handleChange}
                                        onClick={() => handleResetClick()}
                                    >
                                        <FormControlLabel value="Two Wheeler" control={<Radio />} label="Two Wheeler" />
                                        <FormControlLabel value="Four Wheeler" control={<Radio />} label="Four Wheeler" />
                                    </RadioGroup>
                                    {formik.touched.VehicleType && formik.errors.VehicleType && (
                                        <Typography color="error">{formik.errors.VehicleType}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Vehicle No:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        type="text"
                                        name="VehicleNo"
                                        value={formik.values.VehicleNo}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.VehicleNo && formik.errors.VehicleNo && (
                                        <Typography color="error">{formik.errors.VehicleNo}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Make:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        type="text"
                                        name="Make"
                                        value={formik.values.Make}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.Make && formik.errors.Make && (
                                        <Typography color="error">{formik.errors.Make}</Typography>
                                    )}
                                </Grid>



                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Model:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        type="text"
                                        name="Model"
                                        value={formik.values.Model}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.Model && formik.errors.Model && (
                                        <Typography color="error">{formik.errors.Model}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Parking:</Typography>




                                    <Select
                                        name="Parking"
                                        value={formik.values.Parking}
                                        onChange={async (e) => {
                                            const val = e.target.value;
                                            await formik.setFieldValue("Parking", val);
                                            await GetRFIDFee(val);
                                        }}

                                        fullWidth
                                        size="small"
                                    >
                                        <MenuItem value="0">Select</MenuItem>
                                        <MenuItem value="MainGate">Main Gate 1-A Parking (Classes in Builiding no 1 to 39)</MenuItem>
                                        <MenuItem value="SouthGate">Souther Gate Parking (Classes in Builiding no 55 to 60)</MenuItem>
                                    </Select>
                                    {formik.touched.Parking && formik.errors.Parking && (
                                        <Typography color="error">{formik.errors.Parking}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Mobile:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        type="text"
                                        name="Mobile"
                                        value={formik.values.Mobile}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.Mobile && formik.errors.Mobile && (
                                        <Typography color="error">{formik.errors.Mobile}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Email:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        type="text"
                                        name="Email"
                                        value={formik.values.Email}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.Email && formik.errors.Email && (
                                        <Typography color="error">{formik.errors.Email}</Typography>
                                    )}
                                </Grid>




                                {showReceiptDate && (
                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <Typography variant="subtitle2">ReceiptDate:</Typography>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            variant="outlined"
                                            name="ReceiptDate"
                                            type="date"
                                            value={formik.values.ReceiptDate}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                        />
                                        {formik.touched.ReceiptDate && formik.errors.ReceiptDate && (
                                            <Typography color="error">{formik.errors.ReceiptDate}</Typography>
                                        )}
                                    </Grid>
                                )}

                                {showReceiptDate && (
                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <Typography variant="subtitle2">ReceiptNo:</Typography>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            variant="outlined"
                                            name="ReceiptNo"
                                            value={formik.values.ReceiptNo}
                                            onChange={formik.handleChange}
                                        />
                                        {formik.touched.ReceiptNo && formik.errors.ReceiptNo && (
                                            <Typography color="error">{formik.errors.ReceiptNo}</Typography>
                                        )}
                                    </Grid>
                                )}



                                {/* <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="subtitle2">ReceiptDate:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        name="ReceiptDate"
                                        type="date"
                                        value={formik.values.ReceiptDate}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.ReceiptDate && formik.errors.ReceiptDate && (
                                        <Typography color="error">{formik.errors.ReceiptDate}</Typography>
                                    )}
                                </Grid> */}
                                {/* <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography variant="subtitle2">ReceiptNo:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        name="ReceiptNo"
                                        value={formik.values.ReceiptNo}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.ReceiptNo && formik.errors.ReceiptNo && (
                                        <Typography color="error">{formik.errors.ReceiptNo}</Typography>
                                    )}
                                </Grid> */}

                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Typography variant="subtitle2">Driving License:</Typography>
                                    <TextField
                                        type="file"
                                        name="DL"
                                        fullWidth
                                        variant="outlined"
                                        onChange={DLhandleFileChange}
                                        inputRef={fileInputRef}
                                        //value={formik.values.DL}
                                        inputProps={{ accept: ".jpg,.jpeg,.png" }}
                                        InputLabelProps={{ shrink: true }}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <CloudUploadIcon color="action" />
                                                </InputAdornment>
                                            ),
                                        }}
                                    />

                                    {formik.touched.DL && formik.errors.DL && (
                                        <Typography color="error">{formik.errors.DL}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Typography variant="subtitle2">Insurance:</Typography>
                                    <TextField
                                        type="file"
                                        name="Insurence"
                                        fullWidth
                                        variant="outlined"
                                        onChange={InsurencehandleFileChange}
                                        //value={formik.values.Insurence}
                                        inputRef={fileInputRef}
                                        inputProps={{ accept: ".jpg,.jpeg,.png" }}
                                        InputLabelProps={{ shrink: true }}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <CloudUploadIcon color="action" />
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                    {formik.touched.Insurance && formik.errors.Insurance && (
                                        <Typography color="error">{formik.errors.Insurance}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 4 }}>
                                    <Typography variant="subtitle2">RC:</Typography>
                                    <TextField
                                        type="file"
                                        name="RC"
                                        fullWidth
                                        variant="outlined"
                                        onChange={RChandleFileChange}
                                        inputRef={fileInputRef}

                                        inputProps={{ accept: ".jpg,.jpeg,.png" }}
                                        InputLabelProps={{ shrink: true }}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <CloudUploadIcon color="action" />
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                    {formik.touched.RC && formik.errors.RC && (
                                        <Typography color="error">{formik.errors.RC}</Typography>
                                    )}
                                </Grid>

                                {showFee && (
                                    <Grid size={{ xs: 12 }}>
                                        <Box sx={{ textAlign: "center" }}>
                                            <Typography variant="subtitle2">Payable Amount :</Typography>
                                            <label id="lblFee"></label>
                                        </Box>

                                    </Grid>
                                )}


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

export default StudentRfid;
