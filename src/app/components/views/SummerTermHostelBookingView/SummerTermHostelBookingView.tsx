'use client';

import React, { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    TextField,
    Button,
    MenuItem,
    FormControl,
    RadioGroup,
    FormControlLabel,
    Radio,
    Alert,
    Select,
    InputLabel,
    Snackbar,
    Theme,
    Grid,
} from '@mui/material';
import MuiAlert from '@mui/material/Alert';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { decryptDataforResponse, encryptData } from '@/app/api/services/auth/Encrptdecrpt';
import { GetcheckAlreadyRegisterAction, GetCheckBookingOpenAction, GetCheckRestrictedStudentAction, GetPaymentModeAction, GetReturnFromGateWayAction } from '@/app/actions/SummerTermHostelBookingAction/GetPaymentModeAction';
import { useSession } from 'next-auth/react';
import { GetReasonsAction } from '@/app/actions/SummerTermHostelBookingAction/GetReasonsAction';
import { GetHostelAction } from '@/app/actions/SummerTermHostelBookingAction/GetHostelAction';
import { GetSeaterAction } from '@/app/actions/SummerTermHostelBookingAction/GetSeaterAction';
import { GetCheckAvailabilityAction, GetFeesAction } from '@/app/actions/SummerTermHostelBookingAction/GetCheckAvailabilityAction';
import { GetInsertAllotmentAction } from '@/app/actions/SummerTermHostelBookingAction/GetInsertAllotmentAction';

const validationSchema = Yup.object().shape({
    paymentMode: Yup.string().required('Select Payment Mode'),
    mobile: Yup.string().required('Mobile required').matches(/^\d{10}$/, 'Enter 10-digit number'),
    email: Yup.string().email('Invalid email').required('Email required'),
    reason: Yup.string().required('Select Reason'),
    fromDate: Yup.date().required('Select From Date'),
    toDate: Yup.date().required('Select To Date'),
    hostel: Yup.string().required('Select Hostel'),
    seater: Yup.string().required('Select Seater'),
});

const SummerTermHostelBookingForm = () => {
    const [showMsg, setShowMsg] = useState(false);
    const { data: session } = useSession();
    const [paymentModes, setPaymentModes] = useState<any[]>([]);
    const [reasonOptions, setReasonOptions] = useState<any[]>([]);
    const [hostelOptions, setHostelOptions] = useState<any[]>([]);
    const [seaterOptions, setSeaterOptions] = useState<any[]>([]);
    const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
    const [isRestricted, setIsRestricted] = useState<boolean>(false);
    const [alreadyMsg, setAlreadyMsg] = useState<string | null>(null);

    const [finalFee, setFinalFee] = useState('');
    const [noOfDays, setNoOfDays] = useState('');


    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'info' as 'success' | 'error' | 'warning' | 'info',
    });

    const showSnackbar = (message: string, severity: 'success' | 'error' | 'warning' | 'info' = 'info') => {
        setSnackbar({ open: true, message, severity });
    };

    const initialValues = {
        paymentMode: '',
        mobile: '',
        email: '',
        reason: '',
        specialRemarks: '',
        fromDate: null,
        toDate: null,
        hostel: '',
        seater: '',
    };

    useEffect(() => {
        GetCheckBookingOpen();



    }, []);


    const GetCheckBookingOpen = async () => {
        try {
            const response = await GetCheckBookingOpenAction();
            if (response?.status === "success" && response.ApiData) {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsed = JSON.parse(decryptedData); // should contain IsOpen
                debugger;
                const parsed1 = parsed[0];
                setIsBookingOpen(parsed1?.isOpen === 1);
            } else {
                setIsBookingOpen(false);
                //showSnackbar("Unable to check booking window.", "error");
                return;
            }
            checkAlreadyRegister();
            GetCheckRestrictedStudent();
            GetPaymentMode();
            GetReasons();
            GetHostel();
        } catch (error) {
            console.error("Error checking booking status:", error);
            setIsBookingOpen(false);
            showSnackbar("Failed to check booking window.", "error");
        }
    };

    const Getseater = async (hostelId: string) => {
        const formfields = { HostelId: hostelId };
        if (!session?.user?.token) {
            showSnackbar("Session or token is missing", "error");
            return;
        }

        const splitValue = session.user.token.split("NEXT2121ANG");
        const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);

        try {
            const response = await GetSeaterAction(Data);
            if (response?.status === "success" && response.ApiData) {
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                setSeaterOptions(JSON.parse(decryptedData));
            } else {
                setSeaterOptions([]);
            }
        } catch (error) {
            console.error("Error fetching seater options:", error);
            showSnackbar("Error fetching seater options", "error");
            setSeaterOptions([]);
        }
    };

    const GetHostel = async () => {
        try {
            const response = await GetHostelAction();
            if (response?.status === "success" && response.ApiData) {
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                setHostelOptions(JSON.parse(decryptedData));
            } else {
                setHostelOptions([]);
            }
        } catch (error) {
            console.error("Error fetching hostel options:", error);
            showSnackbar("Error fetching hostel options", "error");
            setHostelOptions([]);
        }
    };




    const GetCheckRestrictedStudent = async () => {
        try {
            const response = await GetCheckRestrictedStudentAction();
            if (response?.status === "success" && response.ApiData) {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsed = JSON.parse(decryptedData);
                const parsed1 = parsed[0];

                if (parsed1?.registrationNumber) {
                    setIsRestricted(true);
                    showSnackbar("You are restricted from booking. Please contact your warden.", "warning");
                } else {
                    setIsRestricted(false);
                }
            } else {
                // showSnackbar("Unable to check restriction status.", "error");
            }
        } catch (error) {
            console.error("Error checking restriction:", error);
            showSnackbar("Something went wrong while checking restrictions.", "error");
        }
    };

    const ReturnFromGateWay = async () => {
        try {
            const response = await GetReturnFromGateWayAction();
            if (response?.status === "success" && response.ApiData) {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsed = JSON.parse(decryptedData); // should contain IsOpen
                debugger;
                const parsed1 = parsed[0];
                //setIsBookingOpen(parsed1?.isOpen === 1);
            } else {
                //setIsBookingOpen(false);

                return;
            }
        } catch (error) {
            console.error("Error checking booking status:", error);
            // setIsBookingOpen(false);
            showSnackbar("Failed to check booking window.", "error");
        }
    };


    const checkAlreadyRegister = async () => {
        try {
            const response = await GetcheckAlreadyRegisterAction();
            if (response?.status === "success" && response.ApiData) {
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsed = JSON.parse(decryptedData); // should contain IsOpen

                const first = parsed[0];
                if (first?.msg) {
                    // If the API gave you a Msg, show it and disallow further booking
                    showSnackbar(first.msg, "warning");
                    setAlreadyMsg(first.msg);
                    return false;
                }
                // No Msg → OK to proceed
                return true;
            } else {
                //setIsBookingOpen(false);
                showSnackbar("Unable to check booking window.", "error");
                return;
            }
        } catch (error) {
            console.error("Error checking booking status:", error);
            // setIsBookingOpen(false);
            showSnackbar("Failed to check booking window.", "error");
        }
    };




    const GetPaymentMode = async () => {
        try {
            const response = await GetPaymentModeAction();
            if (response?.status === "success" && response.ApiData) {
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                debugger;
                setPaymentModes(JSON.parse(decryptedData));
            } else {
                setPaymentModes([]);
            }
        } catch (error) {
            console.error("Error fetching payment modes:", error);
            showSnackbar("Error fetching payment modes", "error");
            setPaymentModes([]);
        }
    };

    const GetReasons = async () => {
        try {
            const response = await GetReasonsAction();
            if (response?.status === "success" && response.ApiData) {
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                setReasonOptions(JSON.parse(decryptedData));
            } else {
                setReasonOptions([]);
            }
        } catch (error) {
            console.error("Error fetching reasons:", error);
            showSnackbar("Error fetching reasons", "error");
            setReasonOptions([]);
        }
    };

    const handleSubmit = async (values: any) => {
        debugger;
        // console.log('Form Data:', values);
        //   setShowMsg(true);


        const canProceed = await checkAlreadyRegister();
        if (!canProceed) {
            return;
        }
        const fmt = (d: Date) =>
            d.toLocaleDateString("en-CA"); // "YYYY-MM-DD" format in most b
        const formfields = {
            PaymentMode: values.paymentMode,
            Mobile: values.mobile,
            Email: values.email,
            Reason: values.reason,
            SpecialRemarks: values.specialRemarks,
            FromDate: fmt(values.fromDate),   // e.g. "2025-06-30"
            ToDate: fmt(values.toDate),
            Hostel: values.hostel,
            Seater: values.seater
        };

        if (!session?.user?.token) {
            showSnackbar("Session or token is missing", "error");
            return;
        }

        const splitValue = session.user.token.split("NEXT2121ANG");
        const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);

        try {
            const response = await GetInsertAllotmentAction(Data);
            if (response?.status === "success" && response.ApiData) {

                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                // setSeaterOptions(JSON.parse(decryptedData));
                const parsed = JSON.parse(decryptedData);
                const GetUrl = parsed[0];
                if (GetUrl?.paytmUrl) {
                    window.open(GetUrl.paytmUrl, "_blank");
                    ReturnFromGateWay();
                    //   showSnackbar("Your booking request has been submitted", "success");

                } else {
                    showSnackbar("Booking succeeded, but payment URL missing.", "warning");
                }
            } else {
                //  setSeaterOptions([]);
            }
        } catch (error) {
            console.error("Error fetching seater options:", error);
            showSnackbar("Error fetching seater options", "error");
            // setSeaterOptions([]);
        }
    };

    const calculateDays = (from: Date | null, to: Date | null) => {
        if (!from || !to) return 0;
        const diff = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24));
        return diff >= 0 ? diff + 1 : 0;
    };

    const checkSeaterAvailability = async ({
        hostelId,
        roomTypeId,
        fromDate,
        toDate,
        Reason,
    }: {
        hostelId: number | string;
        roomTypeId: number | string;
        fromDate: Date;
        toDate: Date;
        Reason: number | string;
    }) => {
        try {
            const fmt = (d: Date) =>
                d.toLocaleDateString("en-CA");
            const formfields = {
                HostelId: hostelId,
                RoomTypeId: roomTypeId,
                FromDate: fmt(fromDate),
                ToDate: fmt(toDate),
                Reason: Reason
            };

            if (!session?.user?.token) {
                showSnackbar("Session or token missing", "error");
                return;
            }

            const splitValue = session.user.token.split("NEXT2121ANG");
            const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);

            const response = await GetCheckAvailabilityAction(Data);
            if (response?.status === "success" && response.ApiData) {
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                debugger;
                const parsed = JSON.parse(decryptedData);
                if (!parsed || parsed.length === 0) {
                    showSnackbar("No availability for selected seater and dates.", "warning");
                }
                else {
                    const response = await GetFeesAction(Data);
                    if (response?.status === "success" && response.ApiData) {
                        debugger;
                        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                        const parsed = JSON.parse(decryptedData);
                        if (Array.isArray(parsed) && parsed.length > 0) {
                            const firstItem = parsed[0];

                            setFinalFee(firstItem?.finalFee || '');
                            setNoOfDays(firstItem?.noofDays || '');
                        }


                    }


                }

            } else {
                showSnackbar("Error checking availability.", "error");
            }
        } catch (error) {
            console.error("Error during availability check:", error);
            showSnackbar("Availability check failed.", "error");
        }
    };
    return (

        <Box>
            {isRestricted ? (
                <Alert severity="error" sx={{ mb: 2 }}>
                    <Typography fontWeight="bold">
                        You are not allowed to book the hostel due to certain restrictions. Please contact your warden.
                    </Typography>
                </Alert>
            ) : (
                isBookingOpen === false ? (
                    <Alert severity="warning" sx={{ mb: 2 }}>
                        <Typography fontWeight="bold">
                            Summer Hostel Booking is currently closed. It will open soon.
                        </Typography>
                    </Alert>
                ) : (
                    <Box
                        sx={{
                            backgroundColor: (theme) => theme.palette.background.paper,
                           borderRadius: (theme: Theme) => Number(theme.shape.borderRadius) / 18,
                            p: "30px 25px 20px",
                            marginBottom: "30px",
                            position: "relative",
                            overflow: "hidden",
                        }}
                    >
                        {/* {showMsg && (
                <Paper elevation={3} sx={{ p: 2, mb: 2, textAlign: 'center', backgroundColor: '#fff8f8' }}>
                    <Typography variant="h6" fontWeight="bold" color="error">
                        Your booking request has been processed successfully.
                    </Typography>
                </Paper>
            )} */}
                        {alreadyMsg && (
                            <Alert severity="warning" sx={{ mb: 2 }}>
                                <Typography fontWeight="bold">{alreadyMsg}</Typography>
                            </Alert>
                        )}

                        <Alert severity="error" sx={{ mb: 3 }}>
                            <Typography fontWeight="bold">NOTE:</Typography>
                            <Typography>
                                1. If you did not occupy your hostel seat or cancel a seat after partial stay, no refund of the paid amount shall be done.
                            </Typography>
                        </Alert>

                        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
                            {({ values, errors, touched, handleChange, setFieldValue, resetForm }) => (
                                <Form>
                                    <Grid container spacing={2}>
                                        {/* First Row */}
                                        <Grid size={{ xs: 12 }}>
                                            <RadioGroup row name="paymentMode" value={values.paymentMode} onChange={handleChange}>
                                                {paymentModes.map((mode) => (
                                                    <FormControlLabel key={mode.type} value={mode.type} control={<Radio />} label={mode.description} />
                                                ))}
                                            </RadioGroup>
                                            {touched.paymentMode && errors.paymentMode && (
                                                <Typography color="error" fontSize="small">
                                                    {errors.paymentMode}
                                                </Typography>
                                            )}
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                            <TextField fullWidth label="Mobile Number" name="mobile" value={values.mobile} onChange={handleChange} error={touched.mobile && Boolean(errors.mobile)} helperText={touched.mobile && errors.mobile} />
                                        </Grid>

                                        {/* Second Row */}
                                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                            <TextField fullWidth label="Email Address" name="email" value={values.email} onChange={handleChange} error={touched.email && Boolean(errors.email)} helperText={touched.email && errors.email} />
                                        </Grid>


                                        {/* Third Row */}

                                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                            <LocalizationProvider dateAdapter={AdapterDateFns}>
                                                <DatePicker
                                                    label="From Date"
                                                    value={values.fromDate}
                                                    onChange={(date) => {
                                                        setFieldValue('fromDate', date);
                                                        setFieldValue("seater", "");

                                                        // If FromDate is later than ToDate, reset ToDate
                                                        if (date && values.toDate && new Date(date).getTime() > new Date(values.toDate).getTime()) {
                                                            setFieldValue('toDate', null);
                                                        }
                                                    }}
                                                    disablePast
                                                    slotProps={{
                                                        textField: {
                                                            fullWidth: true,
                                                            variant: "outlined",
                                                            error: touched.fromDate && Boolean(errors.fromDate),
                                                            helperText: touched.fromDate && errors.fromDate
                                                        }
                                                    }}
                                                />
                                            </LocalizationProvider>
                                        </Grid>

                                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                            <LocalizationProvider dateAdapter={AdapterDateFns}>
                                                <DatePicker
                                                    label="To Date"
                                                    value={values.toDate}
                                                    onChange={(date) => {
                                                        setFieldValue('toDate', date);
                                                        setFieldValue("seater", "");
                                                    }}
                                                    disablePast
                                                    minDate={values.fromDate || undefined}  // Prevent selection earlier than fromDate
                                                    slotProps={{
                                                        textField: {
                                                            fullWidth: true,
                                                            variant: "outlined",
                                                            error: touched.toDate && Boolean(errors.toDate),
                                                            helperText: touched.toDate && errors.toDate
                                                        }
                                                    }}
                                                />
                                            </LocalizationProvider>
                                        </Grid>



                                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                            <FormControl fullWidth error={touched.reason && Boolean(errors.reason)}>
                                                <InputLabel>Reason</InputLabel>
                                                <Select name="reason" value={values.reason} onChange={(e) => { handleChange(e); setFieldValue("seater", ""); }}>
                                                    <MenuItem value="">Select Reason</MenuItem>
                                                    {reasonOptions.map((r) => (
                                                        <MenuItem key={r.id} value={r.id}>{r.reason}</MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                            <FormControl fullWidth error={touched.hostel && Boolean(errors.hostel)}>
                                                <InputLabel>Hostel</InputLabel>
                                                <Select name="hostel" value={values.hostel} onChange={(e) => {
                                                    const selected = e.target.value;
                                                    handleChange(e);
                                                    Getseater(selected);
                                                    setFieldValue("seater", "");
                                                }}>
                                                    <MenuItem value="">Select Hostel</MenuItem>
                                                    {hostelOptions.map((h) => (
                                                        <MenuItem key={h.hostelId} value={h.hostelId}>{h.hostelName}</MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        </Grid>

                                        {/* Fifth Row */}
                                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                            <FormControl fullWidth error={touched.seater && Boolean(errors.seater)}>
                                                <InputLabel>Seater</InputLabel>
                                                <Select name="seater" value={values.seater} onChange={async (e) => {
                                                    const selectedSeater = e.target.value;
                                                    handleChange(e);
                                                    if (values.hostel && values.fromDate && values.toDate && values.reason) {
                                                        await checkSeaterAvailability({
                                                            hostelId: values.hostel,
                                                            roomTypeId: selectedSeater,
                                                            fromDate: values.fromDate,
                                                            toDate: values.toDate,
                                                            Reason: values.reason,
                                                        });
                                                    } else {
                                                        showSnackbar("Please select Reason, Hostel, From Date, and To Date first.", "info");
                                                        setFieldValue("seater", "");
                                                    }
                                                }}>
                                                    <MenuItem value="">Select Seater</MenuItem>
                                                    {seaterOptions.map((s) => (
                                                        <MenuItem key={s.roomTypeId} value={s.roomTypeId}>{s.roomTypeName}</MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 12, md: 12 }}>
                                            <TextField fullWidth label="Special Remarks" name="specialRemarks" multiline rows={3} value={values.specialRemarks} onChange={handleChange} />
                                        </Grid>

                                        {/* Sixth Row */}
                                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                            <Typography fontWeight="bold">Days: {noOfDays}</Typography>
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                                            <Typography fontWeight="bold" color="error">Total Fee: ₹ {finalFee}</Typography>
                                        </Grid>

                                        {/* Submit */}
                                        <Grid size={{ xs: 12 }}>
                                            <Box textAlign="center">
                                                <Button type="submit" variant="contained" disabled={!!alreadyMsg} sx={{ mr: 2 }}>Pay Now</Button>
                                                <Button type="button" variant="outlined" onClick={() => resetForm()}>Reset</Button>
                                            </Box>
                                        </Grid>

                                    </Grid>
                                </Form>
                            )}
                        </Formik>

                        <Snackbar
                            open={snackbar.open}
                            autoHideDuration={3000}
                            onClose={() => setSnackbar({ ...snackbar, open: false })}
                            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                        >
                            <MuiAlert elevation={6} variant="filled" severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
                                {snackbar.message}
                            </MuiAlert>
                        </Snackbar>
                    </Box>
                )
            )}
        </Box>
    );
};

export default SummerTermHostelBookingForm;