'use client';
import React, { useEffect, useRef, useState } from "react";
import {
    Box, Typography, Paper,
    Table, TableHead, TableRow, TableCell, TableBody,
    CardContent,
    Card
} from '@mui/material';

import { useSession } from 'next-auth/react';
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { getStudentHostelElectricityData } from "@/app/actions/Hostel/HostelDashboard/HostelDashboard";
import { getprofileAction } from "@/app/actions/headerAction/ProfileDetails/getprofileAction";


const HostelElectricityDetail = () => {
    const [electricityData, setElectricityData] = useState<any[]>([]);
    const { data: session } = useSession();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const isDataFetched = useRef(false);

    useEffect(() => {

        const fetchelectricitydata = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await getprofileAction('');

                

                if (response.status === "success") {
                    const resultData = await getStudentHostelElectricityData();
                    console.log("API response:", resultData);

                    if (resultData?.status === "success" && resultData.ApiData) {


                        let apiData = resultData.ApiData;
                        let splitValue = String(session?.user?.token).split("NEXT2121ANG");

                        const decryptedData = decryptDataforResponse(resultData.ApiData, splitValue[1]);
                        const parsedData = JSON.parse(decryptedData);
                        setElectricityData(parsedData);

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
        fetchelectricitydata();


    }, []);




    return (

        <>
            {loading ? (
                <Typography variant="h6">Loading...</Typography>
            ) : error ? (
                <Typography color="error">{error}</Typography>
            ) : (

                <Card>
                    <CardContent sx={{ position: "relative", p: 0 }}>
                        <Box sx={{ p: 1 }}>
                            <Typography variant="h4" color="primary.main" mb={1} gutterBottom>Electricity Detail</Typography>
                            {/* Error Message */}
                            {error && <Typography color="error">{error}</Typography>}

                            {/* Results Table */}
                            {electricityData.length > 0 ? (
                                <Paper>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Consumption Unit</TableCell>
                                                <TableCell>Entitle Free Unit</TableCell>
                                                <TableCell>Balance Free Unit</TableCell>
                                                <TableCell>Final Amount</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {electricityData.map((row, index) => (
                                                <TableRow key={index}>
                                                    <TableCell>{row.consumptionUnit}</TableCell>
                                                    <TableCell>{row.entitleFreeUnit}</TableCell>
                                                    <TableCell>{row.balanceFreeUnit}</TableCell>
                                                    <TableCell>{row.finalAmount}</TableCell>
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

            )}



        </>


    );
};

export default HostelElectricityDetail;
