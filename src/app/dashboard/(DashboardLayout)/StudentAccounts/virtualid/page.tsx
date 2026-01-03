'use client';
import React, { useState, useEffect, useRef, useCallback } from "react";
import { Box, Typography, Paper, Divider, Button, CircularProgress, lighten, List, ListItem, ListItemText, Avatar } from '@mui/material';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { useTheme } from '@mui/material/styles';
import { useDispatch } from "react-redux";
// import { getStudentVirtualIDCardDetails } from "@/app/actions/StudentVirtualIDCardAction/getStudentVirtualIDCardDetails";
// import { useSession } from "next-auth/react";
// import { encryptData, decryptDataforResponse } from "@/app/api/services/auth/EncryptDecrypt";
// import { setProfileData } from "../../../../store/profile/profileSlice";
// import { getprofileAction } from "@/app/actions/headerAction/ProfileDetails/getprofileAction";
// import { ProfileState } from "@/store/store";
import { useSelector } from "react-redux";
import { grey, orange } from "@mui/material/colors";
import { AvTimer } from "@mui/icons-material";
export default function VirtualIDCard() {
    // const { data: session } = useSession();
    const dispatch = useDispatch();
    const theme = useTheme();
    const [loading, setLoading] = useState<boolean>(false);
    const [profileData, setProfile] = useState<any[]>([]);
    const isDataFetched = useRef(false);
    const [error, setError] = useState<string | null>(null);
    const [registrationNumber, setRegistrationNumber] = useState<number | null>(null);
    const [studentIDImage, setStudentIDImage] = useState<string | null>(null);
    const [virtualIDData, setVirtualIDData] = useState<any>({ fatherName: "Mahesh Prasad", HNo_Building: 'Bhirkhi', CityName: "Phagwara", DistrictName: "Kapurthala", StateName: "Punjab" });
    // const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any }[] };

    // useEffect(() => {
    //     setRegistrationNumber(profilee?.profileData?.[0]?.registerationNumber || 0);
    // }, [profilee]);

    const validateAndSetImage = useCallback((base64Data: string) => {
        const isValid = /^data:image\/\w+;base64,/.test(base64Data) ||
            /^[A-Za-z0-9+/]+={0,2}$/.test(base64Data);

        if (!isValid) {
            setError('Invalid image data format');
            return;
        }

        const testImage = new Image();
        // testImage.src = base64Data.startsWith("data:image/") ? base64Data : data:image/jpeg;base64,${base64Data};

        testImage.onload = () => {
            setStudentIDImage(testImage.src);
            setError(null);
        };
        testImage.onerror = () => {
            setError('Failed to load student ID image');
            setStudentIDImage(null);
        };
    }, []);

    // const getStudentVirtualCardDetails = useCallback(async () => {
    //     try {
    //         setLoading(true);
    //         setError(null);

    //         if (!registrationNumber) {
    //             console.warn("No registration number available.");
    //             return;
    //         }

    //         const formFields = { "VId": registrationNumber };
    //         const credentialsJson = JSON.stringify(formFields);
    //         const splitValue = String(session?.user?.token).split("NEXT2121ANG");

    //         if (!splitValue[1]) {
    //             setError("Authentication error");
    //             return;
    //         }

    //         const { Data } = encryptData(credentialsJson, splitValue[1]);
    //         const response = await getStudentVirtualIDCardDetails(Data);

    //         if (response.status === "success" && response.ApiData) {
    //             const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);

    //             try {
    //                 const parsedData = JSON.parse(decryptedData);
    //                 console.log('parsedData', parsedData);


    //                 // Inside getStudentVirtualCardDetails:
    //                 if (parsedData.length > 0) {
    //                     setVirtualIDData(parsedData[0]); // Store all ID card data
    //                     if (parsedData[0]?.Snap) {
    //                         validateAndSetImage(parsedData[0].Snap);
    //                     }
    //                 } else {
    //                     setError("No student photo available");
    //                 }
    //             } catch (parseError) {
    //                 setError("Invalid data format received");
    //             }
    //         } else {
    //             setError(response.message || "API request failed");
    //         }
    //     } catch (err) {
    //         setError(err instanceof Error ? err.message : "Unknown error");
    //     } finally {
    //         setLoading(false);
    //     }
    // }, [registrationNumber, session?.user?.token, validateAndSetImage]);

    // useEffect(() => {
    //     if (registrationNumber) {
    //         getStudentVirtualCardDetails();
    //     }
    // }, [registrationNumber, getStudentVirtualCardDetails]);

    const handleDownloadPDF = async () => {
        const element = document.getElementById('virtual-id-card');
        if (!element) return;

        try {
            const canvas = await html2canvas(element, {
                scale: 3, // Increase scale for better resolution
                useCORS: true,
                onclone: (clonedDoc) => {
                    const el = clonedDoc.getElementById('virtual-id-card');
                    if (el) {
                        el.style.width = '1300px';
                    }
                }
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
            <Box sx={{
                // background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundColor: (theme.palette.background.paper),
                color: theme.palette.text.primary,
                textAlign: "center",
                padding: "20px",
                borderRadius: "8px 8px 0 8px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: { xs: 1.5, sm: 3 },

            }}>
                <Typography variant="h3" fontWeight="bold" letterSpacing={{ sm: 1 }} fontSize={{ xs: 15, sm: 27 }}>
                    VIRTUAL ID CARD
                </Typography>
                <Button
                    variant="contained"

                    sx={{
                        backgroundColor: theme.palette.primary.main,
                        color: theme.palette.common.white,
                        "&:hover": {
                            backgroundColor: lighten(theme.palette.primary.main, 0.2),
                        },
                        width: { xs: "48%", sm: "auto" },
                        height: { xs: "30px", sm: 'auto' },
                        fontSize: { xs: 10, sm: "auto" },
                    }}
                    size="small"
                    onClick={handleDownloadPDF}
                // disabled={!studentIDImage || !!error}
                >
                    <PictureAsPdfIcon fontSize="small" sx={{ mr: 1 }} />
                    Download as PDF
                </Button>
            </Box>
            <Paper id="virtual-id-card" elevation={0} sx={{
                display: 'flex', flexWrap: 'wrap', backgroundColor: (theme.palette.background.paper),
                color: theme.palette.text.primary, borderRadius: 0,
            }}>
                <Box
                    sx={{

                        display: "flex",
                        justifyContent: "center", // Centers horizontally
                        alignItems: "center", // Centers vertically
                        p: { sm: 3, xs: 1 },
                        backgroundColor: theme.palette.background.default,
                        borderTopLeftRadius: 0,
                        borderBottomLeftRadius: 0,
                        borderTopRightRadius: { sm: 20, xs: 0 },
                        borderBottomRightRadius: { sm: 20, xs: 0 },
                        width: { md: "50%", xs: "100%" },

                    }}
                >
                    <Paper
                        elevation={4}
                        sx={{
                            gap: 3,
                            padding: 0,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "flex-start",
                            alignItems: "center",
                            width: { xs: "100%", sm: "600px" },

                            backgroundImage: "url('/images/backgrounds/VirtualID.jpg')",
                            backgroundSize: "cover",
                            backgroundPosition: "top",
                            // backgroundSize: "500px 290px", // width height
                            // backgroundColor: theme.palette.mode == 'dark' ? grey[600] : grey[200],
                        }}
                    >
                        {/* Header Section logo and batch detail */}
                        <Box sx={{ pt: '.7em', color: grey[800], borderEndStartRadius: 0, borderEndEndRadius: 0, width: '100%', display: "flex", justifyContent: "flex-start", alignItems: "center" }}>
                            <Box sx={{ pl: 3, display: 'flex', gap: { xs: 0, sm: .5 }, flexDirection: 'column', }}>
                                <Typography variant="body1" sx={{ fontWeight: "bold", fontSize: { xs: 11, sm: 14 } }}>
                                    Batch: {virtualIDData?.BatchYear || "2023"}
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: "bold", fontSize: { xs: 11, sm: 14 } }}>
                                    Reg: {virtualIDData?.RegisterationNumber || "12323662"}
                                </Typography>
                                <Typography variant="body1" sx={{ fontWeight: "bold", fontSize: { xs: 11, sm: 14 } }}>
                                    {virtualIDData?.Name || "Shashwat tejaswi"}
                                </Typography>
                            </Box>

                            {/* <Avatar
                                src='/images/logos/lpuLogo.png'
                                alt="LPU Logo"
                                sx={{
                                    width: {sm:"220px",xs:"110px"},
                                    height: {sm:"100px",xs:'50px'},
                                    borderRadius: "4px",
                                }}
                            /> */}


                        </Box>
                        {/* Main Content Section */}
                        <Box sx={{ width: '90%', display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            {/* Student Photo Section */}
                            <Box>
                                {/* {studentIDImage && ( */}
                                <Avatar
                                    src="/images/profile/passPortSize - Copy.jpg"
                                    alt="Student Photo"
                                    sx={{
                                        width: { sm: 120, xs: 80 },
                                        height: { sm: 130, xs: 80 },
                                        borderRadius: "4px",
                                    }}
                                />
                                {/* )} */}
                            </Box>
                            <Box sx={{ color: grey[900], width: '60%', display: "flex", flexDirection: "column", alignItems: "flex-start", gap: { xs: .2, sm: 1 }, fontSize: { xs: 5 }, }}>
                                <Typography variant="body2" sx={{ fontWeight: "bold", fontSize: { xs: 10, sm: 13 } }}>
                                    C/O: {virtualIDData?.Fathername || "Mahesh prasad"}
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: "bold", wordSpacing: 2, fontSize: { xs: 10, sm: 13 }, wordWrap: 'break-word' }}>
                                    {[
                                        virtualIDData?.HNo_Building,
                                        virtualIDData?.CityName,
                                        virtualIDData?.DistrictName,

                                    ]
                                        .filter(Boolean).join(",").toString()
                                        || "N/A"}
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: "bold", fontSize: { xs: 10, sm: 13 } }}>
                                    {virtualIDData?.StateName}
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: "bold", fontSize: { xs: 10, sm: 13 } }}>
                                    Resi No : {virtualIDData?.Mobile || "9472840225"}
                                </Typography>
                            </Box>

                            {/* Student Details */}

                        </Box>

                        {/* Address & Contact */}


                        {/* Validity Section */}
                        <Box sx={{ color: grey[900], pb: 1, borderStartStartRadius: 0, borderTopRightRadius: 0, width: '90%', textAlign: "center" }}>
                            <Typography variant="body2" sx={{ fontWeight: "bold", fontSize: { xs: 10, sm: 13 }, textAlign: 'right' }}>
                                Valid upto: {virtualIDData?.validityupto || "01/07/2025"}
                                <br></br>( if not withdrawn earlier)
                            </Typography>

                        </Box>
                    </Paper>
                </Box>
                <Box sx={{
                    width: { md: "38vw", xs: "100%" }
                    , p: 2, bgcolor: 'transparent', borderRadius: 0
                }}>
                    <Typography variant="h5">
                        Instructions :
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                    <Typography component="ul" lineHeight={2}>
                        <li>Entry to the campus for the students is strictly with the ID Card.</li>
                        <li>This is a virtual ID card and will be valid till the student is on the roles of the University.</li>
                        <li>This card is the property of the University.</li>
                    </Typography>

                    <Divider sx={{ my: 1 }} />

                    <Box sx={{ p: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <Typography variant="body2">
                            Lovely Professional University, Jalandhar -Delhi, G.T. Road, Phagwara, Punjab (India) - 144411.
                        </Typography>
                        <Typography variant="body2">Phone No: +91-1824-517000</Typography>
                        <Typography variant="body2">
                            Website: <a href="https://www.lpu.in" target="_blank" rel="noopener noreferrer">https://www.lpu.in</a>
                        </Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">{new Date().toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: true, // or false for 24-hour format
                        })}</Typography>

                    </Box>
                </Box>
                <Box sx={{ width: '100%', bgcolor: theme.palette.background.paper, display: 'flex', justifyContent: 'center', }}>
                    <Typography p='1vh' variant="body2">*This is an electronically generated report, hence does not require a signature.</Typography>

                </Box>
            </Paper>
        </Box>
    );
}