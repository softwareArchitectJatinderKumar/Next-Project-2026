import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb";
import { CalendarMonth, DisabledVisibleOutlined, School } from "@mui/icons-material";
import { Alert, Box, Button, Card, Chip, CircularProgress, LinearProgress, Snackbar, TextField, Typography, useMediaQuery } from "@mui/material";
import { grey } from "@mui/material/colors";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { useSession } from "next-auth/react";
import { useState, useEffect, useRef } from "react";
import { getInventryRecord } from "@/app/actions/StudentAccounts/inventryrecord/getInventryRecord";
import { CommonGetAPIs } from "@/app/actions/StudentAccounts/scholarshipcontinutionreq/CommonGetAPIs";
import Loading from "@/app/loading";
import { set } from "lodash";
import { SubmitScholarshipContinuationRequest } from "@/app/actions/StudentAccounts/scholarshipcontinutionreq/SubmitScholarshipContinuationRequest";


type scholarshipDetailsType = {
    label: string;
    value: string | number;
}

type finalMessageObjType = {
    Year: number;
    Term: number;
    CanPutRequest: number;
    Message: string;
}

type Scholarship = {
    ScholarshipType: string;
    ScholarshipSubType: string;
    ScholarshipAmount: number;
    GameEventName: string;
    AdmissionSession: string;
    CurrentYear: number;
};



const ScholarshipRequest = () => {

    const labels: string[] = [
        "Current Scholarship Type",
        "Category",
        "Amount",
        "Game / Activity Name",
        "Admission Session",
        "Current Year",
    ];


    const yearResult = ["Avaling", "Processing", "Not Started"];

    const message = ""
    // const message = "Scholarship for year 2 has already been Availed"

    const md = useMediaQuery('(min-width:1200px)');

    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number }[] };

    const { data: session } = useSession();
    const [registerationNumber, setRegisterationNumber] = useState<number>(0);
    const [yearWiseStatus, setYearWiseStatus] = useState<any>();
    const [finalMessageObj, setFinalMessageObj] = useState<finalMessageObjType>();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<any>(null);
    const isDataFetched = useRef(false);
    const [linearLoading, setLinearLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [onSubmitMessage, setOnSubmitMessage] = useState<{ status: "success" | "error"; message: string } | null>(null);
    const [scholarshipDetailsData, setScholarshipDetailsData] = useState<any>(null);

    const asyncro = () => {

        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(true)
            }, 5000);
        })
    }

    const submitContinuationRequest = async () => {

        if (finalMessageObj?.CanPutRequest == 0)
            return;
        setLinearLoading(true);
        const formData = {
            VId: registerationNumber,
            InputData: {
                Year: String(finalMessageObj?.Year),
                TermID: String(finalMessageObj?.Term)
            }
        }

        try {
            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await SubmitScholarshipContinuationRequest(formData);

            let splitValue = String(session.user.token).split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");

            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            console.log("parsedData", parsedData[0]);
            if (parsedData[0]?.Status === "Success") {
                setOnSubmitMessage({ status: "success", message: parsedData[0]?.Message });
            }
            else {
                setOnSubmitMessage({ status: "error", message: parsedData[0]?.Message });
            }
        } catch (error) {
            setError(error);
        }
        finally {
            setLinearLoading(false);
            setOpen(true);

        }


        // setLinearLoading(true);
        // try {
        //     await asyncro();
        //     setOnSubmitMessage({ status: "success", message: "Request submitted successfully" });
        // } catch (error) {
        //     setError(error);
        // } finally {
        //     setLinearLoading(false);
        //     setOpen(true);
        // }




    }


    const fetchData = async () => {

        const formData = {
            VId: registerationNumber
        };
        try {

            if (isDataFetched.current) return;

            setLoading(true);
            setError(null);
            if (!session?.user?.token) throw new Error("Session token is missing");

            const response1 = await CommonGetAPIs(formData, `GetStudentScholarshipTermWiseDetails`);
            const response2 = await CommonGetAPIs(formData, `GetApplicableForScholarshipRequest`);
            const response3 = await CommonGetAPIs(formData, `GetStudentScholarship`);

            let splitValue = String(session.user.token).split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData1 = decryptDataforResponse(response1.ApiData, splitValue[1]);
            const decryptedData2 = decryptDataforResponse(response2.ApiData, splitValue[1]);
            const decryptedData3 = decryptDataforResponse(response3.ApiData, splitValue[1]);

            const parsedData1 = JSON.parse(decryptedData1);
            const parsedData2 = JSON.parse(decryptedData2);
            const parsedData3 = JSON.parse(decryptedData3);
            if (!Array.isArray(parsedData1) && !Array.isArray(parsedData2)) throw new Error("Parsed data is not an array");

            console.log("yearWiseStatus", parsedData1);
            setYearWiseStatus(parsedData1[0]);
            console.log("finalObj", parsedData2);
            setFinalMessageObj(parsedData2[0]);
            console.log("scholarshipDetails", parsedData3);
            setScholarshipDetailsData(parsedData3[0]);

        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
            isDataFetched.current = true;
        }
    };

    useEffect(() => {
        fetchData();

    }, []);








    useEffect(() => {
        setRegisterationNumber(profilee.profileData[0]?.registerationNumber);
    }, [profilee])

    return (
        <>

            <Breadcrumb title="Scholarship Continuation Request" items={[ { title: "Home", to: "/dashboard" }]} />
            {linearLoading && <LinearProgress color="primary" sx={{ height: 6, bgcolor: grey[200] }} />}
            {
                loading ? <Loading /> :
                    error ? <Box sx={{ bgcolor: "background.paper", width: "100%", p: 4 }}><Typography color="error" textAlign="center" variant="h6" fontWeight={600}>{error}</Typography></Box> :
                        <>
                            <Box sx={{ display: "grid", gridTemplateColumns: { lg: "8fr 3fr", md: "1fr" }, gap: 2 }}>
                                <Box sx={{
                                    bgcolor: "background.paper",
                                    display: "flex",
                                    p: 3,
                                    borderRadius: 1.5,
                                    boxShadow: "0px 0px 5px rgba(0,0,0,0.1)",
                                    gap: 2,
                                    flexDirection: "column"

                                }}>
                                    <Box sx={{ width: "100%", p: 1, px: 1.5, color: "secondary.main", bgcolor: "secondary.light", borderRadius: 1.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <Typography sx={{ width: "100%", color: "secondary.main", bgcolor: "secondary.light", borderRadius: 1.5 }} variant="body1" fontWeight={600}>Scholarship Details</Typography>
                                        <School />
                                    </Box>
                                    {/* <Typography sx={{ width: "100%", p: 1, px: 2, color: "secondary.main", bgcolor: "secondary.light", borderRadius: 1.5 }} variant="body1" fontWeight={600}></Typography> */}
                                    <Box sx={{
                                        display: "grid"
                                        , gridTemplateColumns: {
                                            xs: "1fr",       // single column for small screens
                                            md: "1fr 1fr",   // two columns from md and up
                                        },
                                        gridTemplateRows: {
                                            xs: "auto",                     // rows adjust naturally in xs
                                            md: "repeat(3, auto)",          // exactly 3 rows in md+
                                        },
                                        columnGap: 4,
                                        rowGap: 2,
                                        p: 2,
                                    }}>

                                        {!(scholarshipDetailsData?.statusCode == 1) ? (
                                            Object.values(scholarshipDetailsData ?? {}).map((item: any, index) => (
                                                <Box key={index} sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                                                    <Typography color="primary.main" variant="body1" fontWeight={600}>
                                                        {labels[index]}:
                                                    </Typography>
                                                    <TextField aria-readonly size="small" value={item} />
                                                </Box>
                                            ))
                                        ) : (
                                            <Typography color="error" fontWeight={600} variant="body1">
                                                No Detail Found
                                            </Typography>
                                        )}

                                    </Box>
                                </Box>
                                <Box sx={{ bgcolor: "background.paper", p: 3, borderRadius: 1.5, boxShadow: "0px 0px 5px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", gap: 3 }}>

                                    <Box sx={{ width: "100%", p: 1, px: 1.5, color: "secondary.main", bgcolor: "secondary.light", borderRadius: 1.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <Typography sx={{ width: "100%", color: "secondary.main", bgcolor: "secondary.light", borderRadius: 1.5 }} variant="body1" fontWeight={600}>Scholarship Status (Year wise)</Typography>
                                        <CalendarMonth />
                                    </Box>

                                    <Box sx={{ px: { md: 10, lg: 0 }, width: "100%", display: "flex", flexDirection: { xs: "column", md: "row", lg: "column" }, justifyContent: "space-between", alignItems: "center" }}>
                                
                                        {yearWiseStatus && Object.keys(yearWiseStatus).map((key: string, index: number) => (
                                            <Card key={index} sx={{ p: 1, width: { xs: "90%", md: "auto", lg: "80%" }, bgcolor: "background.paper", display: "flex", justifyContent: "space-between", gap: 1, alignItems: "center", mb: { xs: 2, md: 0, lg: 2 } }}>
                                                <Typography color="primary.main" variant="body1" paddingX={1} fontWeight={600}>Year - {key}</Typography>
                                                <Chip label={yearWiseStatus[key]} color={yearWiseStatus[key] === "Avaling" ? "success" : yearWiseStatus[key] === "Processing" ? "warning" : "default"} sx={{ letterSpacing: 0.5 }} />
                                            </Card>
                                        ))}
                                    </Box>
                                    {!md && <>
                                        {
                                            finalMessageObj?.CanPutRequest == 0 ? <Typography sx={{ p: 1, px: 2, borderRadius: 1, bgcolor: "info.light", width: { md: "fit-content" }, alignSelf: "center" }} color="info.main" fontWeight={600} variant="body1">{finalMessageObj?.Message ?? "No message found "}</Typography>
                                                : <Button disabled={linearLoading} onClick={submitContinuationRequest} sx={{ width: "fit-content", bgcolor: "primary.main", "&:hover": { bgcolor: "primary.dark" }, alignSelf: "center", letterSpacing: 0.5 }} variant="contained">Apply for year {finalMessageObj?.Year}</Button>

                                        }
                                    </>}

                                </Box>
                            </Box>
                            {md && <Box sx={{ bgcolor: "background.paper", display: "flex", justifyContent: "center", alignItems: "center", mt: 3, p: 2, borderRadius: 1.5, boxShadow: "0px 0px 5px rgba(0,0,0,0.1)" }}>
                                {
                                    finalMessageObj?.CanPutRequest == 0 ? <Typography sx={{ p: 1, px: 2, borderRadius: 1, bgcolor: "info.light", width: { md: "fit-content" }, alignSelf: "center" }} color="info.main" fontWeight={600} variant="body1">{finalMessageObj?.Message ?? "No message found "}</Typography>
                                        : <Button disabled={linearLoading} onClick={submitContinuationRequest} sx={{ width: "fit-content", bgcolor: "primary.main", "&:hover": { bgcolor: "primary.dark" }, alignSelf: "center", letterSpacing: 0.5 }} variant="contained">Apply for year {finalMessageObj?.Year}</Button>

                                }
                            </Box>}
                            <Snackbar
                                open={open}
                                autoHideDuration={4000}
                                onClose={() => setOpen(false)}
                                anchorOrigin={{ vertical: "top", horizontal: "center" }}
                            >
                                <Alert
                                    onClose={() => setOpen(false)}
                                    severity={onSubmitMessage?.status === "success" ? `success` : `error`}
                                    sx={{ width: "100%" }}
                                >
                                    {onSubmitMessage?.message ?? "Something went wrong"}
                                </Alert>
                            </Snackbar>
                        </>

            }
        </>
    )

}

export default ScholarshipRequest;