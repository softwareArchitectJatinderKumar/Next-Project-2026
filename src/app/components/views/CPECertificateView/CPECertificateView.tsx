'use client';
import React, { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Skeleton,
    Paper,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import { useSession } from 'next-auth/react';
import { CPECertificateViewAction } from '@/app/actions/CPECertificateAction/CPECertificateViewAction';
import { decryptDataforResponse } from '@/app/api/services/auth/Encrptdecrpt';

interface CPECertificate {
    id: number;
    fileName: string;
}

const CPECertificateView = () => {
    const [certificates, setCertificates] = useState<CPECertificate[]>([]);
    const [loading, setLoading] = useState(true);
    const { data: session } = useSession();

    const fetchCertificates = async () => {
        try {
            if (!session?.user?.token) return;
            const token = session.user.token;
            const splitValue = token.split("NEXT2121ANG");
            if (splitValue.length < 2) return;

            const response = await CPECertificateViewAction();

            if (response?.status === 'success' && response.ApiData) {
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData: CPECertificate[] = JSON.parse(decryptedData);
                setCertificates(parsedData);
            }
        } catch (error) {
            console.error('Error loading certificates:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {

        if (session?.user.token) {
            fetchCertificates();
        }
    }, [session]);

    const handleDownload = (fileName: string) => {
        const encoded = encodeURIComponent(fileName);
        window.open(
            `https://files.lpu.in/umsweb/StudentCPECertificate/StudentCertificate/${encoded}`,
            '_blank'
        );
    };

    // Skeleton rows for loading
    const SkeletonRows = () => (
        <>
            {Array.from({ length: 4 }).map((_, index) => (
                <TableRow key={index}>
                    <TableCell>
                        <Skeleton height={28} width="60%" />
                    </TableCell>
                    <TableCell align="center">
                        <Skeleton variant="circular" width={32} height={32} />
                    </TableCell>
                </TableRow>
            ))}
        </>
    );

    return (
        <Paper elevation={3} sx={{ p: 3, borderRadius: 3, overflow: "hidden" }}>

            <Table>
                <TableHead sx={{ background: "#f9fafb" }}>
                    <TableRow>
                        <TableCell sx={{ fontWeight: 600 }}>Certificate Name</TableCell>
                        <TableCell align="center" sx={{ fontWeight: 600 }}>Download</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {loading ? (
                        <SkeletonRows />
                    ) : certificates.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={2}>
                                <Typography textAlign="center" py={2} color="text.secondary">
                                    No certificates found.
                                </Typography>
                            </TableCell>
                        </TableRow>
                    ) : (
                        certificates.map((cert) => (
                            <TableRow key={cert.id} hover>
                                <TableCell>{cert.fileName}</TableCell>
                                <TableCell align="center">
                                    <Box
                                        onClick={() => handleDownload(cert.fileName)}
                                        sx={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: 1,
                                            cursor: "pointer",
                                            px: 2,
                                            py: 0.8,
                                            borderRadius: "50px",
                                            background: "linear-gradient(90deg, #6366F1, #8B5CF6)",
                                            color: "#fff",
                                            fontWeight: 600,
                                            fontSize: "0.85rem",
                                            transition: "all 0.25s ease",
                                            boxShadow: "0 3px 10px rgba(99, 102, 241, 0.3)",
                                            "&:hover": {
                                                transform: "translateY(-2px)",
                                                boxShadow: "0 6px 16px rgba(99, 102, 241, 0.45)",
                                                opacity: 0.95,
                                            },
                                        }}
                                    >
                                        <DownloadIcon sx={{ fontSize: 20, color: "white" }} />
                                        Download Certificate
                                    </Box>
                                </TableCell>

                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </Paper>
    );
};

export default CPECertificateView;
