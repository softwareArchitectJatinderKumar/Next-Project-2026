'use client';
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
    TextField, Button, RadioGroup, FormControlLabel, Radio, Typography, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Paper, Grid, Box, FormControl, FormLabel,
    Snackbar, Alert
} from "@mui/material";
import { useTheme } from '@mui/material/styles';
import { useSession } from "next-auth/react";
import { encryptData, decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { getDuplicateCardCetegoryAction } from "@/app/actions/StudentAccounts/studentduplicateidcard/getDuplicateCardCetegoryAction";
import { getReasonforApplication } from "@/app/actions/StudentAccounts/studentduplicateidcard/getReasonforApplication";
import { getPaymentmodeData } from "@/app/actions/StudentAccounts/studentduplicateidcard/getPaymentmodeData";
import { getReceiptsForDuplicateCard } from "@/app/actions/StudentAccounts/studentduplicateidcard/getReceiptsForDuplicateCard";
import { getSaveDataForDuplicateCard } from "@/app/actions/StudentAccounts/studentduplicateidcard/getSaveDataForDuplicateCard";
import { getStudentDuplicateDetails } from "@/app/actions/StudentAccounts/studentduplicateidcard/getStudentDuplicateDetails";
import router from "next/router";
import { ProfileState } from "@/store/store";
import { useSelector } from "react-redux";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";


export default function DuplicateCardApplication() {
    const theme = useTheme();
    const [category, setCategory] = useState("");

    const [reason, setReason] = useState("");
    const [verificationCode, setVerificationCode] = useState('');
    const [loading, setLoading] = useState<boolean>(false);
    const { data: session } = useSession();
    const [categoryData, setCategoryData] = useState<any[]>([]);
    const [cardCharges, setCardCharges] = useState<string | null>(null);
    const [contactNo, setContactNo] = useState("");
    const [email, setEmail] = useState("");
    const [paymentMode, setPaymentMode] = useState<string | null>(null);
    const [receiptDate, setReceiptDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
    const [reasons, setReasons] = useState<any[]>([]);
    const [paymentModes, setPaymentModes] = useState<any[]>([]);
    const [ReceiptNumber, setReceiptNumber] = useState<{ receiptNumber: string; referenceNumber: string }[]>([]);
    const [profileData, setProfile] = useState<any[]>([]);
    const isDataFetched = useRef(false);
    const [registrationNumber, setRegistrationNumber] = useState<number | null>(null);
    const [selectedReceiptNumber, setSelectedReceiptNumber] = useState<string>("");
    const [error, setError] = useState<string | null>(null);
    const [tableData, setTableData] = useState([]);
    const [userInputCode, setUserInputCode] = useState('');
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any }[] };

    // Snackbar state
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success' as 'success' | 'error',
    });

    const showSnackbar = (message: string, severity: 'success' | 'error') => {
        setSnackbar({
            open: true,
            message,
            severity,
        });
    };

    const handleCloseSnackbar = () => {
        setSnackbar(prev => ({ ...prev, open: false }));
    };

    const handleRefresh = () => {
        const newCode = Math.floor(100000 + Math.random() * 900000).toString();
        setVerificationCode(newCode);
    };

    useEffect(() => {
        setRegistrationNumber(profilee?.profileData?.[0]?.registerationNumber || 0);
    }, [profilee]);

    const handleReset = () => {
        setCategory("");
        setSelectedCardId("");
        setReason("");
        setCardCharges(null);
        setContactNo("");
        setEmail("");
        setVerificationCode('');
        setPaymentMode('');
        setReceiptDate('');
        setSelectedReceiptNumber('');
    };

    useEffect(() => {
        getCategoryData();
        getPaymentmode();
        getTableData();
    }, []);

    useEffect(() => {
        if (paymentMode === 'C' && receiptDate) {
            getReceiptsData(paymentMode);
        }
    }, [receiptDate]);

    const getTableData = async () => {
        try {
            setLoading(true);
            setError(null);

            const formfields = {
                "VId": registrationNumber
            };
            const credentialsJson = JSON.stringify(formfields);
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const { Data } = encryptData(credentialsJson, splitValue[1]);

            const response = await getStudentDuplicateDetails(Data);

            if (response.status === "success") {
                const apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setTableData(parsedData);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error occurred");
        } finally {
            setLoading(false);
        }
    };

    const getCategoryData = async () => {
        try {
            setLoading(true);
            setError(null);

            const formfields = { "VId": registrationNumber };
            const credentialsJson = JSON.stringify(formfields);
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const { Data } = encryptData(credentialsJson, splitValue[1]);

            const response = await getDuplicateCardCetegoryAction(Data);

            if (response.status === "success") {
                const apiData = response.ApiData;
                const ApiDatadec = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(ApiDatadec);
                setCategoryData(parsedData);
                const selectedCard = parsedData.find(
                    (item: any) => item.cardName.toLowerCase() == category.toLowerCase()
                );
                setCardCharges(selectedCard?.cardCharges || null);
            } else {
                setError(response.message || "Failed to fetch category data.");
                showSnackbar(response.message || "Failed to fetch category data.", 'error');
            }
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : "Unknown error occurred";
            setError(errorMsg);
            showSnackbar(errorMsg, 'error');
        } finally {
            setLoading(false);
        }
    };

    const getReasonData = async (selectedCategoryId: string | null) => {
        try {
            setLoading(true);
            setError(null);

            const formfields = {
                "VId": registrationNumber,
                "GeneralInputInteger": selectedCategoryId ? parseInt(selectedCategoryId) : 0
            };
            const credentialsJson = JSON.stringify(formfields);
            console.log("credentialsJson", credentialsJson);
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const { Data } = encryptData(credentialsJson, splitValue[1]);

            const response = await getReasonforApplication(Data);
            console.log("response", response);
            if (response.status === "success") {
                let apiData = response.ApiData;
                const ApiDatadec = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(ApiDatadec);
                setReasons(parsedData);
            } else {
                setError(response.message);
                showSnackbar(response.message, 'error');
            }
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : "Unknown error occurred";
            setError(errorMsg);
            showSnackbar(errorMsg, 'error');
        } finally {
            setLoading(false);
        }
    };

    const getPaymentmode = async () => {
        try {
            setLoading(true);
            setError(null);

            const formfields = { "VId": registrationNumber };
            const credentialsJson = JSON.stringify(formfields);
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const { Data } = encryptData(credentialsJson, splitValue[1]);

            const response = await getPaymentmodeData(Data);

            if (response.status === "success") {
                const apiData = response.ApiData;
                const ApiDatadec = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(ApiDatadec);
                setPaymentModes(parsedData);
            } else {
                setError(response.message);
                showSnackbar(response.message, 'error');
            }
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : "Unknown error occurred";
            setError(errorMsg);
            showSnackbar(errorMsg, 'error');
        } finally {
            setLoading(false);
        }
    };

    const getReceiptsData = async (paymentMode: string | null) => {
        if (paymentMode !== 'C') return;

        try {
            setLoading(true);
            setError(null);

            const formfields = {
                "VId": registrationNumber,
                "Date": receiptDate,
                "GeneralInputFloat": cardCharges ? parseInt(cardCharges) : 0
            };

            const credentialsJson = JSON.stringify(formfields);
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await getReceiptsForDuplicateCard(Data);

            if (response.status === "success") {
                const apiData = response.ApiData;
                const ApiDatadec = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(ApiDatadec);
                setReceiptNumber(Array.isArray(parsedData) ? parsedData : []);
            } else {
                setError(response.message);
                showSnackbar(response.message, 'error');
            }
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : "Unknown error occurred";
            setError(errorMsg);
            showSnackbar(errorMsg, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedCardId = e.target.value;
        setSelectedCardId(selectedCardId);

        const selectedCard = categoryData.find(
            (item) => item.id.toString() === selectedCardId
        );
        setCardCharges(selectedCard?.cardCharges || null);

        getReasonData(selectedCardId);
        console.log("selectedCardId", selectedCardId);
    };

    const handlePaymentModeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedMode = e.target.value;
        const validMode = paymentModes.find(mode => mode.type === selectedMode);

        if (validMode) {
            setPaymentMode(selectedMode);
        } else {
            console.warn(`Invalid payment mode selected: ${selectedMode}`);
            setPaymentMode("");
        }
    };

    const handleSubmit = async () => {
        try {
            setLoading(true);
            setError(null);

            if (userInputCode.trim() !== verificationCode) {
                const errorMsg = "Verification code does not match!";
                setError(errorMsg);
                showSnackbar(errorMsg, 'error');
                return;
            }

            if (!session?.user?.token || !registrationNumber) {
                const errorMsg = "Session token or registration number is missing";
                setError(errorMsg);
                showSnackbar(errorMsg, 'error');
                return;
            }

            const selectedCard = categoryData.find(
                (item) => item.id.toString() === selectedCardId
            );

            const selectedReason = reasons.find(
                (item) => item.reasonId.toString() === reason
            );

            if (!selectedCard || !selectedReason || !paymentMode || !contactNo || !email || !receiptDate || !selectedReceiptNumber || !cardCharges) {
                const errorMsg = "Please fill all required fields";
                setError(errorMsg);
                showSnackbar(errorMsg, 'error');
                return;
            }

            const formfields = {
                VId: registrationNumber,
                InputData: {
                    PaymentMode: paymentMode,
                    CardType: selectedCard.cardName,
                    Amount: cardCharges || "0",
                    Reason: selectedReason.reasonDescription,
                    MobileNo: contactNo,
                    ReceiptNo: selectedReceiptNumber,
                    ReceiptDate: receiptDate,
                    EmailId: email,
                    Case: paymentMode === "C" ? "InsertByCash" : "InsertOnline"
                }
            };

            const credentialsJson = JSON.stringify(formfields);
            let splitValue = String(session.user.token).split("NEXT2121ANG");
            if (splitValue.length < 2) {
                const errorMsg = "Invalid session token format";
                setError(errorMsg);
                showSnackbar(errorMsg, 'error');
                return;
            }

            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await getSaveDataForDuplicateCard(Data);

            if (response?.status === "success") {
                showSnackbar("Data saved successfully!", 'success');
                handleReset();
            } else {
                const errorMsg = response?.message || "Submission failed";
                setError(errorMsg);
                showSnackbar(errorMsg, 'error');
            }
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : "An unknown error occurred";
            setError(errorMsg);
            showSnackbar(errorMsg, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleOnlineSubmit = async () => {
        try {
            setLoading(true);
            setError(null);

            if (!session?.user?.token || !registrationNumber) {
                showSnackbar("Session token or registration number is missing", 'error');
                setLoading(false);
                return;
            }

            if (userInputCode.trim() !== verificationCode) {
                const errorMsg = "Verification code does not match!";
                setError(errorMsg);
                showSnackbar(errorMsg, 'error');
                return;
            }

            const selectedCard = categoryData.find(item => item.id.toString() === selectedCardId);
            const selectedReason = reasons.find(item => item.reasonId.toString() === reason);

            if (!selectedCard || !selectedReason || !paymentMode || !contactNo || !email || !cardCharges) {
                showSnackbar("Please fill all required fields", 'error');
                setLoading(false);
                return;
            }

            const formfields = {
                VId: registrationNumber,
                InputData: {
                    PaymentMode: paymentMode,
                    CardType: selectedCard.cardName,
                    Amount: cardCharges,
                    Reason: selectedReason.reasonDescription,
                    MobileNo: contactNo,
                    EmailId: email,
                    Case: "InsertOnline"
                }
            };

            const credentialsJson = JSON.stringify(formfields);
            const splitValue = String(session.user.token).split("NEXT2121ANG");

            if (splitValue.length < 2) {
                throw new Error("Invalid session token format");
            }

            const encryptedData = encryptData(credentialsJson, splitValue[1]);

            if (!encryptedData?.Data) {
                throw new Error("Encryption failed");
            }

            const response = await getSaveDataForDuplicateCard(encryptedData.Data);

            if (!response || response.status !== "success") {
                throw new Error(response?.message || "Payment failed");
            }

            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            const paymentId = parsedData?.[0]?.paymentId;

            if (!paymentId) {
                throw new Error("Payment ID not found");
            }

            const encryptedParams = {
                order: encryptData(paymentId, splitValue[1]).Data,
                name: encryptData(registrationNumber.toString(), splitValue[1]).Data,
                amount: encryptData(cardCharges, splitValue[1]).Data,
                type: encryptData("DuplicateCard", splitValue[1]).Data,
                email: encryptData(email, splitValue[1]).Data,
                mobile: encryptData(contactNo, splitValue[1]).Data,
                keyNote: encryptData(`${registrationNumber}|${cardCharges}|DuplicateCard`, splitValue[1]).Data,
                hashedValue: encryptData(`${paymentId}|${registrationNumber}|${cardCharges}|DuplicateCard`, splitValue[1]).Data
            };

            const paymentUrl = `https://payment.lpu.in/paytmrequesthash.aspx?` +
                `order=${encodeURIComponent(encryptedParams.order)}` +
                `&name=${encodeURIComponent(encryptedParams.name)}` +
                `&amount=${encodeURIComponent(encryptedParams.amount)}` +
                `&type=${encodeURIComponent(encryptedParams.type)}` +
                `&email=${encodeURIComponent(encryptedParams.email)}` +
                `&mobile=${encodeURIComponent(encryptedParams.mobile)}` +
                `&keyNote=${encodeURIComponent(encryptedParams.keyNote)}` +
                `&hashedValue=${encodeURIComponent(encryptedParams.hashedValue)}`;

            router.push(paymentUrl);
        } catch (err) {
            showSnackbar(err instanceof Error ? err.message : "Payment failed", 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ padding: 4, backgroundColor: '#f0f4f8' }}>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbar.severity}
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>

            {/* <Box
                sx={{
                    background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    color: "white",
                    textAlign: "center",
                    padding: "20px",
                    borderRadius: "8px 8px 0 0",
                }}
            >
                <Typography variant="h4" fontWeight="bold">
                    Apply For Duplicate Card
                </Typography>
            </Box> */}

            <Breadcrumb title={"Apply For Duplicate Card"} items={[{ to: "/dashboard", title: "Home" }]} />


            <Paper elevation={4} sx={{ padding: 4, borderRadius: 2, mt: 2 }}>
                <Typography variant="body2" sx={{ color: 'green', mb: 3 }}>
                    Note: In case of a damaged card, please return it to Manpower Access Facilitation Cell at Block-30-104.
                </Typography>

                <Grid container spacing={3}>
                    <Grid size={{ sm: 6, xs: 12 }} >
                        <TextField
                            label="Current Contact No"
                            type="tel"
                            fullWidth
                            value={contactNo}
                            onChange={(e) => {
                                const inputValue = e.target.value;
                                if (inputValue.length <= 10) {
                                    setContactNo(inputValue);
                                }
                            }}
                            inputProps={{ maxLength: 10 }}
                        />
                    </Grid>

                    <Grid size={{ sm: 6, xs: 12 }}>
                        <TextField
                            label="Email"
                            fullWidth
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </Grid>

                    <Grid size={{ xs: 6 }}>
                        <FormControl component="fieldset">
                            <FormLabel component="legend">Category</FormLabel>
                            <RadioGroup
                                row
                                value={selectedCardId}
                                onChange={handleCategoryChange}
                            >
                                {categoryData.map((item) => (
                                    <FormControlLabel
                                        key={item.id}
                                        value={item.id.toString()}
                                        control={<Radio />}
                                        label={`${item.cardName}`}
                                    />
                                ))}
                            </RadioGroup>
                        </FormControl>
                    </Grid>

                    <Grid size={{ xs: 6 }}>
                        <TextField
                            label="Amount"
                            type="number"
                            fullWidth
                            value={cardCharges || ""}
                            InputProps={{ readOnly: true }}
                        />
                    </Grid>

                    <Grid size={{ sm: 6, xs: 12 }}>
                        <Typography variant="subtitle1">Reason for Application</Typography>
                        <RadioGroup
                            row
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                        >
                            {reasons.map((item) => (
                                <FormControlLabel
                                    key={item.reasonId}
                                    value={item.reasonId.toString()}
                                    control={<Radio />}
                                    label={item.reasonDescription}
                                />
                            ))}
                        </RadioGroup>
                    </Grid>

                    <Grid size={{ sm: 6, xs: 12 }}>
                        <Typography variant="subtitle1">Payment Mode:</Typography>
                        <RadioGroup
                            row
                            value={paymentMode}
                            onChange={handlePaymentModeChange}
                        >
                            {paymentModes.map((item) => (
                                <FormControlLabel
                                    key={item.type}
                                    value={item.type}
                                    control={<Radio />}
                                    label={item.description}
                                />
                            ))}
                        </RadioGroup>
                    </Grid>

                    {paymentMode === 'C' && (
                        <>
                            <Grid size={{ xs: 6 }}>
                                <TextField
                                    label="Receipt Date"
                                    type="date"
                                    fullWidth
                                    value={receiptDate}
                                    onChange={(e) => setReceiptDate(e.target.value)}
                                    InputLabelProps={{ shrink: true }}
                                    inputProps={{ max: new Date().toISOString().split('T')[0] }}
                                />
                            </Grid>
                            <Grid size={{ xs: 6 }}>
                                <TextField
                                    label="Receipt No."
                                    select
                                    fullWidth
                                    value={selectedReceiptNumber}
                                    onChange={(e) => setSelectedReceiptNumber(e.target.value)}
                                    SelectProps={{ native: true }}
                                >
                                    <option value="">Select</option>
                                    {ReceiptNumber.map((mode) => (
                                        <option key={mode.receiptNumber} value={mode.receiptNumber}>
                                            {mode.referenceNumber}
                                        </option>
                                    ))}
                                </TextField>
                            </Grid>
                        </>
                    )}

                    <Grid size={{ xs: 12 }}>
                        <Typography variant="subtitle1" sx={{ mb: 1 }}>
                            Please enter the verification text
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Typography
                                variant="h6"
                                sx={{
                                    backgroundColor: '#e0e0e0',
                                    padding: 2,
                                    borderRadius: 1,
                                    fontWeight: 'bold',
                                    minWidth: '100px',
                                    textAlign: 'center'
                                }}
                            >
                                {verificationCode}
                            </Typography>

                            <Button variant="outlined" onClick={handleRefresh}>
                                Refresh
                            </Button>

                            <TextField
                                placeholder="Enter Code"
                                fullWidth
                                value={userInputCode}
                                onChange={(e) => setUserInputCode(e.target.value)}
                            />
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12 }} sx={{ display: 'flex', gap: 2 }}>
                        {paymentMode === 'P' && (
                            <Button
                                variant="contained"
                                sx={{
                                    backgroundColor: theme.palette.primary.main,
                                    color: 'white',
                                    flex: 1
                                }}
                                onClick={handleOnlineSubmit}
                            >
                                Payment Gateway
                            </Button>
                        )}

                        {paymentMode === "C" && (
                            <Button
                                variant="contained"
                                sx={{
                                    backgroundColor: theme.palette.primary.main,
                                    color: "white",
                                    flex: 1
                                }}
                                onClick={handleSubmit}
                            >
                                Submit
                            </Button>
                        )}

                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: theme.palette.primary.main,
                                color: 'white',
                                flex: 1
                            }}
                            onClick={handleReset}
                        >
                            Reset
                        </Button>
                    </Grid>
                </Grid>
            </Paper>

            <TableContainer component={Paper} sx={{ marginTop: 2 }} elevation={3}>
                <Table>
                    <TableHead>
                        <TableRow sx={{
                            background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
                        }}>
                            {['S.No.', 'Category', 'Applied On Date', 'Amount', 'Payment Mode', 'Receipt No.', 'Receipt Date', 'Payment Status', 'Card Issued Status'].map((header) => (
                                <TableCell key={header} align="center" sx={{ color: 'white', fontWeight: 'bold' }}>
                                    {header}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={9} align="center">Loading...</TableCell>
                            </TableRow>
                        ) : error ? (
                            <TableRow>
                                <TableCell colSpan={9} align="center" sx={{ color: 'red' }}>{error}</TableCell>
                            </TableRow>
                        ) : tableData.length > 0 ? (
                            tableData.map((row, index) => (
                                <TableRow key={index} hover>
                                    <TableCell align="center">{index + 1}</TableCell>
                                    <TableCell align="center">{row["Category"]}</TableCell>
                                    <TableCell align="center">{row["Applied On Date"]}</TableCell>
                                    <TableCell align="center">{row["Amount"]}</TableCell>
                                    <TableCell align="center">{row["Payment Mode"]}</TableCell>
                                    <TableCell align="center">{row["Receipt No."]}</TableCell>
                                    <TableCell align="center">{row["Receipt Date"]}</TableCell>
                                    <TableCell align="center">{row["Payment Status"]}</TableCell>
                                    <TableCell align="center">{row["Card Issued Status"]}</TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={9} align="center">No data available</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}
