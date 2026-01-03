'use client';
import React, { useEffect, useRef, useState } from "react";
import {
    Box, Button, FormControl, InputLabel, MenuItem, Select, TextField, Typography, Paper,
    Table, TableHead, TableRow, TableCell, TableBody,
    Card,
    CardContent
} from '@mui/material';

import { useSession } from 'next-auth/react';
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";

import { AppState } from "@/store/store";
import { useSelector } from "react-redux";
import theme from "@/utils/theme";
import { getHostelLeaveBalance } from "@/app/actions/Hostel/HostelDashboard/HostelDashboard";
import { getprofileAction } from "@/app/actions/headerAction/ProfileDetails/getprofileAction";

const HostelLeaveDetails = () => {

    const [leaveBalance, setLeaveBalance] = useState<any[]>([]);
    const { data: session } = useSession();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const isDataFetched = useRef(false);
    const customizer = useSelector((state: AppState) => state.customizer);
    const borderColor = theme.palette.divider;

    useEffect(() => {

        const fetchHostelLeaveBalance = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await getprofileAction('');

                 

                if (response.status === "success") {
                    const resultData = await getHostelLeaveBalance();
                    console.log("API response:", resultData);

                    if (resultData?.status === "success" && resultData.ApiData) {


                        let apiData = resultData.ApiData;
                        let splitValue = String(session?.user?.token).split("NEXT2121ANG");

                        const decryptedData = decryptDataforResponse(resultData.ApiData, splitValue[1]);
                        const parsedData = JSON.parse(decryptedData);
                        setLeaveBalance(parsedData);

                    } else {
                        setError(resultData?.message || "Failed to fetch data.");
                    }
                }

                // Pass formfields to API function

            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown error occurred");
            } finally {
                setLoading(false);
                isDataFetched.current = true;
            }
        };

        fetchHostelLeaveBalance();


    }, []);



    return (
        <>
            {loading ? (
                <Typography variant="h6">Loading...</Typography>
            ) : error ? (
                <Typography color="error">{error}</Typography>
            ) : (
                leaveBalance.map((info, index) => (
                    <Card
                        key={index}
                        sx={{
                            height: { xs: "323px", sm: "140px", lg: "200px" },
                            mt: { xs: 2, sm: 0 },
                            padding: 0,
                            border: !customizer.isCardShadow
                                ? `1px solid ${borderColor}`
                                : "none",
                            overflow: "unset",
                            // height: "auto",
                            // marginBottom: "20px", // Add spacing between multiple cards
                        }}
                        elevation={customizer.isCardShadow ? 9 : 0}
                        variant={!customizer.isCardShadow ? "outlined" : undefined}
                    >
                        <CardContent sx={{ position: "relative", p: 1.5 }}>
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    gap: 2, // Equal gap between Avatar, Profile Info, and Button
                                    width: "100%", // Ensures full width
                                    mt: 0.5,
                                    mb: 0.5,
                                    flexDirection: { xs: "column", sm: "row" }, // Stack items vertically on mobile (xs) and horizontally on larger screens (sm)
                                }}
                            >




                                {/* Left Side: Profile Information */}
                                <Box
                                    sx={{
                                        color: "#c6d1e9",
                                        cursor: "default",
                                        flex: 1,
                                        ml: { sm: 3, xs: 0 },
                                        textAlign: { xs: "center", sm: "left" },
                                        alignItems: { xs: "center", sm: "flex-start" },
                                    }}
                                >
                                    <Typography variant="h4" color="primary.main" mb={1}>
                                        Hostel Leave Details
                                    </Typography>
                                    <Typography variant="subtitle2"
                                        color="textSecondary" mb={1}>
                                        Night Leave detail
                                    </Typography>
                                    <Typography
                                        variant="subtitle2"
                                        color="textSecondary"
                                        sx={{ fontWeight: "bold", mb: 0.5 }}
                                    >
                                        Total :  {info?.total || "N/A"}
                                    </Typography>
                                    <Typography
                                        variant="subtitle2"
                                        color="textSecondary"
                                        sx={{ fontWeight: "bold", mb: 0.5 }}
                                    >
                                        Availed :  {info?.availed || "N/A"}
                                    </Typography>
                                    <Typography
                                        variant="subtitle2"
                                        color="textSecondary"
                                        sx={{ fontWeight: "bold", mb: 0.5 }}
                                    >
                                        Balance :  {info?.balance || "N/A"}
                                    </Typography>


                                </Box>

                                {/* Right Side: Button */}
                                <Button
                                    size="large"
                                    variant="text"
                                    color="primary"
                                    sx={{
                                        position: "absolute",
                                        bottom: 16, // Adjust as necessary for spacing
                                        right: 16, // Adjust as necessary for spacing
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    Apply Leave
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                ))
            )}
        </>
    );



};

export default HostelLeaveDetails;
