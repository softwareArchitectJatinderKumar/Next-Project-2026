"use client"
import { Alert, AlertTitle, Box, Button, Chip, CircularProgress, Icon, Tooltip, Typography, useMediaQuery, useTheme } from "@mui/material";
import Latefeecard from "./Latefeecard";
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { Download } from "@mui/icons-material";
import { getFeePaymentScheduleAction } from "@/app/actions/StudentAccounts/feepaymentschedule/getFeePaymentSchedule";
import { getFeePaymentInstructions } from "@/app/actions/StudentAccounts/feepaymentschedule/getFeePaymentInstructions";
import React from "react";

const Latefeeschedule = () => {

    const { data: session } = useSession();
    let forShowingBatch = 1 // i want to show only first time , because it beacome a part of map , so what i do after first loop the value become 0
    const isDataFetched = React.useRef(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [registerationNumber, setRegisterationNumber] = useState<number>(0);
    const [feeschedule, setfeeschedule] = useState<any[]>([]);
    const [feeInstructions, setfeeInstructions] = useState<any[]>([]);
    const [error, setError] = useState<string | null>(null);
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number }[] };
    const fetchData = async () => {
        try {
            if (isDataFetched.current) return;

            setLoading(true);
            setError(null);
            if (!session?.user?.token) throw new Error("Session token is missing");

            const response1 = await getFeePaymentScheduleAction(registerationNumber);
            const response2 = await getFeePaymentInstructions(registerationNumber);
            let splitValue = String(session.user.token).split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData1 = decryptDataforResponse(response1.ApiData, splitValue[1]);
            const decryptedData2 = decryptDataforResponse(response2.ApiData, splitValue[1]);
            const parsedData1 = JSON.parse(decryptedData1);
            const parsedData2 = JSON.parse(decryptedData2);
            if ((!Array.isArray(parsedData1) || !Array.isArray(parsedData2))) throw new Error("Parsed data is not an array");
            setfeeschedule(parsedData1);
            setfeeInstructions(parsedData2);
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

    useEffect(() => {
        setRegisterationNumber(profilee.profileData[0]?.registerationNumber);
    }, [profilee])





    const theme = useTheme()
    const mobileSize = useMediaQuery(theme.breakpoints.down("md"))
    
    let feeSeesions = [...new Set(feeschedule.map((item: any) => item["Fee Session"]))]; // for getting unique values of feeSeesion
    return (
        <>
            {!loading ?
                <Box>
                    <Breadcrumb title="Fee Payment Schedule" items={[{ title: "Home", to: "/dashboard" }]} ></Breadcrumb>
                    <Box sx={{ width: "100%", bgcolor: theme.palette.background.paper, display: 'flex', flexDirection: 'column' }}>


                        {feeSeesions.length>0 ?
                            (
                                feeSeesions.map((item: any, index: number) => {
                                    return (
                                        <Box key={index} sx={{ p: { xs: 1, md: 2 }, width: "100%", gap: 3, display: "flex", justifyContent: "center", alignItems: "flex-start", flexDirection: "column" }} >
                                            <Box sx={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                                <Chip color="secondary" label={`Fee Session | ${item}`} />
                                                {(forShowingBatch)-- === 1 && <Chip color="secondary" label={`Batch | ${feeschedule[0]?.Batch}`} />}
                                            </Box>
                                            <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "flex-start", flexWrap: "wrap" }}>

                                                {
                                                    mobileSize && <Box sx={{ color: theme.palette.grey[400], width: "100%", display: "flex", alignItems: "center", justifyContent: "space-around" }}>
                                                        <Typography variant="body2">{`From date `}</Typography>
                                                        <Typography variant="body2">{`To date `}</Typography>
                                                        <Typography variant="body2">{`Amount`}</Typography>
                                                        <Typography variant="body2">{`Charges`}</Typography>
                                                    </Box>
                                                }
                                                {

                                                    feeschedule.filter((items: any) => items["Fee Session"] === item).map((item: any, index: number) => <Latefeecard key={index} index={index} item={item} />)
                                                }

                                            </Box>
                                        </Box>
                                    )
                                })
                            ):
                            <Typography variant="h4"> No Data Found</Typography>
                        }

                        {feeInstructions.length > 0 && <Box sx={{ p: { xs: 1, md: 3 }, width: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 1, justifyContent: "flex-start" }}>
                            <Typography variant="h6">Note -</Typography>
                            {

                                feeInstructions.map((item: any, index: number) => {
                                    return (
                                        // <Alert key={index} variant="filled" severity="info" sx={{ width: "100%" }}>{item.Description}</Alert>
                                        <Typography component={"li"} key={index} sx={{ px: 1 }} color="textSecondary" variant="body2">{item.Description}</Typography>
                                    )
                                })
                            }
                        </Box>}
                        <Box sx={{ p: { xs: 1, md: 2 }, width: "100%", display: "flex", alignItems: "flex-start", gap: 1, justifyContent: { md: "flex-end", xs: "center" }, flexWrap: "wrap" }}>

                            <Chip
                                sx={{ width: { xs: "100%", md: "auto" } }}
                                label="Loan Letter Annexure I and II"
                                icon={<Download />}
                                clickable
                                color="default"
                                variant="filled"
                                component="a"
                                href="https://ums.lpu.in/lpuums/Static%20Information/Education%20Loan%20Letter%20For%20Continuing%20Students.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                            />
                            <Chip
                                sx={{ width: { xs: "100%", md: "auto" } }}
                                label="Fee Submission Instructions"
                                icon={<Download />}
                                clickable
                                color="default"
                                variant="filled"
                                component="a"
                                href="https://ums.lpu.in/lpuums/Static%20Information/Fee%20Deposit%20Instructions.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                            />
                        </Box>
                    </Box>

                </Box> : <CircularProgress sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />}
        </>
    )
}
export default Latefeeschedule
