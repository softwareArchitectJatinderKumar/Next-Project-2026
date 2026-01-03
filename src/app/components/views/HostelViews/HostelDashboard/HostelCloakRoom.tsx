'use client';
import React, { useEffect, useRef, useState } from "react";
import {
    Box, Button, FormControl, InputLabel, MenuItem, Select, TextField, Typography, Paper,
    Table, TableHead, TableRow, TableCell, TableBody,
    Card,
    CardContent,
    IconButton,
    useTheme,
    Grid,
    Link
} from '@mui/material';

import { AppState } from "@/store/store";
import { useSelector } from "react-redux";

const HostelCloakRoom = () => {

    const customizer = useSelector((state: AppState) => state.customizer);
    const theme = useTheme();
    const borderColor = theme.palette.divider;



    return (
        <>
            <Card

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
                                Coming soon
                            </Typography>



                        </Box>


                    </Box>
                </CardContent>
            </Card>
        </>
    );



};

export default HostelCloakRoom;
