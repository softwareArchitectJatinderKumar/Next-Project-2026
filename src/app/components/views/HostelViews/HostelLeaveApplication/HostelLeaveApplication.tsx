'use client';
import React, { useEffect, useRef, useState } from "react";
import {
    Box, Button, FormControlLabel, Grid, InputAdornment, MenuItem, Radio, RadioGroup,
    Select, TextField, Typography, Card, CardContent,
    AlertColor,
    Snackbar,
    Alert,
    Paper,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody
} from '@mui/material';
import { useSession } from 'next-auth/react';
import { useFormik } from "formik";
import * as Yup from "yup";
import { useSelector } from "react-redux";
import { AppState, ProfileState } from "@/store/store";
import theme from "@/utils/theme";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { cancelLeaveRequestAction, convertHostelLeaveAppAction, extendHostelLeaveAppAction, GetLeaveReasonsAction, GetLeaveTermAction, GetLeaveTypesAction, getStudentHostelLeaveRecordAction, InsertHostelLeaveAppAction } from "@/app/actions/Hostel/HostelLeaveAppAction/HostelLeaveAppAction";

const BCrumb = [
    { to: "/dashboard", title: "Home" },
    { title: "Leave Application" }
];

interface FormValues {
    VId: number;
    LeaveTerm: string;
    LeaveType: string;
    StayAddress: string;
    RelativeNo: string;
    DateOfLeaving: string;
    DateOfReturn: string;
    Reason: string;
    Mobile: string;
    Lid: number;
}

const HostelLeaveApplication = () => {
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
    const [LeaveTermOptions, setLeaveTerms] = useState([]);
    const [LeaveTypesOptions, setLeaveTypes] = useState([]);
    const [LeaveReasonOptions, setLeaveReasons] = useState([]);
    const [StudentLeaveRecord, setLeaveRecord] = useState<any[]>([]);
    const [buttonText, setButtonText] = useState('Submit');
    const [disableDateOfLeaving, setDisableDateOfLeaving] = useState(false);
    //var xvid = profilee.profileData[0]?.registerationNumber;

    const formik = useFormik<FormValues>({
        initialValues: {
            VId: 0,
            LeaveTerm: "0",
            LeaveType: "0",
            StayAddress: "",
            RelativeNo: "",
            DateOfLeaving: "",
            DateOfReturn: "",
            Reason: "0",
            Mobile: "",
            Lid: 0,
        },
        validationSchema: Yup.object({
            LeaveTerm: Yup.string().notOneOf(["0"], "Please select leave term").
                required("Please select leave term"),
            LeaveType: Yup.string().notOneOf(["0"], "Please select leave type").
                required("Please select leave type"),
            StayAddress: Yup.string().required("Please select stay address"),
            RelativeNo: Yup.string().required("Please enter relative no"),
            DateOfLeaving: Yup.string().required("Please select leave start date time"),
            DateOfReturn: Yup.string().required("Please select leave end date time"),
            Reason: Yup.string().notOneOf(["0"], "Please select leave reason").
                required("Please select leave reason"),
            Mobile: Yup.string().required("Please enter your mobile number"),
        }),
        onSubmit: async (values) => {

            const formfields = {
                TermId: values.LeaveTerm, LeaveTypeId: values.LeaveType, VisitPlace: values.StayAddress,
                RelativeNo: values.RelativeNo, DateOfLeaving: values.DateOfLeaving, DateOfReturn: values.DateOfReturn, Reason: values.Reason, Mobile: values.Mobile
            };
            if (!session || !session.user || !session.user.token) {
                throw new Error("Session or token is missing");
            }

            const splitValue = session.user.token.split("NEXT2121ANG");
            const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);

            try {

                if (buttonText == 'Submit') {
                    const response = await InsertHostelLeaveAppAction(Data);
                    const decryptedData = decryptDataforResponse(
                        response.ApiData,
                        splitValue[1]
                    );

                    const parsed = JSON.parse(decryptedData);

                    if (!parsed || parsed.length === 0) {
                        alert("NA");
                    }

                    if (response?.status === "success" && response.ApiData) {

                        var result = parsed[0].status;

                        if (result === "ok") {
                            setSnackbarMessage("Form submitted successfully!");
                            setSnackbarSeverity("success");
                            setSnackbarOpen(true);
                            getStudentLeaveRecord();
                            formik.resetForm();
                        }
                        else {
                            setSnackbarMessage(result);
                            setSnackbarSeverity("error");
                            setSnackbarOpen(true);
                        }

                    } else {
                        console.error("Error:", response?.message || "Failed to submit data.");
                    }
                }
                else if (buttonText == 'Extend') {
                    extendLeaveRequest();
                }
                else if (buttonText == 'Convert') {
                    convertLeaveRequest();
                }
            } catch (err) {
                console.error("Submission error:", err);
            }
        },
    });

    useEffect(() => {
        getLeaveTerms();
        getLeaveTypes();
        getLeaveReasons();
        getStudentLeaveRecord();
    }, []);


    // To get the hostel leave term
    const getLeaveTerms = async () => {
        try {
            const response = await GetLeaveTermAction();
            if (response?.status === "success" && response.ApiData) {
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                setLeaveTerms(parsedData);
            } else {
                setLeaveTerms([]);
            }
        } catch (error) {
            console.error("Error fetching appointment reasons:", error);
            setLeaveTerms([]);
        }
    };

    // To get the hostel leave types
    const getLeaveTypes = async () => {
        try {
            const response = await GetLeaveTypesAction();
            if (response?.status === "success" && response.ApiData) {
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                setLeaveTypes(parsedData);
            } else {
                setLeaveTypes([]);
            }
        } catch (error) {
            console.error("Error fetching appointment reasons:", error);
            setLeaveTypes([]);
        }
    };

    // To get the hostel leave reasons
    const getLeaveReasons = async () => {
        try {
            const response = await GetLeaveReasonsAction();
            if (response?.status === "success" && response.ApiData) {
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                setLeaveReasons(parsedData);
            } else {
                setLeaveReasons([]);
            }
        } catch (error) {
            console.error("Error fetching appointment reasons:", error);
            setLeaveReasons([]);
        }
    };


    // To get the student hostel leave record
    const getStudentLeaveRecord = async () => {
        try {
            const response = await getStudentHostelLeaveRecordAction();
            if (response?.status === "success" && response.ApiData) {
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(
                    response.ApiData,
                    splitValue[1]
                );
                const parsedData = JSON.parse(decryptedData);
                setLeaveRecord(parsedData);
            } else {
                setLeaveRecord([]);
            }
        } catch (error) {
            console.error("Error fetching appointment reasons:", error);
            setLeaveRecord([]);
        }
    };

    // To handle the student pending leave cancel request
    const handleCancelClick = (leaveId: any) => {
        cancelLeaveRequest(leaveId);
    };

    const cancelLeaveRequest = async (id: any) => {

        const formfields = { LeaveId: id };
        if (!session || !session.user || !session.user.token) {
            throw new Error("Session or token is missing");
        }

        const splitValue = session.user.token.split("NEXT2121ANG");
        const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);

        try {
            const response = await cancelLeaveRequestAction(Data);

            const decryptedData = decryptDataforResponse(
                response.ApiData,
                splitValue[1]
            );

            const parsed = JSON.parse(decryptedData);

            if (!parsed || parsed.length === 0) {
                alert("NA");
            }

            if (response?.status === "success" && response.ApiData) {
                var result = parsed[0].status;
                if (result === "ok") {
                    setSnackbarMessage("Leave cancelled successfully!");
                    setSnackbarSeverity("success");
                    setSnackbarOpen(true);
                    getStudentLeaveRecord();
                    formik.resetForm();
                }
                else {
                    setSnackbarMessage(result);
                    setSnackbarSeverity("error");
                    setSnackbarOpen(true);
                }
            } else {
                console.error("Error:", response?.message || "Failed to submit data.");
            }
        } catch (err) {
            console.error("Submission error:", err);
        }
    };

    // To handle the student hostel extend leave request
    const handleExtendClick = (leaveId: any, leaveTypeId: any, dateOfLeaving: any, dateOfReturn: any, termid: any, dateUptoLeaveExtended: any) => {

        debugger
        formik.values.LeaveType = leaveTypeId;
        formik.values.DateOfLeaving = dateOfLeaving;

        formik.values.LeaveTerm = termid;
        formik.values.Lid = leaveId;
        if (dateUptoLeaveExtended != '') {
            formik.values.DateOfReturn = dateUptoLeaveExtended;
        }
        else {
            formik.values.DateOfReturn = dateOfReturn;
        }
        setButtonText('Extend');
        setDisableDateOfLeaving(true);

    };

    const extendLeaveRequest = async () => {
        debugger
        const formfields = { DateUptoLeaveExtended: formik.values.DateOfReturn, Reason: formik.values.Reason, LeaveId: formik.values.Lid, LeaveTypeId: formik.values.LeaveType };

        if (!session || !session.user || !session.user.token) {
            throw new Error("Session or token is missing");
        }

        const splitValue = session.user.token.split("NEXT2121ANG");
        const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);


        try {
            const response = await extendHostelLeaveAppAction(Data);

            const decryptedData = decryptDataforResponse(
                response.ApiData,
                splitValue[1]
            );

            const parsed = JSON.parse(decryptedData);

            if (!parsed || parsed.length === 0) {
                alert("NA");
            }

            if (response?.status === "success" && response.ApiData) {

                var result = parsed[0].status;

                if (result === "ok") {
                    setSnackbarMessage("Leave extended successfully!");
                    setSnackbarSeverity("success");
                    setSnackbarOpen(true);
                    getStudentLeaveRecord();
                    formik.resetForm();
                }
                else {
                    setSnackbarMessage(result);
                    setSnackbarSeverity("error");
                    setSnackbarOpen(true);
                }
            } else {
                console.error("Error:", response?.message || "Failed to submit data.");
            }
        } catch (err) {
            console.error("Submission error:", err);
        }
    };

    // To handle the student hostel convert leave request
    const handleConvertClick = (leaveId: any, leaveTypeId: any, dateOfLeaving: any, dateOfReturn: any, termid: any, dateUptoLeaveExtended: any) => {
        debugger
        formik.values.LeaveType = leaveTypeId;
        formik.values.DateOfLeaving = dateOfLeaving;

        formik.values.LeaveTerm = termid;
        formik.values.Lid = leaveId;
        if (dateUptoLeaveExtended != '') {
            formik.values.DateOfReturn = dateUptoLeaveExtended;
        }
        else {
            formik.values.DateOfReturn = dateOfReturn;
        }

        setButtonText('Convert');
        setDisableDateOfLeaving(true);
    };

    const convertLeaveRequest = async () => {

        const formfields = { DateUptoLeaveExtended: formik.values.DateOfReturn, Reason: formik.values.Reason, LeaveId: formik.values.Lid, LeaveTypeId: formik.values.LeaveType };
        if (!session || !session.user || !session.user.token) {
            throw new Error("Session or token is missing");
        }

        const splitValue = session.user.token.split("NEXT2121ANG");
        const { Data } = encryptData(JSON.stringify(formfields), splitValue[1]);

        try {
            const response = await convertHostelLeaveAppAction(Data);

            const decryptedData = decryptDataforResponse(
                response.ApiData,
                splitValue[1]
            );

            const parsed = JSON.parse(decryptedData);

            if (!parsed || parsed.length === 0) {
                alert("NA");
            }

            if (response?.status === "success" && response.ApiData) {

                var result = parsed[0].status;

                if (result === "ok") {
                    setSnackbarMessage("Leave extended successfully!");
                    setSnackbarSeverity("success");
                    setSnackbarOpen(true);
                    getStudentLeaveRecord();
                    formik.resetForm();
                }
                else {
                    setSnackbarMessage(result);
                    setSnackbarSeverity("error");
                    setSnackbarOpen(true);
                }
            } else {
                console.error("Error:", response?.message || "Failed to submit data.");
            }
        } catch (err) {
            console.error("Submission error:", err);
        }
    };


    const handleResetClick = () => {
        setButtonText('Submit');
        setDisableDateOfLeaving(false);
        formik.resetForm();
    };

    return (
        <>
            <Breadcrumb title="Leave Application" items={BCrumb} />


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
                        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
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
                                        style={{ width: 350 }}
                                        labelId="reason-label"
                                        id="LeaveTerm"
                                        name="LeaveTerm"
                                        label="LeaveTerm"
                                        value={formik.values.LeaveTerm || ""}
                                        onChange={(e) => formik.setFieldValue("LeaveTerm", e.target.value)}
                                        onBlur={formik.handleBlur}
                                    >

                                        {LeaveTermOptions.map((item: any) => (
                                            <MenuItem key={item.termId} value={item.termId}>
                                                {item.term}
                                            </MenuItem>
                                        ))}
                                    </Select>



                                    {formik.touched.LeaveTerm && formik.errors.LeaveTerm && (
                                        <Typography color="error">{formik.errors.LeaveTerm}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Leave Type:</Typography>
                                    <Select
                                        style={{ width: 350 }}
                                        labelId="reason-label"
                                        id="LeaveType"
                                        name="LeaveType"
                                        label="LeaveType"
                                        value={formik.values.LeaveType || ""}
                                        onChange={(e) => formik.setFieldValue("LeaveType", e.target.value)}
                                        onBlur={formik.handleBlur}
                                    >
                                        {LeaveTypesOptions.map((item: any) => (
                                            <MenuItem key={item.leaveId} value={item.leaveId}>
                                                {item.leaveType}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    {formik.touched.LeaveType && formik.errors.LeaveType && (
                                        <Typography color="error">{formik.errors.LeaveType}</Typography>
                                    )}
                                </Grid>

                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Reason:</Typography>
                                    <Select
                                        style={{ width: 350 }}
                                        labelId="reason-label"
                                        id="Reason"
                                        name="Reason"
                                        label="Reason"
                                        value={formik.values.Reason || ""}
                                        onChange={(e) => formik.setFieldValue("Reason", e.target.value)}
                                        onBlur={formik.handleBlur}
                                    >
                                        {LeaveReasonOptions.map((item: any) => (
                                            <MenuItem key={item.reasonId} value={item.reasonId}>
                                                {item.reason}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                    {formik.touched.Reason && formik.errors.Reason && (
                                        <Typography color="error">{formik.errors.Reason}</Typography>
                                    )}
                                </Grid>



                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Relative No:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        type="text"
                                        name="RelativeNo"
                                        value={formik.values.RelativeNo}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.RelativeNo && formik.errors.RelativeNo && (
                                        <Typography color="error">{formik.errors.RelativeNo}</Typography>
                                    )}
                                </Grid>



                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Leave Start Date & Time:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        type="datetime-local"
                                        name="DateOfLeaving"
                                        disabled={disableDateOfLeaving}
                                        value={formik.values.DateOfLeaving}
                                        onChange={formik.handleChange}
                                        InputLabelProps={{
                                            shrink: true,
                                        }}
                                    />
                                    {formik.touched.DateOfLeaving && formik.errors.DateOfLeaving && (
                                        <Typography color="error">{formik.errors.DateOfLeaving}</Typography>
                                    )}
                                </Grid>
                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Leave End Date & Time:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        type="datetime-local"
                                        name="DateOfReturn"
                                        value={formik.values.DateOfReturn}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.DateOfReturn && formik.errors.DateOfReturn && (
                                        <Typography color="error">{formik.errors.DateOfReturn}</Typography>
                                    )}
                                </Grid>


                                <Grid size={{ xs: 12, md: 3 }}>
                                    <Typography variant="subtitle2">Stay Address:</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        variant="outlined"
                                        type="text"
                                        name="StayAddress"
                                        value={formik.values.StayAddress}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.StayAddress && formik.errors.StayAddress && (
                                        <Typography color="error">{formik.errors.StayAddress}</Typography>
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



                                <Grid size={{ xs: 12 }}>
                                    <Box sx={{ textAlign: "center" }}>
                                        <Button type="submit" variant="contained" color="success">
                                            {buttonText}
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="contained"
                                            color="warning"
                                            onClick={() => handleResetClick()}
                                            sx={{ ml: 2 }}
                                        >
                                            Reset
                                        </Button>
                                    </Box>
                                </Grid>

                            </Grid>


                            <Box sx={{ p: 1 }}>

                                {/* Error Message */}
                                {error && <Typography color="error">{error}</Typography>}

                                {/* Results Table */}
                                {StudentLeaveRecord.length > 0 ? (
                                    <Paper>
                                        <Table>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>LeaveId</TableCell>
                                                    <TableCell>Reg No</TableCell>
                                                    <TableCell>Name</TableCell>
                                                    <TableCell>LeaveType</TableCell>
                                                    <TableCell>DateOfLeaving</TableCell>
                                                    <TableCell>DateOfReturn</TableCell>
                                                    <TableCell>DateUptoLeaveExtended</TableCell>
                                                    <TableCell>Reason</TableCell>
                                                    <TableCell>Status</TableCell>
                                                    <TableCell>CheckOut</TableCell>
                                                    <TableCell>CheckIn</TableCell>
                                                    <TableCell>Action</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {StudentLeaveRecord.map((row, index) => (
                                                    <TableRow key={index}>
                                                        <TableCell>{row.id}</TableCell>
                                                        <TableCell>{row.vId}</TableCell>
                                                        <TableCell>{row.name}</TableCell>
                                                        <TableCell>{row.leaveType}</TableCell>
                                                        <TableCell>{row.dateOfLeaving}</TableCell>
                                                        <TableCell>{row.dateOfReturn}</TableCell>
                                                        <TableCell>{row.dateUptoLeaveExtended}</TableCell>
                                                        <TableCell>{row.reason}</TableCell>
                                                        <TableCell>{row.status}</TableCell>
                                                        <TableCell>{row.checkOut}</TableCell>
                                                        <TableCell>{row.checkIn}</TableCell>
                                                        <TableCell>
                                                            {row.status === 'Pending' && (
                                                                <Button
                                                                    id="btnCancel"
                                                                    type="button"
                                                                    variant="contained"
                                                                    color="success"
                                                                    size="small"
                                                                    onClick={() => handleCancelClick(row.id)}
                                                                    sx={{ ml: 2 }}
                                                                >
                                                                    Cancel
                                                                </Button>
                                                            )}
                                                            {row.status === 'Approved'
                                                                && row.checkOut != null
                                                                && row.checkIn == null
                                                                //&& row.dateUptoLeaveExtended == ''
                                                                // && row.isLeaveConvert === 'False'
                                                                // && (row.leaveType === 'Night Leave'
                                                                //     || row.leaveType === 'Night Leave(Extended Leave Timing)'
                                                                //     || row.leaveType === 'Vacation Leave')
                                                                && (
                                                                    <Button
                                                                        id="btnExtend"
                                                                        type="button"
                                                                        variant="contained"
                                                                        color="success"
                                                                        size="small"
                                                                        onClick={() => handleExtendClick(row.id, row.leaveTypeId, row.dateOfLeaving, row.dateOfReturn, row.term, row.dateUptoLeaveExtended)}
                                                                        sx={{ ml: 2 }}
                                                                    >
                                                                        Extend
                                                                    </Button>
                                                                )
                                                            }
                                                            {row.status === 'Approved' && row.checkOut != null
                                                                && row.checkIn == null
                                                                && row.dateUptoLeaveExtended == null
                                                                && row.isLeaveConvert === 'False'
                                                                && (row.leaveType === 'Night Leave'
                                                                    || row.leaveType === 'Night Leave(Extended Leave Timing)'
                                                                )
                                                                && (
                                                                    <Button
                                                                        id="btnConvert"
                                                                        type="button"
                                                                        variant="contained"
                                                                        color="success"
                                                                        size="small"
                                                                        onClick={() => handleConvertClick(row.id, row.leaveTypeId, row.dateOfLeaving, row.dateOfReturn, row.term, row.dateUptoLeaveExtended)}
                                                                        sx={{ ml: 2 }}
                                                                    >
                                                                        Convert
                                                                    </Button>
                                                                )}
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>

                                    </Paper>
                                ) : (
                                    <Typography variant="body1">
                                    </Typography>
                                )}
                            </Box>

                        </CardContent>
                    </Card>
                </form>
            )}
        </>
    );
};

export default HostelLeaveApplication;
