import { AttachFile, Attachment, Call, Check, CheckCircle, Close, CloseOutlined, CloseRounded, FileDownload, HighlightOff, Pending } from "@mui/icons-material";
import { Box, Button, Chip, lighten, Tooltip, Typography, useMediaQuery, useTheme } from "@mui/material";
import { LoanStatusType } from "./StatusSubmittedDocument";
import { grey } from "@mui/material/colors";
// import { ConfirmationStatusType } from "../FeeDepositConfirmation/Status";
import BankDetailCard from "./BankDetailCard";



export default function LoanStatusCard({ loanStatus, pdfData }: { loanStatus: LoanStatusType, pdfData: string }) {
    const timeOfApproval = (loanStatus?.ApprovedOnDate)?.split(" ");
    const xs = useMediaQuery("(max-width:600px)");
    const theme = useTheme();
    console.log(pdfData + " " + loanStatus?.DocumentName);

    // const handleDownload = async (path: string, filename: string) => {

    //     try {
    //         // Call your Next.js API route
    //         const response = await fetch(
    //             `/api/download?path=${encodeURIComponent(path)}&filename=${encodeURIComponent(filename)}`
    //         );

    //         if (!response.ok) {
    //             throw new Error("Failed to download file");
    //         }

    //         const blob = await response.blob();

    //         // Create temporary link for download
    //         const link = document.createElement("a");
    //         link.href = URL.createObjectURL(blob);
    //         link.download = filename;

    //         link.click();


    //         // Clean up
    //         URL.revokeObjectURL(link.href);
    //     } catch (err) {
    //         console.error("Download failed:", err);
    //     }
    // };

    

    
    const handleDownload = async (path: string, filename: string) => {
    try {
        // Directly hit the file server instead of Next.js API
        const fileUrl = `https://files.lpu.in/umsweb/${encodeURIComponent(path)}/${encodeURIComponent(filename)}`;

        const response = await fetch(fileUrl, { method: "GET" });
        if (!response.ok) {
            throw new Error("Failed to download file");
        }

        const blob = await response.blob();

        // Create temporary link for download
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = filename; // <-- your chosen name
        link.click();

        // Clean up
        URL.revokeObjectURL(link.href);
    } catch (err) {
        console.error("Download failed:", err);
    }
};


    return (
        <Box sx={{ minWidth: { xs: "auto", md: 800 }, p: 1, height: "auto", display: "grid", gridTemplateColumns: { md: "3fr 2fr", sm: "1fr" }, gridTemplateRows: { md: "1fr", sm: "1fr ifr" }, columnGap: 2, bgcolor: theme.palette.secondary.light, borderRadius: 2 }}>
            <Box sx={{ height: "100%", px: { md: 2, xs: .5 }, py: 1, borderRadius: 2, display: "flex", justifyContent: "space-between", flexDirection: "column", gap: 1 }} >
                <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, }}>
                    <Chip label={`Ref No. - ${loanStatus?.DocumentID}`} size="small" color="primary" sx={{ border: `1px solid ${theme.palette.mode === "dark" ? theme.palette.primary.main : lighten(theme.palette.primary.main, 0.7)}`, borderRadius: .5, bgcolor: theme.palette.primary.light, color: theme.palette.primary.main }} />
                    <Tooltip title={loanStatus?.ApprovalStatus.split(",").splice(1)?.join(",")} arrow>
                        <Chip  label={`Status: ${loanStatus?.ApprovalStatus.split(",")[0]}`} color={loanStatus?.ApprovalStatus === "Approved" ? "success" : loanStatus?.ApprovalStatus === "Pending" ? "warning" : "error"} icon={loanStatus?.ApprovalStatus === "Approved" ? <CheckCircle /> : loanStatus?.ApprovalStatus === "Pending" ? <Pending /> : <AttachFile />} size="small" sx={{ letterSpacing: .5,cursor: "pointer" }} />
                    </Tooltip>
                </Box>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                    <Typography variant="h5" sx={{ fontWeight: "bold" }}>{`Bank Loan of Term / Semester : ${loanStatus?.Term}`}</Typography>
                    <Typography variant="body1" sx={{}}>{`Uploaded on date : ${(loanStatus?.UploadedOnDate)?.split(" ").slice(0, (loanStatus?.UploadedOnDate).split(" ")?.length - 1).join(" ")}`}</Typography>
                </Box>
                <Box sx={{ width: "100%", display: "flex", alignItems: "center", gap: 1, flexWrap: { md: "nowrap", xs: "wrap" } }}>
                    <Chip
                        label={
                            <Box display="flex" alignItems="center" m={0}>
                                Status Uploaded on
                                <Chip
                                    size="small"

                                    label={timeOfApproval ? (timeOfApproval?.slice(0, timeOfApproval?.length - 1).join(" ")) : "In-Process"}
                                    sx={{ bgcolor: 'transparent', color: grey[900], fontWeight: 'bold', py: 0 }}
                                />
                                By
                                <Chip
                                    size="small"
                                    label={loanStatus?.ApprovedBy ? loanStatus?.ApprovedBy : "In-Process"}
                                    sx={{ bgcolor: 'transparent', color: grey[900], fontWeight: 'bold', py: 0 }} />
                            </Box>
                        }
                        sx={{ py: .5, m: 0, ml: 0, wordSpacing: .5, width: "fit-content", bgcolor: theme.palette.grey[300], borderRadius: .5, color: theme.palette.grey[800] }} size="small" color="default" />
                    <Chip
                        component="button"
                        onClick={() => handleDownload(pdfData?.split("/")[1], loanStatus?.DocumentName ?? "")}
                        label="Document"
                        color="default"
                        size="small"
                        sx={{ cursor: "pointer", borderRadius: 0.5 }}
                        icon={<FileDownload />}
                    />                </Box>
            </Box>

            {/* <Box sx={{ border: `1px solid ${theme.palette.mode === "dark" ? theme.palette.primary.main : lighten(theme.palette.primary.main, 0.7)}`, p: 2, height: "100%", bgcolor: theme.palette.primary.light, borderRadius: 2, display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexDirection: "column", gap: 1.5 }}>
                <Box sx={{ width: "100%", display: "flex", gap: 1, alignItems: "center", justifyContent: "space-between" }}>
                    <Chip label="Demand LetterRef No:" size="small" />
                    <Chip label={loanStatus?.DemandLetterRefNo} size="small" />
                </Box>

                <Chip label={`Amount to be Disbursed:${loanStatus?.AmountToBeDisbursed}`} sx={{
                    letterSpacing: .5,

                    width: "100%",
                    textAlign: "center",
                    borderRadius: .5,
                    bgcolor: theme.palette.primary.main,
                    color: theme.palette.primary.contrastText,
                    fontWeight: "bold",


                }} variant="filled" size="small" />
                <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold", }}>{`Bank Name: ${loanStatus?.BankName}`}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 400, }}>{`Disbursiment Date: ${loanStatus?.DisbursementDate}`}</Typography>
                </Box>
            </Box> */}
            <BankDetailCard loanStatus={loanStatus}/>
        </Box>
    )
}
