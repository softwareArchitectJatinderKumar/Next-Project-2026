import { Box, Typography } from "@mui/material";
import LoanStatusCard from "./LoanStatusCard";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import { useRef, useState, useEffect } from "react";
import { getStudentBankLoanDocumentStatus } from "@/app/actions/StudentAccounts/bankloansubmissions/getStudentBankLoanDocumentStatus";
import Loading from "@/app/loading";
import { getPropertyValueForBankLoan } from "@/app/actions/StudentAccounts/bankloansubmissions/getPropertyValueForBankLoan";

export type LoanStatusType = {
    Term: number;
    IsRequestExist: null | boolean;
    DocumentName: string;
    UploadedOnDate: string;
    ApprovalStatus: string;
    ApprovedOnDate: string;
    ApprovedBy: string;
    DocumentID: number;
    AmountToBeDisbursed: number;
    DisbursementDate: string;
    BankName: string;
    BankContactNo: string;
    DemandLetterRefNo: string;
}
// const loanStatus = {
//     Term: 3,
//     IsRequestExist: null,
//     DocumentName: "6407_12418501_loan_application_-2.pdf",
//     UploadedOnDate: "Aug 13 2025  9:50AM",
//     ApprovalStatus: "Pending",
//     ApprovedOnDate: "Aug 13 2025 10:04AM",
//     ApprovedBy: "Sahil Uttam:19174",
//     DocumentID: 6407,
//     AmountToBeDisbursed: 121700,
//     DisbursementDate: "31 Aug 2025",
//     BankName: "STATE BANK OF INDIA",
//     BankContactNo: "xxxx",
//     DemandLetterRefNo: "228262"
// }


export default function StatusSubmittedDocument({ studentTermForBankLoanDocument, registerationNumber }: { studentTermForBankLoanDocument: any, registerationNumber: number }) {

    const isStatusDataFetched = useRef(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const { data: session } = useSession();
    const [bankLoanStatus, setBankLoanStatus] = useState<LoanStatusType[]>([]);
    const [pdfData, setPdfData] = useState<string>("");
    const fetchData = async () => {
        console.log("registerationNumber", registerationNumber);
        try {
            if (isStatusDataFetched.current) return;
            console.log("fatching")

            setLoading(true);
            setError(null);
            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await getStudentBankLoanDocumentStatus(registerationNumber);
            const pdfResponse = await getPropertyValueForBankLoan(registerationNumber);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const decryptedPDFData = decryptDataforResponse(pdfResponse.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            const parsedPDFData = JSON.parse(decryptedPDFData);
            if (!Array.isArray(parsedData) || !Array.isArray(parsedPDFData)) throw new Error("Parsed data is not an array");
            setBankLoanStatus(parsedData);
            setPdfData(parsedPDFData[0]?.PropertyValue);

            console.log(parsedData);
        } catch (err) {
            setError("Failed to fetch messages.");
        } finally {
            setLoading(false);
            isStatusDataFetched.current = true;
        }
    };

    useEffect(() => {
        fetchData();
    }, [session]);

    const isLoanStatusArray = Array.isArray(bankLoanStatus)
        && bankLoanStatus.every(
            (item) =>
                typeof item.DocumentName === "string" &&
                typeof item.ApprovalStatus === "string"
        );




    return (
        <Box sx={{ width: "100%", bgcolor: "background.paper", borderRadius: 1, p: 4, pt: 6, display: "flex", justifyContent: "flex-start", alignItems: "center", flexDirection: "column", gap: 5 }}>

            {!loading ? (
                error ? (
                    <Typography variant="h3" color="error">{error}</Typography>
                ) : !isLoanStatusArray || bankLoanStatus.length === 0 ? (
                    <Typography variant="h3" color="primary">No Record found</Typography>
                ) : (
                    bankLoanStatus.map((loanStatus, index) => (
                        <LoanStatusCard
                            key={index}
                            loanStatus={loanStatus}
                         
                            pdfData={pdfData}
                        />
                    ))
                )
            ) : (
                <Loading />
            )}

            {/* <LoanStatusCard loanStatus={loanStatus} studentTermForBankLoanDocument={studentTermForBankLoanDocument} /> */}
            {/* // <LoanStatusCard />
            // <LoanStatusCard />
            // <LoanStatusCard /> */}
        </Box>

    )
}