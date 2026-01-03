
"use client";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import React, { useEffect, useRef, useState } from 'react';
import {
    TableContainer,
    Table,
    TableRow,
    TableCell,
    TableBody,
    Typography,
    TableHead,
    Button,
    Box,
    Paper,
    useMediaQuery,
    Snackbar,
    Alert,
    IconButton,
    Card,
} from '@mui/material';
import BlankCard from "../../shared/BlankCard";
import { useSession } from "next-auth/react";
import { getbonafideAction } from "@/app/actions/BonnadeCertificateAction/getbonnadeCertificate";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getcountreportbonafideAction } from "@/app/actions/BonnadeCertificateAction/getcountofdownloadbonafide";
import { getdownlaodreportbonafideAction } from "@/app/actions/BonnadeCertificateAction/getdownloadreportofbanafide";
import { IconDownload } from "@tabler/icons-react";


const BCrumb = [
    { to: "/dashboard", title: "Home" , icon: "ic:baseline-home",},
    { title: "Bonadefide Certificates Download" },
];

export default function BonnadeCertificateRequest({ onDataFetched }: any) {
    const isMobile = useMediaQuery('(max-width:600px)');
    const { data: session } = useSession();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const isDataFetched = useRef(false);
    const [bonafide, setbonafide] = useState<any[]>([]);
    const [openAlert, setOpenAlert] = useState(false);
        const [downloadSuccess, setDownloadSuccess] = useState(false);
    const [limitExceeded, setLimitExceeded] = useState(false);
    const [errorSnackbar, setErrorSnackbar] = useState({
        open: false,
        message: ''
    });
    useEffect(() => {
        const bonafideData = async () => {
            if (isDataFetched.current) return;
            setLoading(true);
            try {
                setLoading(true);
                const response = await getbonafideAction();

                if (response.status === "success") {
                    let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                    const decryptedData = decryptDataforResponse(
                        response.ApiData,
                        splitValue[1]
                    );

                    const parsed = JSON.parse(decryptedData);

                    // console.log("Fetched Databonafide:", parsed);
                    setbonafide(parsed);


                    onDataFetched(parsed);
                } else {
                    setError(response.message);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown error occurred");
            } finally {
                setLoading(false);
                isDataFetched.current = true;
            }
        };

        bonafideData();
    }, [onDataFetched, session]);

 
    const Downlaod = async (Id: number, Vid: number, TermId: any, CourseCode: any) => {
        // console.log("i am", Vid, TermId, CourseCode, Id);
        const formfields = {
            "CertificateId": Id,
            "TermId": TermId.toString(),
            "CourseCode": CourseCode.toString()
        }
        if (!session || !session.user || !session.user.token) {
            throw new Error("Session or token is missing");
        }

        let splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);

        // Encrypt the data
        const { Data } = encryptData(credentialsJson, splitValue[1]);

        const response = await getcountreportbonafideAction(Data);
        let apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        const count = JSON.parse(decryptedData)
        // console.log("counterno ", count[0].PrintCount)
        // if(count[0].PrintCount===null || count[0].PrintCount===1 ||count[0].PrintCount===2)
        if (count[0].PrintCount < 50)
             {
            try {
                // console.log("Initiating PDF download...");

                // 1. Prepare report request
                const reportRequest = {
                    format: "PDF",
                    reportName: "ums/rdlbonafideonlinecdp",
                    parameters: [
                        { name: "VId", value: Vid.toString(), },
                        { name: "TermId", value: TermId.toString(), },
                        { name: "CourseCode", value: CourseCode.toString() }
                    ]
                };

                // 2. Validate session and token
                if (!session?.user?.token) {
                    throw new Error("Authentication required: No active session found");
                }

                const [_, encryptionKey] = session.user.token.split("NEXT2121ANG");
                if (!encryptionKey) {
                    throw new Error("Invalid token format - missing encryption key");
                }
                console.log("bonafide",reportRequest);

                // 3. Encrypt and send request
                const { Data } = encryptData(JSON.stringify(reportRequest), encryptionKey);
                const response = await getdownlaodreportbonafideAction(Data);
                // console.log("report", response)
                // 4. Validate response
                if (!response) {
                    throw new Error("No response received from the server");
                }

                if (response.status !== "success" || !response.ApiData) {
                    throw new Error(response.message || "Failed to generate PDF document");
                }

                // 5. Debug received data
                // console.log("Received base64 data length:", response.ApiData.length);
                // console.log("First 10 chars:", response.ApiData.substring(0, 10));

                // 6. Convert and validate PDF
                const binaryString = atob(response.ApiData);
                const bytes = new Uint8Array(binaryString.length);

                for (let i = 0; i < binaryString.length; i++) {
                    bytes[i] = binaryString.charCodeAt(i);
                }

                // Check PDF magic number (%PDF)
                if (bytes.length < 4 ||
                    bytes[0] !== 0x25 || // %
                    bytes[1] !== 0x50 || // P
                    bytes[2] !== 0x44 || // D
                    bytes[3] !== 0x46) { // F
                    console.error("Invalid PDF header bytes:", bytes.slice(0, 4));
                    throw new Error("Downloaded file is not a valid PDF document");
                }

                // 7. Create and trigger download
                const blob = new Blob([bytes], { type: "application/pdf" });
                const downloadUrl = URL.createObjectURL(blob);

                const link = document.createElement("a");
                link.href = downloadUrl;
                link.download = `bonafide_${new Date().toISOString().slice(0, 10)}.pdf`;
                link.style.display = "none";
                document.body.appendChild(link);
                link.click();

                // 8. Cleanup resources
                setTimeout(() => {
                    document.body.removeChild(link);
                    URL.revokeObjectURL(downloadUrl);
                }, 100);

                // alert("PDF download initiated successfully");
                setDownloadSuccess(true);

            } catch (error) {
                const errorMessage = error instanceof Error ? error.message : "Failed to download certificate";
                setError(errorMessage);
                setErrorSnackbar({
                    open: true,
                    message: errorMessage
                });

           
            }
        }
        else {

            setLimitExceeded(true);
            return 

        }


    }
        
    const handleCloseAlert = () => {
        setOpenAlert(false);
    };
    return (
        <>
            <Breadcrumb title="Bonadefide Certificates Download" items={BCrumb} titleIcon="clarity:certificate-solid"/>
            {bonafide.length>0 ? (
            <BlankCard>
                
                {isMobile ? (
                    // Mobile Card View
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2 }}>
                        
                        {bonafide.map((basic: any) => (
                            <Paper key={basic.Id} sx={{ p: 2 }}>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="subtitle2">VID:</Typography>
                                        <Typography>{basic.Vid}</Typography>
                                    </Box>

                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="subtitle2">TermId:</Typography>
                                        <Typography>{basic.TermId}</Typography>
                                    </Box>

                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="subtitle2">Course Code:</Typography>
                                        <Typography>{basic.CourseCode}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography variant="subtitle2">CourseName:</Typography>
                                        <Typography>{basic.CourseName}</Typography>
                                    </Box>
                                    <Button
                                        variant="contained"
                                        size="small"
                                        fullWidth
                                        sx={{ mt: 1 }}
                                        onClick={() => Downlaod(basic.Id, basic.Vid, basic.TermId, basic.CourseCode)}
                                    >
                                        Download
                                    </Button>
                                </Box>
                            </Paper>
                        ))}
                    
                    </Box>
                ) : (
                    // Desktop Table View
                    <TableContainer component={Paper} sx={{ maxHeight: 450, overflowY: 'auto' }}>
                        <Table stickyHeader aria-label="sticky table" sx={{ tableLayout: 'fixed' }}>
                            <TableHead>
                                <TableRow>
                                    {["VID", "TermId", , "CourseCode", "CourseName", "Download"].map((heading) => (
                                        <TableCell
                                            key={heading}
                                            sx={{
                                                backgroundColor: 'background.paper',
                                                fontWeight: 'bold',
                                            }}
                                        >
                                            <Typography variant="subtitle1">{heading}</Typography>
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {bonafide.map((basic) => (
                                    <TableRow key={basic.Id} hover>
                                        <TableCell sx={{ wordWrap: 'break-word' }}>
                                            <Typography>{basic.Vid}</Typography>
                                        </TableCell>
                                        <TableCell sx={{ wordWrap: 'break-word' }}>
                                            <Typography>{basic.TermId}</Typography>
                                        </TableCell>
                                        <TableCell sx={{ wordWrap: 'break-word' }}>
                                            <Typography>{basic.CourseCode}</Typography>
                                        </TableCell>
                                        <TableCell sx={{ wordWrap: 'break-word' }}>
                                            <Typography>{basic.CourseName}</Typography>
                                        </TableCell>
                                        <TableCell>
                                          

                                             <IconButton color="primary"   sx={{
                                                    py: 0.5,
                                                    fontSize: '0.75rem',
                                                    whiteSpace: 'nowrap'
                                                }}>
                                              <IconDownload width={22}   onClick={() => Downlaod(basic.Id, basic.Vid, basic.TermId, basic.CourseCode)} />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </BlankCard>
            ):(<Card>
            <Typography sx={{ textAlign: "center", mb: { lg: 10 }, mt: { lg: "20%" } }}>No Certificates Available</Typography>
            </Card>
            )}
             <Snackbar
                open={downloadSuccess}
                autoHideDuration={3000}
                onClose={() => setDownloadSuccess(false)}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert severity="success" sx={{ width: '100%' }} >
                    Certificate downloaded successfully!
                </Alert>
            </Snackbar>

            {/* Limit Exceeded Snackbar */}
            <Snackbar
                open={limitExceeded}
                autoHideDuration={3000}
                onClose={() => setLimitExceeded(false)}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert severity="warning" sx={{ width: '100%' }}>
                exceed max limit
                </Alert>
            </Snackbar>

            {/* Error Snackbar */}
            <Snackbar
                open={errorSnackbar.open}
                autoHideDuration={6000}
                onClose={() => setErrorSnackbar(prev => ({ ...prev, open: false }))}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert severity="error" sx={{ width: '100%' }} >
                    {errorSnackbar.message}
                </Alert>
            </Snackbar>
        </>
    );
}


