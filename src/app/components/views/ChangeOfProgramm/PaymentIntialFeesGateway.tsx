"use client";

import { GetPaymentUrl } from "@/app/actions/changeOfProgramAction/ChangeOfProgramAction";
import React, { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { Box, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";

interface PaymentIntialFeesGatewayProps {
    LocalStoragekey: string;
    orderNumber?: string | number;
    feetype?: string;
    intialProcessingFees?: string | number;
}

const PaymentIntialFeesGateway: React.FC<PaymentIntialFeesGatewayProps> = ({
    LocalStoragekey,
    orderNumber,
    feetype,
    intialProcessingFees,
}) => {
    const { data: session } = useSession();
    const { profileData } = useSelector((state: ProfileState) => state.profile) as {
        profileData: {
            name?: string;
            studentMobile?: string;
            studentEmail?: string;
            registerationNumber: string
        }[];
    };



    const name = profileData?.[0]?.name || "";
    const email = profileData?.[0]?.studentEmail || "";
    const mobile = profileData?.[0]?.studentMobile || "";
    const registerationNumber = profileData?.[0]?.registerationNumber || "";
    const isDataFetched = useRef(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [OrderNumberLocalStorage, setOrderNumberLocalStorage] = useState("");
    const [initialFeeLocalStorage, setInitialFeeLocalStorage] = useState("");
    const [feestypeLocalStorage, setFeetypeLocalStorage] = useState("");

    useEffect(() => {
        if (typeof window === "undefined") return;

        try {
            const localData = sessionStorage.getItem(LocalStoragekey);
            let storedData: any = null;

            if (localData) {
                try {
                    storedData = JSON.parse(localData);
                } catch (err) {
                   
                }
            }

            setOrderNumberLocalStorage(String(orderNumber || storedData?.orderNumber || ""));
            setInitialFeeLocalStorage( String(intialProcessingFees || storedData?.intialProcessingFees || "") );
            setFeetypeLocalStorage(String(feetype || storedData?.feetype || ""));
        } catch (err) {
            
        }
    }, [orderNumber, intialProcessingFees, feetype, LocalStoragekey]);


    useEffect(() => {
        const token = session?.user?.token;
        if (isDataFetched.current) return;
        if (!token || !OrderNumberLocalStorage || !initialFeeLocalStorage || !feestypeLocalStorage) return;

        const fetchPaymentUrl = async () => {
            try {
                setLoading(true);

                const paymentData = {
                    orderNo: OrderNumberLocalStorage,
                    InitialFee: initialFeeLocalStorage,
                    feetype: feestypeLocalStorage,
                    registerationNumber,
                    name,
                    email,
                    mobile,
                    LocalStoragekey,
                };

                const response = await GetPaymentUrl(paymentData);

                if (response?.status === "success" && response?.ApiData?.paymentLink) {
                    await new Promise((res) => setTimeout(res, 1500));
                    window.location.href = response.ApiData.paymentLink;
                } else {
                    const msg =
                        response?.ApiData?.message || "Payment link not received.";
                    throw new Error(msg);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown error occurred");
            } finally {
                setLoading(false);
                isDataFetched.current = true;
            }
        };

        fetchPaymentUrl();
    }, [session?.user?.token, OrderNumberLocalStorage, initialFeeLocalStorage, feestypeLocalStorage]);


    if (loading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "50vh",
                    textAlign: "center",
                    background: "linear-gradient(180deg, #f9fafc 0%, #ffffff 100%)",
                    px: 3,
                    py: 6,
                    mt: 2
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        mt: 2,
                        mb: 2,
                        gap: 1,
                    }}
                >
                    {[0, 1, 2, 3].map((dot) => (
                        <Box
                            key={dot}
                            sx={{
                                width: 10,
                                height: 10,
                                borderRadius: "50%",
                                backgroundColor: "#1976d2",
                                animation: "bounce 1.2s infinite ease-in-out",
                                animationDelay: `${dot * 0.2}s`,
                                "@keyframes bounce": {
                                    "0%, 80%, 100%": { transform: "scale(0)" },
                                    "40%": { transform: "scale(1)" },
                                },
                            }}
                        />
                    ))}
                </Box>

                <Typography
                    variant="h6"
                    sx={{
                        mt: 1,
                        color: "text.primary",
                        fontWeight: 600,
                        fontSize: { xs: "1rem", sm: "1.25rem" },
                        lineHeight: 1.6,
                    }}
                >
                    Please wait — redirecting you to the secure payment gateway
                </Typography>

                <Typography
                    variant="body2"
                    sx={{
                        mt: 2,
                        color: "text.secondary",
                        fontSize: { xs: "0.9rem", sm: "1rem" },
                        maxWidth: 400,
                    }}
                >
                    Do not refresh or close this window while we securely connect you.
                </Typography>
            </Box>
        );
    }


    if (error) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Box textAlign="center" mt={10}>
                    <Typography color="error" variant="h6">
                        ❌ {error}
                    </Typography>
                    <Button
                        variant="contained"
                        sx={{ mt: 3 }}
                        onClick={() => {
                            isDataFetched.current = false;
                            setError(null);
                            setLoading(true);
                            window.location.reload();
                        }}
                    >
                        Retry
                    </Button>
                </Box>
            </motion.div>
        );
    }

    return null;
};

export default PaymentIntialFeesGateway;
