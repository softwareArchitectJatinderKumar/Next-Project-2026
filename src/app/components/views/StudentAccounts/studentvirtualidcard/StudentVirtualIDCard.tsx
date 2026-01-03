'use client';
import React, { useState, useEffect, useRef, useCallback } from "react";
import { Box, Typography, Paper, Divider, Button, CircularProgress } from '@mui/material';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { useTheme } from '@mui/material/styles';
import { useDispatch } from "react-redux";
import { getStudentVirtualIDCardDetails } from "@/app/actions/StudentAccounts/studentvirtualidcardaction/getStudentVirtualIDCardDetails";
import { useSession } from "next-auth/react";
import { encryptData, decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { setProfileData } from "../../../../../store/profile/profileSlice";
import { getprofileAction } from "@/app/actions/headerAction/ProfileDetails/getprofileAction";
import { ProfileState } from "@/store/store";
import { useSelector } from "react-redux";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
export default function VirtualIDCard() {
    const { data: session } = useSession();
    const dispatch = useDispatch();
    const theme = useTheme();
    const [loading, setLoading] = useState<boolean>(false);
    const [profileData, setProfile] = useState<any[]>([]);
    const isDataFetched = useRef(false);
    const [error, setError] = useState<string | null>(null);
    const [registrationNumber, setRegistrationNumber] = useState<number | null>(null);
    const [studentIDImage, setStudentIDImage] = useState<string | null>(null);
    const [virtualIDData, setVirtualIDData] = useState<any>(null);
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any }[] };

    useEffect(() => {
        setRegistrationNumber(profilee?.profileData?.[0]?.registerationNumber || 0);
    }, [profilee]);

    const validateAndSetImage = useCallback((base64Data: string) => {
        const isValid = /^data:image\/\w+;base64,/.test(base64Data) ||
            /^[A-Za-z0-9+/]+={0,2}$/.test(base64Data);

        if (!isValid) {
            setError('Invalid image data format');
            return;
        }

        const testImage = new Image();
        testImage.src = base64Data.startsWith("data:image/") ? base64Data : `data:image/jpeg;base64,${base64Data}`;

        testImage.onload = () => {
            setStudentIDImage(testImage.src);
            setError(null);
        };
        testImage.onerror = () => {
            setError('Failed to load student ID image');
            setStudentIDImage(null);
        };
    }, []);

    const getStudentVirtualCardDetails = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            if (!registrationNumber) {
                console.warn("No registration number available.");
                return;
            }

            const formFields = { "VId": registrationNumber };
            const credentialsJson = JSON.stringify(formFields);
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");

            if (!splitValue[1]) {
                setError("Authentication error");
                return;
            }

            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await getStudentVirtualIDCardDetails(Data);

            if (response.status === "success" && response.ApiData) {
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);

                try {
                    const parsedData = JSON.parse(decryptedData);
                    console.log('parsedData', parsedData);


                    // Inside getStudentVirtualCardDetails:
                    if (parsedData.length > 0) {
                        setVirtualIDData(parsedData[0]); // Store all ID card data
                        if (parsedData[0]?.Snap) {
                            validateAndSetImage(parsedData[0].Snap);
                        }
                    } else {
                        setError("No student photo available");
                    }
                } catch (parseError) {
                    setError("Invalid data format received");
                }
            } else {
                setError(response.message || "API request failed");
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error");
        } finally {
            setLoading(false);
        }
    }, [registrationNumber, session?.user?.token, validateAndSetImage]);

    useEffect(() => {
        if (registrationNumber) {
            getStudentVirtualCardDetails();
        }
    }, [registrationNumber, getStudentVirtualCardDetails]);

    const handleDownloadPDF = async () => {
        const element = document.getElementById('virtual-id-card');
        if (!element) return;

        try {
            const canvas = await html2canvas(element, {
                scale: 3, // Increase scale for better resolution
                useCORS: true
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');

            const pdfWidth = pdf.internal.pageSize.getWidth(); // 210mm for A4
            const pdfHeight = pdf.internal.pageSize.getHeight(); // 297mm for A4

            const imgWidth = pdfWidth - 20; // Reduce margin
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
            pdf.save('VirtualIDCard.pdf');
        } catch (error) {
            console.error("Error generating PDF:", error);
            setError("Failed to generate PDF");
        }
    };

    return (
        <Box sx={{ padding: 2 }}>
            {/* <Box sx={{
                background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                color: "white",
                textAlign: "center",
                padding: "20px",
                borderRadius: "8px 8px 0 0",
            }}>
                <Typography variant="h4" fontWeight="bold">
                    VIRTUAL ID CARD
                </Typography>
            </Box> */}

            <Breadcrumb title={"Virtual ID Card"} items={[{to:"/dashboard",title:"Home"}]} />
            <Paper id="virtual-id-card">
                <Box
                    sx={{
                        p:4,
                        display: "flex",
                        justifyContent: "center", // Centers horizontally
                        alignItems: "center", // Centers vertically
                    }}
                >
                    <Paper
                        elevation={3}
                        sx={{
                            padding: 2,
                            position: "relative",
                            width: "500px",
                            backgroundImage: "url('/images/logos/lpu_background.jpg')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }}
                    >

                        {/* Main Content Section */}
                        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, mt: 6 }}>
                            {/* Student Photo Section */}
                            <Box>
                                {studentIDImage && (
                                    <img
                                        src={studentIDImage}
                                        alt="Student Photo"
                                        style={{
                                            width: "100px",
                                            height: "120px",
                                            objectFit: "cover",
                                            border: "2px solid black",
                                            borderRadius: "4px",
                                        }}
                                    />
                                )}
                            </Box>

                            {/* Student Details */}
                            <Box sx={{ flexGrow: 1 }}>
                                <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                                    Batch: {virtualIDData?.BatchYear || "N/A"}
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                                    {virtualIDData?.RegisterationNumber || "N/A"}
                                </Typography>
                                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                                    {virtualIDData?.Name || "N/A"}
                                </Typography>
                            </Box>
                        </Box>

                        {/* Address & Contact */}
                        <Box sx={{ mt: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                C/O: {virtualIDData?.Fathername || "N/A"}
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                {[
                                    virtualIDData?.HNo_Building,
                                    virtualIDData?.CityName,
                                    virtualIDData?.DistrictName,
                                    virtualIDData?.StateName,
                                ]
                                    .filter(Boolean)
                                    .join(", ") || "N/A"}
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: "bold", mt: 1 }}>
                                Resi No.: {virtualIDData?.Mobile || "N/A"}
                            </Typography>
                        </Box>

                        {/* Validity Section */}
                        <Box sx={{ mt: 2, textAlign: "center" }}>
                            <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                Valid upto: {virtualIDData?.validityupto || "N/A"}
                            </Typography>
                            <Typography variant="caption" sx={{ fontWeight: "bold" }}>
                                (if not withdrawn earlier)
                            </Typography>
                        </Box>
                    </Paper>
                </Box>
                <Box sx={{ p: 2 }}>
                    <Divider sx={{ my: 1 }} />
                    <Typography variant="body2">
                        Instructions :
                    </Typography>
                    <Box sx={{ marginTop: 2 }}>
                        <Typography variant="body2">* Entry to the campus for the students is strictly with the ID Card.</Typography>
                        <Typography variant="body2">* This is a virtual ID card and will be valid till the student is on the roles of the University.</Typography>
                        <Typography variant="body2">* This card is the property of the University.</Typography>
                    </Box>

                    <Divider sx={{ my: 1 }} />

                    <Typography variant="body2">
                        Lovely Professional University, Jalandhar -Delhi, G.T. Road, Phagwara, Punjab (India) - 144411.
                    </Typography>
                    <Typography variant="body2">Phone No: +91-1824-517000</Typography>
                    <Typography variant="body2">
                        Website: <a href="https://www.lpu.in" target="_blank" rel="noopener noreferrer">https://www.lpu.in</a>
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">*This is an electronically generated report, hence does not require a signature.</Typography>
                        {/* <Typography variant="body2">17 Mar 2025 10:16 AM</Typography> */}
                    </Box>
                </Box>
            </Paper>
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                <Button
                    variant="contained"
                    color="success"
                    size="small"
                    onClick={handleDownloadPDF}
                    disabled={!studentIDImage || !!error}
                >
                    <PictureAsPdfIcon fontSize="small" sx={{ mr: 1 }} />
                    Download as PDF
                </Button>
            </Box>
        </Box>
    );
}