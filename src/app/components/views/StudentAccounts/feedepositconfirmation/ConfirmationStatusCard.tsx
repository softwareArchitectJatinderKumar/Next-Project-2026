import { Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, TextField, useTheme } from "@mui/material";
import { CheckCircle, Pending, Close, FileDownload, LocalLibrary, Visibility, ConfirmationNumberTwoTone, Download } from "@mui/icons-material";
import { useMediaQuery, Box, Chip, lighten, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";
import BankDetailCard from "../bankloansubmissionstatus/BankDetailCard";
import { ConfirmationStatusType } from "./Status";
import CustomTextField from "@/app/components/forms/theme-elements/CustomTextField";
import React from "react";
import { CustomFormLabel } from "./NewEntry";


export default function ConfirmationStatusCard({ confirmationStatus, pdfData }: { confirmationStatus: ConfirmationStatusType, pdfData: string }) {

    const timeOfApproval = (confirmationStatus?.DepositDate)?.split(" ");
    const xs = useMediaQuery("(max-width:600px)");
    const [open, setOpen] = React.useState(false);
    const theme = useTheme();
    //    console.log(pdfData + " " + confirmationStatus?.DocumentName);

    const handleClose = () => {
        setOpen(false);
    }
    const handleDownload = async (filename: string) => {

        try {
            // Call your Next.js API route
            const response = await fetch(
                `/api/download?path=${encodeURIComponent(pdfData)}&filename=${encodeURIComponent(filename)}`
            );

            if (!response.ok) {
                throw new Error("Failed to download file");
            }

            const blob = await response.blob();

            // Create temporary link for download
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = filename;

            link.click();


            // Clean up
            URL.revokeObjectURL(link.href);
        } catch (err) {
            console.error("Download failed:", err);
        }
    };


    return (
        <Box sx={{ minWidth: { xs: "auto", md: 500 }, p: 1, height: "auto", display: "grid", gridTemplateColumns: { md: "3fr 2fr", sm: "1fr" }, gridTemplateRows: { md: "1fr", sm: "1fr ifr" }, columnGap: 2, bgcolor: theme.palette.secondary.light, borderRadius: 2 }}>
            <Box sx={{ height: "100%", px: { md: 2, xs: .5 }, py: 1, borderRadius: 2, display: "flex", justifyContent: "space-between", flexDirection: "column", gap: 1 }} >
                <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, }}>
                    <Chip label={`Ref No. - ${confirmationStatus?.RefNo}`} size="small" color="primary" sx={{ border: `1px solid ${theme.palette.mode === "dark" ? theme.palette.primary.main : lighten(theme.palette.primary.main, 0.7)}`, borderRadius: .5, bgcolor: theme.palette.primary.light, color: theme.palette.primary.main }} />
                    <Chip label={`Status: ${confirmationStatus?.Status}`} color={confirmationStatus?.Status === "Approved" ? "success" : confirmationStatus?.Status === "Pending" ? "warning" : "error"} icon={confirmationStatus?.Status === "Approved" ? <CheckCircle /> : confirmationStatus?.Status === "Pending" ? <Pending /> : <Close />} size="small" sx={{ letterSpacing: .5 }} />
                </Box>
                <Box sx={{ display: "flex", flexDirection: "column", gap: .5 }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>{`Total Fee Deposited : ${confirmationStatus?.TotalFee}`}</Typography>
                    <Typography variant="body1" sx={{}}>{`Deposit Date : ${confirmationStatus?.DepositDate ? ((confirmationStatus.DepositDate).split(" ")?.slice(0, timeOfApproval?.length - 1).join(" ")) : "In-Process"}`
                        // ?.split(" ").slice(0, (confirmationStatus?.UploadedOnDate).split(" ")?.length - 1).join(" ")
                    }</Typography>
                </Box>
                <Box sx={{ width: "100%", display: "flex", alignItems: "center", gap: 1, flexWrap: { md: "nowrap", xs: "wrap" } }}>
                    <Chip
                        label={
                            <Box display="flex" alignItems="center" m={0}>
                                Entry Date
                                <Chip
                                    size="small"

                                    label={timeOfApproval ?? "In-Process"}
                                    sx={{ bgcolor: 'transparent', color: grey[900], fontWeight: 'bold', py: 0 }}
                                />
                                By
                                <Chip
                                    size="small"
                                    label={confirmationStatus?.EntryBy ? (confirmationStatus?.EntryBy).split("::")[0] : "In-Process"}
                                    sx={{ bgcolor: 'transparent', color: grey[900], fontWeight: 'bold', py: 0 }} />
                            </Box>
                        }
                        sx={{ py: .5, m: 0, ml: 0, wordSpacing: .5, width: "fit-content", bgcolor: theme.palette.grey[300], borderRadius: .5, color: theme.palette.grey[800] }} size="small" color="default" />
                    <Chip
                        component="button"
                        //    onClick={() => handleDownload(pdfData?.split("/")[1], confirmationStatus?.DocumentName ?? "")}
                        label="View Details"
                        color="default"
                        onClick={() => setOpen(true)}
                        size="small"
                        sx={{ cursor: "pointer", borderRadius: 0.5 }}
                        icon={<Visibility />}
                    />                </Box>
            </Box>

            {/* <Box sx={{ border: `1px solid ${theme.palette.mode === "dark" ? theme.palette.primary.main : lighten(theme.palette.primary.main, 0.7)}`, p: 2, height: "100%", bgcolor: theme.palette.primary.light, borderRadius: 2, display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexDirection: "column", gap: 1.5 }}>
                   <Box sx={{ width: "100%", display: "flex", gap: 1, alignItems: "center", justifyContent: "space-between" }}>
                       <Chip label="Demand LetterRef No:" size="small" />
                       <Chip label={confirmationStatus?.DemandLetterRefNo} size="small" />
                   </Box>
   
                   <Chip label={`Amount to be Disbursed:${confirmationStatus?.AmountToBeDisbursed}`} sx={{
                       letterSpacing: .5,
   
                       width: "100%",
                       textAlign: "center",
                       borderRadius: .5,
                       bgcolor: theme.palette.primary.main,
                       color: theme.palette.primary.contrastText,
                       fontWeight: "bold",
   
   
                   }} variant="filled" size="small" />
                   <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 1 }}>
                       <Typography variant="body2" sx={{ fontWeight: "bold", }}>{`Bank Name: ${confirmationStatus?.BankName}`}</Typography>
                       <Typography variant="body2" sx={{ fontWeight: 400, }}>{`Disbursiment Date: ${confirmationStatus?.DisbursementDate}`}</Typography>
                   </Box>
               </Box> */}
            <BankDetailCard confirmationStatus={confirmationStatus} />
            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="lg">
                <DialogTitle>View Details</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        {`Reference Number- ${confirmationStatus?.RefNo}`}
                    </DialogContentText>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1, width: "100%" }}>
                        {/* Fee Details */}
                        <Alert severity="info" sx={{ mt: 2 }}>
                            Fee Details
                        </Alert>
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2,1fr)",
                                columnGap: 4,
                                rowGap: 2,
                                alignContent: "center",
                            }}
                        >
                            {[
                                { label: "Tuition Fee", value: confirmationStatus?.TutionFee },
                                { label: "Hostel Fee", value: confirmationStatus?.HostelFee },
                                { label: "Transport Fee", value: confirmationStatus?.TransportFee },
                                { label: "Other Fee", value: confirmationStatus?.OtherFee },
                                { label: "Other Fee Remarks", value: confirmationStatus?.OtherRemarks },
                                { label: "Total Fee Deposited (Rs.)", value: confirmationStatus?.TotalFee },
                            ].map((item, idx) => (
                                <Box
                                    key={idx}
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "250px 200px", // 🔑 fixed label width + field width
                                        alignItems: "center",
                                        gap: 1,
                                    }}
                                >
                                    <CustomFormLabel htmlFor={name}>{item.label}</CustomFormLabel>
                                    <TextField inputProps={{ readOnly: true }} value={item.value ?? "Pending"} />
                                </Box>
                            ))}
                        </Box>

                        {/* Transaction Details */}
                        <Alert severity="info" sx={{ mt: 2 }}>
                            Transaction Details
                        </Alert>
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2,1fr)",
                                columnGap: 4,
                                rowGap: 2,
                                alignContent: "center",
                            }}
                        >
                            {[
                                { label: "Account Holder's Name", value: confirmationStatus?.PaymentByPersonName },
                                { label: "Account Holder's Account Number", value: confirmationStatus?.PaymentFromAccountNumber },
                                { label: "Account Holder's Bank Name", value: confirmationStatus?.PaymentBankName },
                                { label: "U.T.R/ATM Transfer No.", value: confirmationStatus?.TransactionNumber },
                            ].map((item, idx) => (
                                <Box
                                    key={idx}
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "250px 200px", // 🔑 same width everywhere
                                        alignItems: "center",
                                        gap: 1,
                                    }}
                                >
                                    <CustomFormLabel htmlFor={name}>{item.label}</CustomFormLabel>
                                    <TextField inputProps={{ readOnly: true }} value={item.value ?? "Pending"} />
                                </Box>
                            ))}
                        </Box>

                        {/* Supporting Document */}
                        <Alert severity="info" sx={{ mt: 2 }}>
                            Supporting Document
                        </Alert>
                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(3,1fr)",
                                columnGap: 4,
                                rowGap: 2,
                                alignContent: "center",
                            }}
                        >
                            <Button
                                startIcon={<Download />}
                                onClick={() => handleDownload(confirmationStatus?.SupportingDocFileName)}
                                disabled={!confirmationStatus?.SupportingDocFileName}
                                sx={{ width: "fit-content" }}
                            >
                                Download Document
                            </Button>
                        </Box>
                    </Box>

                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Close</Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}