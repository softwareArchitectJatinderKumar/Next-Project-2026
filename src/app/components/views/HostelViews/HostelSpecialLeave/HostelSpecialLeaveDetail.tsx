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
import { getHostelSpecialLeaveDataAction } from "@/app/actions/Hostel/HostelSpecialLeave/HostelSpecialLeave";

const HostelSpecialLeaveDetail = () => {
    const [specialLeavdata, setspecialLeavdata] = useState<any[]>([]);
    const { data: session } = useSession();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const isDataFetched = useRef(false);

    useEffect(() => {

        const fetchHostelSpecialLeaveData = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await getprofileAction('');

                

                if (response.status === "success") {
                    const resultData = await getHostelSpecialLeaveDataAction();
                    console.log("API response:", resultData);

                    if (resultData?.status === "success" && resultData.ApiData) {


                        let apiData = resultData.ApiData;
                        let splitValue = String(session?.user?.token).split("NEXT2121ANG");

                        const decryptedData = decryptDataforResponse(resultData.ApiData, splitValue[1]);
                        const parsedData = JSON.parse(decryptedData);
                        setspecialLeavdata(parsedData);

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

        fetchHostelSpecialLeaveData();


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
                            <Typography variant="h4" color="primary.main" mb={1} gutterBottom>Hostel Special Leave Detail</Typography>
                            {/* Error Message */}
                            {error && <Typography color="error">{error}</Typography>}

                            {/* Results Table */}
                            {specialLeavdata.length > 0 ? (
                                <Paper>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>LeaveId</TableCell>
                                                <TableCell>RegNo</TableCell>
                                                <TableCell>LeaveType</TableCell>
                                                <TableCell>No of Days Leave Required</TableCell>
                                                <TableCell>Total No of Leave Approved</TableCell>
                                                <TableCell>Status</TableCell>
                                                <TableCell>Remarks</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {specialLeavdata.map((row, index) => (
                                                <TableRow key={index}>
                                                    <TableCell>{row.leaveId}</TableCell>
                                                    <TableCell>{row.regNo}</TableCell>
                                                    <TableCell>{row.leaveType}</TableCell>
                                                    <TableCell>{row.noofDaysLeaveRequired}</TableCell>
                                                    <TableCell>{row.totalNoofLeaveApproved}</TableCell>
                                                    <TableCell>{row.status}</TableCell>
                                                    <TableCell>{row.remarks}</TableCell>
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

export default HostelSpecialLeaveDetail;
