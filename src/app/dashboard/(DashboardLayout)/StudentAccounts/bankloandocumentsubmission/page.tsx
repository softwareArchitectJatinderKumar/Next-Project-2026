"use client"
import PageContainer from "@/app/components/container/PageContainer"
import BankLoanDocumentSubmissionView from "@/app/components/views/StudentAccounts/bankloansubmissionstatus/BankLoanDocumentSubmissionView"
import { Box, Button, Link, Typography } from "@mui/material";
import Breadcrumb from "../../layout/shared/breadcrumb/Breadcrumb";
import { Label } from "@mui/icons-material";
import { JSX, useEffect, useRef, useState } from "react";
import StatusSubmittedDocument from "@/app/components/views/StudentAccounts/bankloansubmissionstatus/StatusSubmittedDocument";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { useSession } from "next-auth/react";
import { getStudentTermForBankLoanDocument } from "@/app/actions/StudentAccounts/bankloansubmissions/getStudentTermForBankLoanDocument";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import Loading from "@/app/loading";


type NavBtnType = {
    label: string,
    component: JSX.Element
}
const BankLoanDocumentSubmission = () => {
    
    const { data: session } = useSession();
    const [registerationNumber, setRegisterationNumber] = useState<number>(0);
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number }[] };
    
    const isDataFetched = useRef(false);
    const [studentTermForBankLoanDocument, setstudentTermForBankLoanDocument] = useState<any>();
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setRegisterationNumber(profilee.profileData[0]?.registerationNumber);
    }, [profilee])

    const fetchData = async () => {
        console.log("registerationNumber", registerationNumber);
        try {
            if (isDataFetched.current) return;

            setLoading(true);
            setError(null);
            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await getStudentTermForBankLoanDocument(registerationNumber);

            let splitValue = String(session.user.token).split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            setstudentTermForBankLoanDocument(parsedData[0]?.Term);
            console.log(parsedData[0]?.Term);
        } catch (err) {
            setError("Failed to fetch messages.");
        } finally {
            setLoading(false);
            isDataFetched.current = true;
        }
    };

    useEffect(() => {
        fetchData();
    }, [session]);



    const NavBtn: NavBtnType[] = [{ label: "New Document Submission", component: <BankLoanDocumentSubmissionView studentTermForBankLoanDocument={studentTermForBankLoanDocument} registerationNumber={registerationNumber}/> }, { label: "Status of Submitted Documents", component: <StatusSubmittedDocument registerationNumber={registerationNumber} studentTermForBankLoanDocument={studentTermForBankLoanDocument} /> }];
    const [activeTab, setActiveTab] = useState<number>(0);
    return (
        <PageContainer title="Bank Loan Document Submission" description="Bank Loan Document Submission" >
            <Breadcrumb title="Bank Loan Document Submission" />
            {!loading ? error ? <Typography variant="h6" color="error">{error}</Typography> :
                <>
                    <Box sx={{ display: "flex", gap: 2, width: "fit-content", mb: 1 }}>
                        {NavBtn.map((item: NavBtnType, index: number) => <Button onClick={() => setActiveTab(index)} key={index} sx={{ letterSpacing: .5, borderRadius: .7, bgcolor: activeTab === index ? "grey.500" : "background.paper", color: activeTab === index ? "background.paper" : "text.primary" }} variant="contained">{item.label}</Button>)}
                    </Box>
                    {NavBtn[activeTab].component}
                </> : <Loading />
            }

        </PageContainer>
    )
}

export default BankLoanDocumentSubmission