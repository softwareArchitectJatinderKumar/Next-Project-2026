import Loading from "@/app/loading";
import { Box, Typography } from "@mui/material";
import { useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import LoanStatusCard from "../bankloansubmissionstatus/LoanStatusCard";
import { LoanStatusType } from "../bankloansubmissionstatus/StatusSubmittedDocument";
import ConfirmationStatusCard from "./ConfirmationStatusCard";
import { getStudentDepositFeeStatus } from "@/app/actions/StudentAccounts/feedepositconfirmation/getStudentDepositFeeStatus";
import { getPropertyValueFoDepositFee } from "@/app/actions/StudentAccounts/feedepositconfirmation/getPropertyValueForDepositFee";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";

export type ConfirmationStatusType = {
    // Term: number,
    // IsRequestExist: null,
    // DocumentName: string,
    DepositDate: string,
    Status: string,
    EntryDate: string,
    EntryBy: string,
    // DocumentID: number,
    AccountNumber: string,
    TotalFee: number,
    PaymentMode: string,
    // DisbursementDate: string,
    BankName: string,
    ViewDetail: string,
    RefNo: string,
    ActionBy: string,
    ActionRemarks: string,
    TutionFee: string,
    HostelFee: string,
    TransportFee: string,
    OtherFee: string,
    OtherRemarks: string,
    BranchName: string,
    PaymentBankName: string,
    PaymentFromAccountNumber: string,
    TransactionNumber: string,
    PaymentByPersonName: string,
    SupportingDocFileName: string
}

// const confirmationStatus: ConfirmationStatusType[] = [{
//     // Term: 3,
//     // IsRequestExist: null,
//     // DocumentName: "6407_12418501_loan_application_-2.pdf",
//     DepositDate: "Aug 13 2025  9:50AM",
//     Status: "Pending",
//     EntryDate: "Aug 13 2025 10:04AM",
//     EntryBy: "Sahil Uttam:19174",
//     AccountNumber: "1234567890",
//     PaymentMode: "Bank to Bank Transfer",   
//     // DocumentID: 6407,
//     TotalFee: 121700,
//     // DisbursementDate: "31 Aug 2025",
//     BankName: "STATE BANK OF INDIA",
//     ViewDetail:"view Detail",
//     RefNo: "228262",
//     ActionBy: "",
//     ActionRemarks: "",
//     TutionFee: "82000",
//     HostelFee: "0",
//     TransportFee: "0",
//     OtherFee: "0",
//     OtherRemarks: "NA",
//     BranchName: "NA",
//     PaymentBankName: "NA",
//     PaymentFromAccountNumber: "NA",
//     TransactionNumber: "NA",
//     PaymentByPersonName: "NA",
//     SupportingDocFileName: "12217217_89499_IMG-20250120-WA0007.jpg"
// }]



export default function Status( {registerationNumber}: {registerationNumber: number} ) {
    const isStatusDataFetched = useRef(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const { data: session } = useSession();
    const [depositFeeStatus, setDepositFeeStatus] = useState<ConfirmationStatusType[]>([]);
    const [pdfData, setPdfData] = useState<string>("");
    //    const fetchData = async () => {
    //        console.log("registerationNumber", registerationNumber);
    //        try {
    //            if (isStatusDataFetched.current) return;
    //            console.log("fatching")

    //            setLoading(true);
    //            setError(null);
    //            if (!session?.user?.token) throw new Error("Session token is missing");

    //            const response = await getStudentBankLoanDocumentStatus(registerationNumber);
    //            const pdfResponse = await getPropertyValueForBankLoan(registerationNumber);
    //            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
    //            if (!splitValue[1]) throw new Error("Invalid token format");
    //            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    //            const decryptedPDFData = decryptDataforResponse(pdfResponse.ApiData, splitValue[1]);
    //            const parsedData = JSON.parse(decryptedData);
    //            const parsedPDFData = JSON.parse(decryptedPDFData);
    //            if (!Array.isArray(parsedData) || !Array.isArray(parsedPDFData)) throw new Error("Parsed data is not an array");
    //            setBankLoanStatus(parsedData);
    //            setPdfData(parsedPDFData[0]?.PropertyValue);

    //            console.log(parsedData);
    //        } catch (err) {
    //            setError("Failed to fetch messages.");
    //        } finally {
    //            setLoading(false);
    //            isStatusDataFetched.current = true;
    //        }
    //    };

    //    useEffect(() => {
    //        fetchData();
    //    }, [session]);

    const isLoanStatusArray =
    //  Array.isArray(bankLoanStatus)
    //     && bankLoanStatus.every(
    //         (item) =>
    //             typeof item.DocumentName === "string" &&
    //             typeof item.ApprovalStatus === "string"
    //     );
    true    

     const fetchData = async () => {
            console.log("registerationNumber", registerationNumber);
            try {
                if (isStatusDataFetched.current) return;
                console.log("fatching")
    
                setLoading(true);
                setError(null);
                if (!session?.user?.token) throw new Error("Session token is missing");
    
                const response = await getStudentDepositFeeStatus(registerationNumber);
                const pdfResponse = await getPropertyValueFoDepositFee(registerationNumber);
                let splitValue = String(session.user.token)?.split("NEXT2121ANG");
                if (!splitValue[1]) throw new Error("Invalid token format");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const decryptedPDFData = decryptDataforResponse(pdfResponse.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                const parsedPDFData = JSON.parse(decryptedPDFData);
                if (!Array.isArray(parsedData) || !Array.isArray(parsedPDFData)) throw new Error("Parsed data is not an array");
                setDepositFeeStatus(parsedData);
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


    return (
        <Box sx={{ width: "100%", bgcolor: "background.paper", borderRadius: 1, p: 4, pt: 6, display: "flex", justifyContent: "flex-start", alignItems: "center", flexDirection: "column", gap: 5 }}>

            {!loading ? (
                error ? (
                    <Typography variant="h3" color="error">{error}</Typography>
                ) : !isLoanStatusArray
                //  || bankLoanStatus.length === 0 
                 ? (
                    <Typography variant="h3" color="primary">No Record found</Typography>
                ) : (
                    depositFeeStatus?.map((confirmationStatus: ConfirmationStatusType, index: number) => (
                        <ConfirmationStatusCard
                            key={index}
                            confirmationStatus={confirmationStatus}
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