"use client";
import React, { useEffect, useRef, useState } from "react";
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Typography,
    Divider,
    Checkbox,
    FormControlLabel,
} from "@mui/material";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import ReplayIcon from "@mui/icons-material/Replay";
import PaymentIcon from "@mui/icons-material/Payment";
import {
    decryptDataforResponse,
    encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import { SavePayment } from "@/app/actions/changeOfProgramAction/ChangeOfProgramAction";
import PaymentStatusAnimation from "./PaymentAnimation";
import PaymentIntialFeesGateway from "../ChangeOfProgramm/PaymentIntialFeesGateway";
import ChangeofProgrammSecondPage from "../ChangeOfProgramm/ChangeofProgrammSecondPage";
import { Query } from "../ChangeOfProgramm/interfaces";



function PaymentSummaryCop() {
    const router = useRouter();
    const { data: session } = useSession();
    const searchParams = useSearchParams();

    const [params, setParams] = useState<Query>({
        id: null,
        status: null,
        transactionNo: null,
        hashedValue: null,
        LocalStoragekey: "",
    });
    const [paymentStatus, setPaymentStatus] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [retryPayment, setRetryPayment] = useState(false);
    const [continueClicked, setContinueClicked] = useState(false);
    const [showPaymentGateway, setShowPaymentGateway] = useState(false);
    const [selectProgram, setSelectProgram] = useState("");
    const [reason, setReason] = useState("");
    const [termAndConditions, setTermAndConditions] = useState(false);
    const [orderNoFromSession, setOrderNoFromSession] = useState("");


    useEffect(() => {
        const query: Query = {
            id: searchParams.get("?id"),
            status: searchParams.get("status"),
            transactionNo: searchParams.get("transactionNo"),
            hashedValue: searchParams.get("hashedValue"),
            LocalStoragekey: searchParams.get("paymentType") || "",
        };
        setParams(query);
    }, [searchParams]);

    const { id, status, transactionNo, hashedValue, LocalStoragekey } = params;


    const restoreSessionData = () => {
        if (!LocalStoragekey) return;
        try {
            const stored = sessionStorage.getItem(LocalStoragekey);
            if (!stored) return;
            const parsed = JSON.parse(stored);
            setSelectProgram(parsed?.selectProgram || "");
            setReason(parsed?.reason || parsed?.otherReason || "");
        } catch (err) {
           
        }
    };

    useEffect(() => {
        restoreSessionData();
    }, [LocalStoragekey, retryPayment]);


    useEffect(() => {
        if (typeof window === "undefined" || !LocalStoragekey) return;

        try {
            const raw = sessionStorage.getItem(LocalStoragekey);
            const parsed = raw ? JSON.parse(raw) : {};
            setOrderNoFromSession(parsed?.orderNumber || "");
        } catch (err) {
           
        }
    }, [LocalStoragekey]);

    useEffect(() => {
        const fetchPaymentStatus = async () => {
            if (!id || !status || !transactionNo || !hashedValue || !orderNoFromSession || !session?.user?.token) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);
                setPaymentStatus(null); 

                const SavePaymentsData = { id, status, transactionNo, hashedValue };
                const dataToEncrypt = {
                    routeKey: "cop.SavePayments",
                    method: "Post",
                    body: { ...SavePaymentsData, OrderNo: orderNoFromSession },
                    IsFormData: false,
                    IsQueryString: false,
                };

                const tokenParts = session.user.token.split("NEXT2121ANG");
                if (tokenParts.length < 2) throw new Error("Invalid token format");

                const { Data: encryptedData } = encryptData(
                    JSON.stringify(dataToEncrypt),
                    tokenParts[1]
                );
                const response = await SavePayment(encryptedData);
              
                if (response?.status === "success" && response.ApiData) {
                    const decrypted = decryptDataforResponse(response.ApiData, tokenParts[1]);
                    const parsed = JSON.parse(decrypted);
                    const msg = parsed?.[0]?.message?.toLowerCase() || "";
                  
                    if (msg.includes("success")) {
                        setPaymentStatus("success");
                    } else if (msg.includes("failure")) {
                        setPaymentStatus("failure");
                    } else {
                        setPaymentStatus("unknown");
                    }
                } else {
                    throw new Error(response?.message || "Unexpected backend error");
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown error occurred");
            } finally {
                setLoading(false);
            }
        };

        fetchPaymentStatus();
    }, [session?.user?.token, id, status, transactionNo, hashedValue, orderNoFromSession]);



    useEffect(() => {
        if (LocalStoragekey === "cop_inital_payment" && continueClicked) {
            router.replace("/dashboard/academic/cop");
        }
    }, [LocalStoragekey, continueClicked, router]);

    useEffect(() => {
        if (paymentStatus === "success") {
            sessionStorage.removeItem(LocalStoragekey)
        }
    }, [paymentStatus])

    if (loading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "70vh",
                }}
            >
                <CircularProgress />
                <Typography sx={{ mt: 2 }} color="text.secondary">
                    Processing your payment, please wait...
                </Typography>
            </Box>
        );
    }


    if (error) {
        return (
            <Box textAlign="center" sx={{ mt: 4 }}>
                <Typography color="error">Error: {error}</Typography>
                <Button
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={() => {
                        setError(null);
                        setRetryPayment((prev) => !prev);
                    }}
                >
                    Retry
                </Button>
            </Box>
        );
    }


    if (paymentStatus === "success" && !continueClicked) {
        return (
            <Card
                sx={{
                    mt: 4,
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                }}
            >
                <PaymentStatusAnimation status="success" />

                {LocalStoragekey === "cop_inital_payment" && (
                    <Button
                        variant="contained"
                        color="primary"
                        sx={{ mt: 4 }}
                        onClick={() => setContinueClicked(true)}
                    >
                        Continue
                    </Button>
                )}
            </Card>
        );
    }

    if (continueClicked) {
        return <ChangeofProgrammSecondPage />;
    }

    if (showPaymentGateway) {
        return <PaymentIntialFeesGateway LocalStoragekey={LocalStoragekey} />;
    }

    if (!paymentStatus || paymentStatus === "failure" || retryPayment) {
        return (
            <Card
                sx={{
                    mt: 6,
                    p: 4,
                    maxWidth: 500,
                    mx: "auto",
                    borderRadius: 4,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                    background: "linear-gradient(135deg, #f9fafb 0%, #ffffff 100%)",
                }}
            >
                <Box textAlign="center" mb={2}>
                    <ReplayIcon fontSize="large" color="primary" />
                    <Typography
                        variant="h5"
                        sx={{ mt: 2, fontWeight: 700, color: "primary.main" }}
                    >
                        Change of Program
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        {LocalStoragekey === "cop_inital_payment"
                            ? "Please review your details and retry payment to continue."
                            : "Retry payment to continue."}
                    </Typography>
                </Box>

                {LocalStoragekey === "cop_inital_payment" && (
                    <>
                        <Divider sx={{ my: 3 }} />
                        <Box sx={{ mb: 2 }}>
                            <Typography variant="subtitle2" color="text.secondary">
                                Selected Program:
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                {selectProgram || "—"}
                            </Typography>
                        </Box>
                        <Box sx={{ mb: 2 }}>
                            <Typography variant="subtitle2" color="text.secondary">
                                Reason for Change:
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                {reason || "—"}
                            </Typography>
                        </Box>
                    </>
                )}

                <FormControlLabel
                    control={
                        <Checkbox
                            checked={termAndConditions}
                            onChange={(e) => setTermAndConditions(e.target.checked)}
                            color="primary"
                        />
                    }
                    label={
                        <Typography variant="body2" color="text.secondary">
                            I confirm that I have reviewed my program details and wish to
                            proceed with payment.
                        </Typography>
                    }
                    sx={{ mb: 3 }}
                />

                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    size="large"
                    onClick={() => setShowPaymentGateway(true)}
                    disabled={!termAndConditions}
                    startIcon={<PaymentIcon />}
                    sx={{
                        py: 1.2,
                        fontWeight: 600,
                        borderRadius: 2,
                        textTransform: "none",
                    }}
                >
                    Proceed to Payment
                </Button>
            </Card>
        );
    }

    return null;
}

export default PaymentSummaryCop;
