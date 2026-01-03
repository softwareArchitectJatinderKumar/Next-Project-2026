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

import { AppState, ProfileState } from "@/store/store";
import { useSelector } from "react-redux";
import theme from "@/utils/theme";
import { getHostelStudentInfo } from "@/app/actions/Hostel/HostelDashboard/HostelDashboard";


const HostelDetails = () => {
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any }[] };
    const [studentInfo, setStudentInfo] = useState<any[]>([]);
    const { data: session } = useSession();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const isDataFetched = useRef(false);
    const customizer = useSelector((state: AppState) => state.customizer);
    const borderColor = theme.palette.divider;

    useEffect(() => {

        const fetchstudentinfo = async () => {
            try {
                setLoading(true);
                setError(null);
                const resultData = await getHostelStudentInfo();

                debugger;

                if (resultData.status === "success") {
                    //const resultData = await getHostelStudentInfo();
                    //console.log("API response:", resultData);

                    if (resultData?.status === "success" && resultData.ApiData) {


                        let apiData = resultData.ApiData;
                        let splitValue = String(session?.user?.token).split("NEXT2121ANG");

                        const decryptedData = decryptDataforResponse(resultData.ApiData, splitValue[1]);
                        const parsedData = JSON.parse(decryptedData);
                        setStudentInfo(parsedData);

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

        fetchstudentinfo();


    }, []);

    console.log("reduxdata", profilee.profileData[0]?.registerationNumber);

    return (
        <>
            {loading ? (
                <Typography variant="h6">Loading...</Typography>
            ) : error ? (
                <Typography color="error">{error}</Typography>
            ) : (
                studentInfo.map((info, index) => (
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
                                        Student Hostel Information
                                    </Typography>
                                    <Typography variant="subtitle2"
                                        color="textSecondary"
                                        sx={{ fontWeight: "bold", mb: 0.5 }}>
                                        Name : {info?.name || "N/A"} ( {info?.vid || "N/A"} )
                                    </Typography>

                                    <Typography
                                        variant="subtitle2"
                                        color="textSecondary"
                                        sx={{ fontWeight: "bold", mb: 0.5 }}
                                    >
                                        Hostel : {info?.hostel || "N/A"} | Seater : {info?.seater || "N/A"} | Room No : {info?.roomNumber || "N/A"}

                                    </Typography>
                                    <Typography
                                        variant="subtitle2"
                                        color="textSecondary"
                                        sx={{ fontWeight: "bold", mb: 0.5 }}
                                    >
                                        Availing Food : {info?.food || "N/A"} | Meal Type : {info?.mealType || "N/A"}
                                    </Typography>
                                    <Typography
                                        variant="subtitle2"
                                        color="textSecondary"
                                        sx={{ fontWeight: "bold", mb: 0.5 }}
                                    >
                                        Food Type : {info?.foodType || "N/A"} | Mess : {info?.messName || "N/A"}
                                    </Typography>
                                    <Typography
                                        variant="subtitle2"
                                        color="textSecondary"
                                        sx={{ fontWeight: "bold", mb: 0.5 }}
                                    >
                                        Availing Laundry : {info?.laundry || "N/A"}  | Availing Gym : {info?.gym || "N/A"}
                                    </Typography>
                                    <Typography
                                        variant="subtitle2"
                                        color="textSecondary"
                                        sx={{
                                            fontWeight: "bold",
                                            wordBreak: "break-word",
                                            overflowWrap: "break-word",
                                            whiteSpace: "normal",
                                            mb: 2, // Adds spacing below this text
                                        }}
                                    >

                                    </Typography>
                                </Box>


                            </Box>
                        </CardContent>
                    </Card>
                ))
            )}
        </>
    );



};

export default HostelDetails;
