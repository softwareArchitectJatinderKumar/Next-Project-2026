'use client'
import { Card, Grid, Typography, Divider, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Paper, useTheme, Box, Button, Snackbar, Alert, TextField } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { decryptDataforResponse } from '@/app/api/services/auth/Encrptdecrpt';
import { useSession } from 'next-auth/react';
import { CheckEligibilty, GetCOPCourseDatas, GetFinalFeeOrderNos, GetStudentsCOPStatus, SaveInternationalFee } from "@/app/actions/changeOfProgramAction/ChangeOfProgramAction";
import Loader, { AppLoader } from "./Loader";
import PaymentIntialFeesGateway from "./PaymentIntialFeesGateway";
import FileUpload from "./FileUpload";
import {
    encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { ChangeOfProgramApplication, CourseData, FinalFeeReceiptParams, StudentStatus } from "./interfaces";


const ChangeofProgrammSecondPage = ({ indian, GetStudentDetailsData, isSuccessFinalFee }: any) => {
    const { data: session } = useSession();
    const theme = useTheme();
    const isDataFetched = useRef(false);
    const fileUploadRef = useRef<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [copStatus, setCopStatus] = useState<ChangeOfProgramApplication[] | null>();
    const [review, setReview] = useState("");
    const [getCOPCourseDatas, setGetCOPCourseDatas] = useState<CourseData[] | null>();
    const [finalFeesStatus, setFinalFeesStatus] = useState("");
    const [dataLoaded, setDataLoaded] = useState(false);
    const [eligibile, setEligible] = useState<StudentStatus[] | null>(null);
    const [orderNumber, setOrderNumber] = useState("");
    const [feetype, setFeesType] = useState("");
    const [intialProcessingFees, setIntialProcessingFees] = useState('');
    const [showPaymentGateway, setShowPaymentGateway] = useState(false);
    const [receipt, setReceipt] = useState('');

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "info",
    });

    // update
    const specialCase = Number(eligibile?.[0]?.isSpecialCase);
    const feeStatusSpecialCase = Number(eligibile?.[0]?.feestatusForSpecial);
    const checkIndian = indian?.trim().toLowerCase() === "india" || GetStudentDetailsData?.[0]?.countryName?.trim().toLowerCase() === "india";


    const copData = copStatus?.[0];
    const id = copData?.id;

    useEffect(() => {
        if (!session?.user) {
            sessionStorage.removeItem("cop_final_payment");
        }
        const isPageReload = () => {
            const navEntries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
            return navEntries[0]?.type === "reload";
        };

        const handleBeforeUnload = () => {
            if (document.visibilityState === "hidden" && !isPageReload()) {
                sessionStorage.removeItem("cop_final_payment");
            }
        };
        const handleVisibilityChange = () => {
            if (document.visibilityState === "hidden") {
                setTimeout(() => {
                    if (!isPageReload()) {
                        sessionStorage.removeItem("cop_final_payment");
                    }
                }, 100);
            }
        };

        window.addEventListener("beforeunload", handleBeforeUnload);
        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            window.removeEventListener("beforeunload", handleBeforeUnload);
            document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
    }, [session]);

    useEffect(() => {
        if (isDataFetched.current) return;

        const fetchData = async () => {
            try {
                setLoading(true);
                if (!session?.user?.token) throw new Error('Session or token missing');
                const splitValue = session.user.token.split('NEXT2121ANG');

                const [response, response2] = await Promise.allSettled([
                    GetStudentsCOPStatus(),
                    CheckEligibilty(),
                ]);

                if (response.status === 'fulfilled') {
                    const decrypted1 = decryptDataforResponse(response.value.ApiData, splitValue[1]);
                    const parsed1 = JSON.parse(decrypted1);
                    setCopStatus(parsed1);
                    setIntialProcessingFees(parsed1?.[0]?.finalFeeAmount);
                    setFinalFeesStatus(parsed1?.[0]?.finalFeeStatus);
                } else {
                    setCopStatus([]);
                }

                if (response2.status === 'fulfilled' && response2.value?.status === 'success') {
                    const decrypted = decryptDataforResponse(response2.value.ApiData, splitValue[1]);
                    const parsed = JSON.parse(decrypted);
                    setEligible(parsed);
                } else {
                    setEligible([]);
                }

                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error occurred');
            } finally {
                setLoading(false);
                isDataFetched.current = true;
                setDataLoaded(true);
            }
        };

        fetchData();
    }, [session?.user?.token]);

    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            try {
                setLoading(true);
                if (!session?.user?.token) throw new Error('Session or token missing');
                const splitValue = session.user.token.split('NEXT2121ANG');

                const response = await GetCOPCourseDatas(id);
                if (response?.status === 'success') {
                    const decrypted = decryptDataforResponse(response.ApiData, splitValue[1]);
                    const parsed = JSON.parse(decrypted);
                    setGetCOPCourseDatas(parsed);
                } else {
                    setGetCOPCourseDatas([]);
                }

                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error occurred');
            } finally {
                setLoading(false);
                isDataFetched.current = true;
            }
        };

        fetchData();
    }, [id, session]);

    useEffect(() => {
        if (copStatus && copStatus.length > 0) {
            const remarks = copStatus[0]?.daaAuthrorityRemarks?.replace(/^\"|\"$/g, "") || "—";
            setReview(remarks);
        }
    }, [copStatus]);

    useEffect(() => {
        if (dataLoaded && finalFeesStatus === "" && String(copStatus?.[0]?.daaVerification) !== "1") {
            setSnackbar({
                open: true,
                message: "DAA Verification is pending and your application is in process.",
                severity: "info",
            });
        }
    }, [dataLoaded, finalFeesStatus]);

    const data = [
        { label: "VID:", value: copData?.registerationNo || "-" },
        { label: "Name:", value: copData?.name || "-" },
        { label: "Pay Initial Fee:", value: specialCase === 1 && feeStatusSpecialCase == 0 ? "Paid as Special Case" : copData?.initialFeeAmount || "-" },
        { label: "Pay Final Fee:", value: specialCase === 1 && feeStatusSpecialCase === 0 ? "Paid as Special Case" : copData?.finalFeeAmount || "-" },
        { label: "Application ID:", value: copData?.applicationId || "-" },
        { label: "Current Program:", value: copData?.oldProgram || "-" },
        { label: "New Program:", value: copData?.newProgram || "-" },
        { label: "Application Status:", value: copData?.daastatus },
        {
            label: "Verification (Remarks):",
            value: String(copData?.daaVerification) === "1"
                ? "Verified"
                : String(copData?.daaVerification) === "0"
                    ? "Not Verified"
                    : "-"
        },
        {
            label: "Verification Remark Date:",
            value: copData?.daaEntryDate ? new Date(copData?.daaEntryDate).toLocaleDateString() : "-"
        },
        { label: "Fee Status of Processing Fee (₹):", value: copData?.feeStatus || "-" },
        { label: "Status of Final Fee:", value: specialCase === 1 && feeStatusSpecialCase == 0 ? "Paid as Special Case" : copData?.finalFeePaymentStatus || "-" },
        { label: "Cumulative Fee:", value: copData?.cumulativeFees || "-" },
    ];

    const canMakePayment =
        String(copStatus?.[0]?.daaVerification) === "1" &&
        Number(copStatus?.[0]?.isBLWAdded) === 1 &&
        String(copStatus?.[0]?.finalFeePaymentStatus).toLowerCase() === "pending";

    if (loading) {
        return (
            <Box sx={{ height: "40vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
                <AppLoader />
            </Box>
        );
    }

    if (error && !copStatus?.length) {
        return (
            <Card sx={{ p: 3, textAlign: 'center' }}>
                <Typography color="error">{error}</Typography>
            </Card>
        );
    }

    if (!copData && !loading) {
        return (
            <Card sx={{
                height: "80vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                p: 2,
                my: 3
            }}>
                <Typography variant="h6" color="text.secondary">
                    ⚠️ No data available for this application.
                </Typography>
            </Card>
        );
    }


    async function handleSubmit() {
        try {
            setLoading(true);
            if (!session?.user?.token) throw new Error("Session or token missing");
            const splitValue = session.user.token.split("NEXT2121ANG");

            const response2 = await GetFinalFeeOrderNos();
            if (response2?.status !== "success") {
                throw new Error("Failed to fetch payment details. Please try again later.");
            }

            const decrypted2 = decryptDataforResponse(response2.ApiData, splitValue[1]);
            const parsed2 = JSON.parse(decrypted2);

            const orderNoFromAPI = parsed2?.[0]?.orderNo || "";
            const feeTypeFromAPI = parsed2?.[0]?.feeType || "";

            if (!orderNoFromAPI) throw new Error("Order number not received from server. Please try again.");

            setOrderNumber(orderNoFromAPI);
            setFeesType(feeTypeFromAPI);

            sessionStorage.setItem(
                "cop_final_payment",
                JSON.stringify({
                    orderNumber: orderNoFromAPI,
                    intialProcessingFees,
                    feetype: feeTypeFromAPI,
                })
            );

            setShowPaymentGateway(true);
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error occurred");
        } finally {
            setLoading(false);
            isDataFetched.current = true;
        }
    }


    async function handleInternationSubmit() {
        try {
            const uploadedFileValue = await fileUploadRef.current?.uploadFile();
            if (!uploadedFileValue) throw new Error("Please upload receipt.");

            const finalData: FinalFeeReceiptParams = {
                FinalFeeReceiptPath: uploadedFileValue,
                FinalReceiptNo: receipt,
                Id: copData?.id,
            };

            if (!session?.user?.token) throw new Error("Session or token missing");
            setLoading(true);

            if (!session?.user?.token?.includes("NEXT2121ANG")) {
                throw new Error("Invalid session token format");
            }

            const splitValue = session.user.token.split("NEXT2121ANG");
            const dataToEncrypt = {
                routeKey: "cop.SaveInternationalFees",
                method: "Post",
                body: { ...finalData },
                IsFormData: false,
                IsQueryString: false,
            };

            const { Data: encryptedData } = encryptData(JSON.stringify(dataToEncrypt), splitValue[1]);
            const response = await SaveInternationalFee(encryptedData);

            if (response.status === 'success') {
                const decrypted = decryptDataforResponse(response?.ApiData, splitValue[1]);
                const parsed = JSON.parse(decrypted);
                const parsedData = parsed[0];

                setSnackbar({
                    open: true,
                    message: parsedData?.message,
                    severity: "success",
                });
            }

            setError(null);
            reset();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Upload failed");
            setSnackbar({
                open: true,
                message: err instanceof Error ? err.message : "Upload failed",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    }


    function reset() {
        setReceipt('');
        fileUploadRef.current?.reset();
    }

    return (
        <>{!showPaymentGateway && (
            <>
                <Snackbar
                    open={snackbar.open}
                    autoHideDuration={4000}
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    anchorOrigin={{ vertical: "top", horizontal: "center" }}
                >
                    <Alert
                        onClose={() => setSnackbar({ ...snackbar, open: false })}
                        severity={snackbar.severity as "success" | "error" | "warning" | "info"}
                        sx={{ width: "100%" }}
                    >
                        {snackbar.message}
                    </Alert>
                </Snackbar>

                < Card sx={{ my: 2, p: 3 }}>
                    {/* GuideLines */}
                    <Typography sx={{ fontSize: '.9rem', textAlign: 'center', my: 2, fontWeight: 700, color: theme.palette.primary.main }}>
                        You have Already Applied for the Change of Program.
                    </Typography>

                    {/* Details Section */}
                    <Grid container spacing={2}>
                        {data.map((item, idx) => (
                            <Grid
                                size={{ xs: 12, sm: 6 }}
                                key={idx}
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    p: 1.5,
                                    borderRadius: 1,
                                    boxShadow: "0 1px 4px rgba(0, 0, 0, 0.03)",
                                    flexDirection: { xs: "column", sm: "row" },
                                }}
                            >
                                <Typography fontWeight={600} sx={{ mb: { xs: 0.5, sm: 0 }, wordBreak: "break-word" }}>
                                    {item.label}
                                </Typography>
                                <Typography color="text.secondary" sx={{ wordBreak: "break-word", textAlign: { sm: 'center' } }}>
                                    {item.value}
                                </Typography>
                            </Grid>
                        ))}
                    </Grid>
                    {/* Review */}
                    <Grid
                        container
                        spacing={1.5}
                        alignItems="center"
                        sx={{

                            borderRadius: 1,
                            p: 2,
                            marginTop: '15px',
                            boxShadow: "0 1px 4px rgba(0, 0, 0, 0.03)",
                        }}
                        size={{ xs: 12, sm: 6 }}
                    >
                        <Grid size={{ xs: 12, sm: 4 }}>
                            <Typography
                                fontWeight="bold"
                                color="text.secondary"
                                sx={{
                                    fontSize: { xs: "14px", sm: "15px" },
                                    lineHeight: 1.4,
                                    paddingLeftL: "10px"

                                }}
                            >
                                Remarks:
                            </Typography>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 8 }}>
                            <Box
                                sx={{
                                    backgroundColor: "#fff",
                                    border: "1px solid rgba(57, 57, 57, 0.08)",
                                    borderRadius: 1.5,
                                    p: 1.5,
                                    minHeight: "80px",
                                    maxHeight: "210px",
                                    overflowY: "auto",
                                }}
                            >
                                <Typography
                                    variant="body2"
                                    sx={{
                                        whiteSpace: "pre-line",
                                        wordBreak: "break-word",
                                        color: "text.primary",
                                        lineHeight: 1.6,
                                    }}
                                >
                                    {review || "—"}
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                    <Divider sx={{ my: 3 }} />
                    {!checkIndian &&
                        (<Grid container spacing={3} sx={{ py: 1 }}>
                            <Grid size={{ xs: 12, sm: 6 }} container alignItems="center" sx={{ p: 1 }}>
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Typography fontWeight={700}>Final Fee Receipt No:</Typography>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 8 }}>
                                    <TextField fullWidth placeholder="Enter receipt no" value={receipt} onChange={(e) => setReceipt(e.target.value)} />
                                </Grid>
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }} container alignItems="center" sx={{ p: 1 }}>
                                <Typography fontWeight={700} sx={{ width: { xs: '100%', md: '40%' } }}>
                                    Upload Final Fee Receipt
                                </Typography>
                                <FileUpload ref={fileUploadRef} />
                            </Grid>
                        </Grid>)
                    }

                    {/* Table Section */}
                    <TableContainer
                        component={Paper}
                        sx={{ boxShadow: 1, maxHeight: 400, overflowX: "auto" }}
                    >
                        <Table stickyHeader>
                            <TableHead>
                                <TableRow>
                                    {["Course Type BL/Waiver", "Course Code"].map((head, idx) => (
                                        <TableCell
                                            key={idx}
                                            sx={{
                                                backgroundColor: "primary.main",
                                                color: "white",
                                                fontWeight: "bold",
                                                fontSize: "1rem",
                                                textAlign: "center",
                                            }}
                                        >
                                            {head}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {loading ? (
                                    <Loader />
                                ) : Array.isArray(getCOPCourseDatas) && getCOPCourseDatas.length > 0 ? (
                                    getCOPCourseDatas.map((item, idx) => (
                                        <TableRow
                                            key={idx}
                                            sx={{
                                                "&:nth-of-type(odd)": { backgroundColor: "action.hover" },
                                                "&:hover": { backgroundColor: "action.selected" },
                                            }}
                                        >
                                            <TableCell sx={{ textAlign: "center" }}>{item.courseType}</TableCell>
                                            <TableCell sx={{ textAlign: { xs: "start", sm: "center" } }}>
                                                {item.courseCode}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={2} align="center">
                                            <Typography color="text.secondary">No Data Found</Typography>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Button - Fees */}

                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        {specialCase === 1 && feeStatusSpecialCase == 0 ? (
                            null
                        ) : (
                            checkIndian ?
                                <Button
                                    type="submit"
                                    onClick={handleSubmit}
                                    variant="contained"
                                    disabled={!canMakePayment || isSuccessFinalFee}
                                    sx={{
                                        mt: 2,
                                        px: 4,
                                        py: 1,
                                        fontWeight: 600,
                                        borderRadius: 1,
                                        textTransform: 'none',
                                    }}
                                >
                                    Submit and Pay Final Fees
                                </Button>
                                : < Button
                                    type="submit"
                                    onClick={handleInternationSubmit}
                                    variant="contained"
                                    disabled={isSuccessFinalFee}
                                    sx={{
                                        mt: 2,
                                        px: 4,
                                        py: 1,
                                        fontWeight: 600,
                                        borderRadius: 1,
                                        textTransform: 'none',
                                    }}
                                >
                                    Submit
                                </Button>
                        )
                        }
                    </Box>
                </Card >
            </>
        )
        }
            {
                showPaymentGateway && (
                    <PaymentIntialFeesGateway
                        LocalStoragekey={'cop_final_payment'}
                        orderNumber={orderNumber}
                        feetype={feetype}
                        intialProcessingFees={intialProcessingFees} />
                )
            }
        </>

    );
};

export default ChangeofProgrammSecondPage;



