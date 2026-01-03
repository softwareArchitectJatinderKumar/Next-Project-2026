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
import { AppState, ProfileState } from "@/store/store";
import { useSelector } from "react-redux";
import theme from "@/utils/theme";
import { getprofileAction } from "@/app/actions/headerAction/ProfileDetails/getprofileAction";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { getHostelLeaveSlip } from "@/app/actions/Hostel/HostelLeaveSlip/HostelLeaveSlip";
import Barcode from 'react-barcode';

const BCrumb = [
    { to: "/dashboard", title: "Home" },
    { title: "Hostel Leave Slip" }
];

const HostelLeaveSlip = () => {
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any }[] };
    const [HostelSlip, setHostelSlip] = useState<any[]>([]);
    const { data: session } = useSession();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const isDataFetched = useRef(false);
    const customizer = useSelector((state: AppState) => state.customizer);
    const borderColor = theme.palette.divider;

    useEffect(() => {

        const fetchHostelLeaveSlip = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await getprofileAction('');

                debugger;

                if (response.status === "success") {
                    const resultData = await getHostelLeaveSlip();
                    console.log("API response:", resultData);

                    if (resultData?.status === "success" && resultData.ApiData) {


                        let apiData = resultData.ApiData;
                        let splitValue = String(session?.user?.token).split("NEXT2121ANG");

                        const decryptedData = decryptDataforResponse(resultData.ApiData, splitValue[1]);
                        const parsedData = JSON.parse(decryptedData);
                        setHostelSlip(parsedData);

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

        fetchHostelLeaveSlip();


    }, []);



    return (
        <>
            <Breadcrumb title="Hostel Leave Slip" items={BCrumb} />

            {loading ? (
                <Typography variant="h6">Loading...</Typography>
            ) : error ? (
                <Typography color="error">{error}</Typography>
            ) : (
                HostelSlip.map((resMessage, index) => (
                    <Card
                        key={index}
                        sx={{
                            height: { xs: "auto", sm: "140px", lg: "480px" },
                            mt: { xs: 2, sm: 0 },
                            padding: 0,
                            border: !customizer.isCardShadow
                                ? `1px solid ${borderColor}`
                                : "none",
                            overflow: "unset",
                        }}
                        elevation={customizer.isCardShadow ? 9 : 0}
                        variant={!customizer.isCardShadow ? "outlined" : undefined}
                    >
                        <CardContent sx={{ position: "relative", p: 1.5, mb: 0 }}>
                            <Box
                                sx={{
                                    position: "relative",
                                    border: 1,
                                    borderColor: "gray",
                                    p: 2,
                                    borderRadius: 2,
                                    //backgroundColor: "#1e293b",
                                    width: "100%",
                                    maxWidth: "330px",
                                    margin: "10px auto",
                                }}
                            >
                                {/* Profile Picture in top-right corner */}
                                <Box
                                    component="img"
                                    src={`data:image/jpg;base64,${profilee.profileData[0]?.snap}`}
                                    alt="Profile Picture"
                                    sx={{
                                        width: 82,
                                        height: 82,
                                        objectFit: "cover",
                                        borderRadius: "10%",
                                        objectPosition: "center",
                                        border: "1px solid",
                                        position: "absolute",
                                        top: 18,
                                        right: 18,
                                        zIndex: 2,
                                    }}
                                />

                                {/* Profile Information */}
                                <Box
                                    sx={{
                                        mt: { xs: 12, sm: 10 }, // offset from top to make space for image
                                        color: "#c6d1e9",
                                        cursor: "default",
                                        textAlign: "left",
                                    }}
                                >

                                    {/* Leave Id with barcode */}
                                    {resMessage?.id && (
                                        <Box sx={{ mb: 2 }}>
                                            <Typography
                                                variant="subtitle2"
                                                color="textSecondary"
                                                sx={{ fontSize: "13px", fontWeight: "bold" }}
                                            >
                                                Leave Id: {resMessage.id}
                                            </Typography>
                                            <Barcode
                                                value={resMessage.id.toString()}
                                                height={40}
                                                width={1.2}
                                                fontSize={10}
                                                displayValue={false}
                                                background="transparent"
                                            />
                                        </Box>
                                    )}


                                    {[
                                        ["Leave Code", resMessage?.leaveCode],
                                        ["VID", profilee.profileData[0]?.registerationNumber],
                                        ["Name", resMessage?.name],
                                        ["Date Of Apply", resMessage?.dateOfApply],
                                        ["Date Of Leaving", resMessage?.dateOfLeaving],
                                        ["Date Of Return", resMessage?.dateOfReturn],
                                        ["CheckOut Time", resMessage?.checkOut],
                                        ["CheckIn Time", resMessage?.checkIn],
                                        ["Contact No", resMessage?.contactNo],
                                        ["Hostel", resMessage?.description],
                                        ["Room No", resMessage?.roomNumber],
                                    ].map(([label, value]) => (
                                        <Typography
                                            key={label}
                                            variant="subtitle2"
                                            color="textSecondary"
                                            sx={{ fontSize: "13px", fontWeight: "bold" }}
                                        >
                                            {label}: {value || "N/A"}
                                        </Typography>
                                    ))}
                                </Box>
                            </Box>
                        </CardContent>


                    </Card>

                ))
            )}


        </>
    );

};

export default HostelLeaveSlip;
