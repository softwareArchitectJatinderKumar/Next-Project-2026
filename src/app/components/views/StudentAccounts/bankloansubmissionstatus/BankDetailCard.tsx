import { Box, Chip, lighten, Typography, useTheme } from "@mui/material";
import { ConfirmationStatusType } from "../feedepositconfirmation/Status";
import { LoanStatusType } from "./StatusSubmittedDocument";


export default function BankDetailCard({ loanStatus, confirmationStatus }: { loanStatus?: LoanStatusType, confirmationStatus?: ConfirmationStatusType }) {
    const theme = useTheme();

    return (
        <Box sx={{ border: `1px solid ${theme.palette.mode === "dark" ? theme.palette.primary.main : lighten(theme.palette.primary.main, 0.7)}`, p: 2, height: "100%", bgcolor: theme.palette.primary.light, borderRadius: 2, display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexDirection: "column", gap: 1.5 }}>
            <Box sx={{ width: "100%", display: "flex", gap: 1, alignItems: "center", justifyContent: "space-between" }}>
                <Chip label={loanStatus ? ("Demand LetterRef No:") : ("Payment Mode")} size="small" />
                <Chip label={loanStatus?.DemandLetterRefNo ?? confirmationStatus?.PaymentMode} size="small" />
            </Box>

            <Chip label={loanStatus ? (`Amount to be Disbursed:${loanStatus?.AmountToBeDisbursed}`) : "Bank Details"} sx={{
                letterSpacing: .5,

                width: "100%",
                textAlign: "center",
                borderRadius: .5,
                bgcolor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                fontWeight: "bold",


            }} variant="filled" size="small" />
            <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: "bold", }}>{`Bank Name: ${loanStatus?.BankName ?? confirmationStatus?.BankName}`}</Typography>
                <Typography variant="body2" sx={{ fontWeight: 400, }}>{loanStatus ? (`Disbursiment Date: ${loanStatus?.DisbursementDate}`) : (`Account Number: ${confirmationStatus?.AccountNumber}`)}</Typography>
            </Box>
        </Box>
    )
}