'use client';
import React, { useEffect, useRef, useState } from "react";
import {
    Box, Button, FormControl, InputLabel, MenuItem, Select, TextField, Typography, Paper,
    Table, TableHead, TableRow, TableCell, TableBody,
    Card,
    CardContent,
    Grid,
    Container
} from '@mui/material';

import { useSession } from 'next-auth/react';
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";

import { AppState } from "@/store/store";
import { useSelector } from "react-redux";
import theme from "@/utils/theme";
import { getprofileAction } from "@/app/actions/headerAction/ProfileDetails/getprofileAction";
import { getReportingSlipMessage } from "@/app/actions/Hostel/ResidentialSlip/ResidentialSlip";
import AcademicDetails from "./AcademicDetails";
import HostelDetails from "../HostelDashboard/HostelDetails";
import HostelFeeDetails from "../HostelDashboard/HostelFeeDetails";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";


const BCrumb = [
    { to: "/dashboard", title: "Home" },
    { title: "Residential Slip" }
];

const ResidentialSlipMessage = () => {

    const [ResidentialSlip, setResidentialSlip] = useState<any[]>([]);
    const { data: session } = useSession();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const isDataFetched = useRef(false);
    const customizer = useSelector((state: AppState) => state.customizer);
    const borderColor = theme.palette.divider;

    useEffect(() => {

        const fetchResidentialSlipMessage = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await getprofileAction('');

               

                if (response.status === "success") {
                    const resultData = await getReportingSlipMessage();
                    console.log("API response:", resultData);

                    if (resultData?.status === "success" && resultData.ApiData) {


                        let apiData = resultData.ApiData;
                        let splitValue = String(session?.user?.token).split("NEXT2121ANG");

                        const decryptedData = decryptDataforResponse(resultData.ApiData, splitValue[1]);
                        const parsedData = JSON.parse(decryptedData);
                        setResidentialSlip(parsedData);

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

        fetchResidentialSlipMessage();


    }, []);



    return (
        <>
            <Breadcrumb title="Residential Slip" items={BCrumb} />


            {loading ? (
                <Typography variant="h6">Loading...</Typography>
            ) : error ? (
                <Typography color="error">{error}</Typography>
            ) : (
                ResidentialSlip.map((resMessage, index) => (
                    <Card
                        key={index}
                        sx={{
                            height: { xs: "323px", sm: "140px", lg: "100px" },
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
                        <CardContent sx={{ position: "relative", p: 1.5, mb: 8 }}>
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
                                <Typography
                                    variant="subtitle2"
                                    color="textSecondary"
                                    align="right"
                                    sx={{ fontWeight: "bold", mb: 0.5 }}
                                >
                                    {/* {resMessage?.category || "N/A"} */}
                                    Serial No : {resMessage?.slipNo || "N/A"}

                                </Typography>
                            </Box>
                        </CardContent>



                        {/* Conditionally render Grid items based on resMessage?.isPrint */}
                        {resMessage?.isPrint && (
                            <>

                                <Grid container spacing={3}>
                                    {/* first row */}


                                    <Grid size={{ xs: 12, lg: 6 }} >
                                        <AcademicDetails />
                                    </Grid>
                                    <Grid size={{ xs: 12, lg: 6 }} >
                                        <HostelDetails />
                                    </Grid>



                                    {/* first row */}
                                    <Grid size={{ xs: 12, lg: 12 }} >
                                        <HostelFeeDetails />
                                    </Grid>

                                </Grid>





                            </>
                        )}

                    </Card>
                ))
            )}


        </>
    );



};

export default ResidentialSlipMessage;
