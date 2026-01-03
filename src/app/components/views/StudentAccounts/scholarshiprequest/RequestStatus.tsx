import { Box, Typography } from "@mui/material"
import StatusPlate from "./StatusPlate";
import { useSession } from 'next-auth/react';
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { CommonGetAPIs } from "@/app/actions/StudentAccounts/studentrequest/commonGetAPIs";
import { useEffect, useRef, useState } from "react";
import { a } from "react-spring";
import Loading from "@/app/loading";
import StatusTable from "./StatusTable";

export type ScholarshipRecord = {
    RequestId: number;
    Session: string;
    EventGameName: string;
    EventName: string;
    EventOrganiser: string;
    EventVenue: string;
    RegistrationNumber: number;
    EventDate: string;
    Position: string;
    AffiliatedBy: string;
    ScholarshipAppliedtoOtherAgency: string;
    Certificate: string;
    OtherCertificate: string;
    RecommendationAction: string;
    IsRecommended: boolean;
    ScholarshipType: string;
    IsApproved: boolean;
    IsProcessed: boolean;
    ExpertStatus: string;
    FinalStatus: string;
    panelistAction: boolean;
    AdmnVerificationAction: string;
    IsVerifiedByAdmission: boolean;
    ExtAuditVerificationAction: string;
    IsVerifiedByExternalAudit: boolean;
    HigherAuthorityAction: string;
    IsApprovedByAuthority: boolean;
    ProcessedStatus: string;
};

const RequestStatus = ({ registrationNumber }: { registrationNumber: number }) => {

    const { data: session } = useSession();
    const [allStatus, setAllStatus] = useState<ScholarshipRecord[] | null>(null);
    const [loading, setLoading] = useState(false);
    const alreadyFetchStatusRef = useRef(false);

    const fetchingStatus = async () => {
        if (alreadyFetchStatusRef.current)
            return;
        setLoading(true)

        const formData = {
            VId: registrationNumber
        }

        try {

            if (!session?.user?.token) throw new Error("Session token is missing");
            const response = await CommonGetAPIs(formData, "GetScholarshipMidWayRequestStatus");
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log(parsedData);
            setAllStatus(parsedData);
        } catch (error) {
            console.log(error);
        }
        finally {
            setLoading(false);
            alreadyFetchStatusRef.current = true;
        }

    }

    useEffect(() => {
        fetchingStatus();
    }, [session])
    return (

        <Box sx={{p:2,  width: "100%", minHeight: 500, bgcolor: "background.paper" ,display:"flex", flexDirection:"column",alignItems:"center"}}>
            {
                loading ?
                <Loading/> :
               
                (
                    allStatus &&
                    ( Object.keys(allStatus[0]).some((a)=>a == "message") ?
                    <Typography variant="h3" color="error">No record found</Typography>:
                    <StatusTable allStatus={allStatus} registrationNumber={registrationNumber} />
                )
                    
                )
            }
        </Box>
    )
}

export default RequestStatus;