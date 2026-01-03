import { Box, Chip, Typography, useTheme } from "@mui/material";
import Register, { Camp } from "./Register";
import RegistrationCampCard from "./RegistrationCampCard";
import { green, grey } from "@mui/material/colors";
import { CheckBoxRounded, CheckCircleOutline, DoneAll, Pending } from "@mui/icons-material";
import { CommonGetAPIs } from "@/app/actions/StudentAccounts/scholarshipcontinutionreq/CommonGetAPIs";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useEffect, useRef, useState } from "react";
import session from "redux-persist/es/storage/session";
import { useSession } from "next-auth/react";
import Loading from "@/app/loading";
import { float } from "html2canvas/dist/types/css/property-descriptors/float";


export type approvedStatus = {
    CampName: string;
    CampDescription: string;
    CampStartDate: string;
    CampEndDate: string;
    CampCoach: string;
    CampType: string;
    EventGameName: string;
    ScholarshipType: string;
    CampRegisterDate: string;
    RecommendedStatus: string;
    SanctionedStatus: string;
    ApprovalStatus: string;
    message?: string;
    statusCode?: number;
};

// const dummyStausData = [
//     {
//         name: "Football Camp",
//         desc: "Intensive pre-season training camp for young athletes.",
//         startDate: "12-06-2025 ",
//         endDate: "26-06-2025",
//         coach: "Rohan Kumar",
//         scholarship: "Pre Competition Camp",
//         campType: "Sports",
//         event: "Football",
//         regDate: "10-06-2025",
//     },
//     {
//         name: "Cricket Summer Camp",
//         desc: "Specialized batting & bowling practice sessions.",
//         startDate: "01-07-2025",
//         endDate: "15-07-2025",
//         coach: "Amit Sharma",
//         scholarship: "Talent Hunt",
//         campType: "Sports",
//         event: "Cricket",
//         regDate: "25-06-2025",
//     },
// ]

const Status = ({ registrationNumber }: { registrationNumber: number }) => {
    const theme = useTheme();

    const isDataFetched = useRef(false);
    const { data: session } = useSession();
    const [approvedCamps, setApprovedCamps] = useState<approvedStatus[]>([]);

    const [loading, setLoading] = useState(false);

    const fetchAllCamps = async (registerationNumber: number) => {
        if (isDataFetched.current) return;

        const formData = {
            VId: registerationNumber
        }
        setLoading(true)

        try {
            if (!session?.user?.token) throw new Error("Session token is missing");
            const response = await CommonGetAPIs(formData, "BindProcessedScholarshipCamps");
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log(parsedData);
            setApprovedCamps(parsedData);
        } catch (error) {
            console.error("Error fetching camp data:", error);
        } finally {
            isDataFetched.current = true;
            setLoading(false)
        }
    }

    useEffect(() => {
        if (registrationNumber) {
            fetchAllCamps(registrationNumber);
        }
    }, [registrationNumber]);
    return (
        <Box sx={{ p: { xs: 2, sm: 2 }, mb: 3, bgcolor: "background.paper", borderRadius: 2, width: "100%", minHeight: 500, display: "flex", flexWrap: "wrap", flexDirection: { xs: "column", sm: "row" }, justifyContent: "space-around", alignItems: "flex-start", gap: { xs: 2, sm: 5 } }}>

            {loading ? <Loading /> :

                (   !Object.keys(approvedCamps[0]??[])?.includes("statusCode") ?
                 <>
                 {
                   
                 }
                    <Box width="100%" mb={2}>
                        <Chip label={`Total number of approved camps -  ${approvedCamps.length}`} variant="outlined" sx={{ float: "right" }} />
                    </Box>
                    {
                        (approvedCamps.map((row, index) => (
                            <Box key={index} sx={{
                                minHeight: 400,
                                display: "flex", alignItems: "center", bgcolor: "secondary.main", p: 1,
                                borderRadius: 1.5, flexDirection: { xs: "column", sm: "row" }
                            }}>



                                <RegistrationCampCard key={index} row={row as Partial<Camp> & Partial<approvedStatus>} index={index} useFor="status" />
                                <Box
                                    sx={{
                                        height: 250,
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: 2,
                                        p: 1,
                                        borderRadius: 3,
                                        borderEndStartRadius: 0,
                                        borderStartStartRadius: 0,
                                        // bgcolor: "grey",
                                        // background: "grey", // 🌿 green gradient

                                        color: "white",

                                    }}
                                >
                                    {(row.ApprovalStatus == "Pending" || row.RecommendedStatus == "Pending" || row.SanctionedStatus == "pending") ? <Pending sx={{ fontSize: 40, color: "white" }} /> : <DoneAll sx={{ fontSize: 40, color: "white" }} />}

                                    <Box
                                        sx={{
                                            fontWeight: "bold",
                                            fontSize: 18,
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            gap: 1.5,
                                        }}
                                    >
                                        <Chip
                                            sx={{
                                                borderRadius: 1,
                                                fontWeight: 600,
                                                px: 1,
                                                bgcolor: "rgba(255,255,255,0.15)",
                                                color: "white",
                                                "& .MuiChip-label": { px: 2 },
                                                letterSpacing: 0.5
                                            }}
                                            label={row.RecommendedStatus}
                                            variant="filled"
                                        />
                                        <Chip
                                            sx={{
                                                borderRadius: 1,
                                                fontWeight: 600,
                                                px: 1,
                                                bgcolor: "rgba(255,255,255,0.15)",
                                                color: "white",
                                                "& .MuiChip-label": { px: 2 },
                                                letterSpacing: 0.5

                                            }}
                                            label={row.SanctionedStatus}
                                            variant="filled"
                                        />
                                        <Chip
                                            sx={{
                                                borderRadius: 1,
                                                fontWeight: 600,
                                                px: 1,
                                                bgcolor: "rgba(255,255,255,0.15)",
                                                color: "white",
                                                "& .MuiChip-label": { px: 2 },
                                                letterSpacing: 0.5

                                            }}
                                            label={row.ApprovalStatus}
                                            variant="filled"
                                        />
                                    </Box>
                                </Box>





                            </Box>
                        )))
                        }

                </>:<Typography variant="h2" color="warning" textAlign="center">{approvedCamps[0]?.message}</Typography>)
            }
        </Box>
    );
};
export default Status;
