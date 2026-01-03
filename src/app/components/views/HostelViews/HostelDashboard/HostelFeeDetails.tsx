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
import { getprofileAction } from "@/app/actions/headerAction/ProfileDetails/getprofileAction";
import { getHostelFeeDetails } from "@/app/actions/Hostel/HostelDashboard/HostelDashboard";

const HostelFeeDetails = () => {
    const [hostelfeeData, sethostelfeeData] = useState<any[]>([]);
    const { data: session } = useSession();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const isDataFetched = useRef(false);

    useEffect(() => {

        const fetchHostelFeeDetails = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await getprofileAction('');

                debugger;

                if (response.status === "success") {
                    const resultData = await getHostelFeeDetails();
                    console.log("API response:", resultData);

                    if (resultData?.status === "success" && resultData.ApiData) {


                        let apiData = resultData.ApiData;
                        let splitValue = String(session?.user?.token).split("NEXT2121ANG");

                        const decryptedData = decryptDataforResponse(resultData.ApiData, splitValue[1]);
                        const parsedData = JSON.parse(decryptedData);
                        sethostelfeeData(parsedData);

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
        fetchHostelFeeDetails();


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
                            <Typography variant="h4" color="primary.main" mb={1} gutterBottom>Hostel Fee Detail</Typography>
                            {/* Error Message */}
                            {error && <Typography color="error">{error}</Typography>}

                            {/* Results Table */}
                            {hostelfeeData.length > 0 ? (
                                <Paper>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Fee Type</TableCell>
                                                <TableCell>Due Amount</TableCell>
                                                <TableCell>Paid Amount</TableCell>
                                                <TableCell>Balance Amount</TableCell>
                                                <TableCell>Fee Extension Date</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {hostelfeeData.map((row, index) => (
                                                <TableRow key={index}>
                                                    <TableCell>{row.feeHead}</TableCell>
                                                    <TableCell>{row.dueAmount}</TableCell>
                                                    <TableCell>{row.paidAmount}</TableCell>
                                                    <TableCell>{row.balanceAmount}</TableCell>
                                                    <TableCell>{row.feeExtensionDate}</TableCell>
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

export default HostelFeeDetails;
