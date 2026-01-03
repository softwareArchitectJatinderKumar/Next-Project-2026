"use client"

import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb"
import { CurrencyRupeeSharp, KeyboardArrowDown, KeyboardArrowRight, Place, Route } from "@mui/icons-material"
import { Alert, Autocomplete, Box, Button, Checkbox, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Divider, FormControlLabel, Icon, IconButton, Radio, RadioGroup, TextField, Typography, useTheme } from "@mui/material"
import StationCard from "./StationCard"
import { Profiler, useEffect, useRef, useState } from "react"
import { ProfileState } from "@/store/store";
import { useSelector } from "react-redux";
import { useSession } from 'next-auth/react';
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt"
import { GetBusRoute } from "@/app/actions/StudentAccounts/transportpreference/getBusRoute"
import { GetPickUpStation } from "@/app/actions/StudentAccounts/transportpreference/getPickUpStation"
import { common, grey } from "@mui/material/colors"
import { GetChargeTransportPreference } from "@/app/actions/StudentAccounts/transportpreference/getChargeTransportPreference"
import { GetTransportSession } from "@/app/actions/StudentAccounts/transportpreference/getTransportSession"
import TickAndSubmit from "./TickAndSubmit"
import { CommonGetAPIs } from "@/app/actions/StudentAccounts/transportpreference/commonGetAPIs"
import Loading from "@/app/loading"
import { SubmitTransportPreference } from "@/app/actions/StudentAccounts/transportpreference/submitTransportPreference"
import { Trans } from "react-i18next"
import { pick, set } from "lodash"
import { all } from "axios"
import { sub } from "date-fns"






const clauses = [
    "I shall abide by all the provisions of the Lovely Professional University Act, Statutes, Ordinances, Regulations, Rules, Orders, Instructions, Information, Guidelines, Manuals, Code, Circulars etc. in force and as amended from time to time (hereinafter jointly referred to as “the Provisions”) of and/or framed by the Lovely Professional University and Lovely International Trust and their Institutes, Schools, Departments, Divisions, Centers, other constituent units, establishments and facilities including hostels, transportation etc. and concerned authorities, officers, assigns and employees (hereinafter referred to as “the University”). The University will be at liberty to impose any penalty or disciplinary action(s) on me if found guilty of misconduct, indiscipline, disobedience, or malpractice within or outside the University premises, or any act detrimental to the University's interest. In such cases, the University may discontinue my stay and I shall not be entitled to any refund of fees and shall be liable to pay pending dues and penalties.",
    "I shall avail the transport facility for the full academic session (i.e., two semesters). If I withdraw this facility during the session, I shall still be liable to pay the full year's fee and charges.",
    "I shall board the transport vehicle only from my assigned boarding point. Boarding from another route may result in disciplinary action and/or penalty.",
    "I shall carry my transport identity card at all times while using the transport. The University reserves the right to check it, and failure to produce it may lead to disciplinary action.",
    "I understand that ragging is a criminal offence and strictly prohibited. I shall not indulge in ragging in any form, and if found guilty, I may face rustication/expulsion and legal action.",
    "I shall be liable for any damage caused by me to the transport vehicle or University property, individually or jointly, and may face disciplinary action.",
    "The University shall not be liable for any damage, loss, accident, or mishap suffered by me during transit.",
    "I shall make necessary adjustments to my transport facility as per the University's requirements at any time.",
    "I shall pay transport charges/fees for industrial visits, tours, bridge courses, workshops, training, placements, or other events as specified by the University.",
    "The University reserves the right to inspect transport vehicles at any time within or outside its premises.",
    "All transport-related charges and fees are subject to revision by the University.",
    "For any unforeseen issues not covered in this undertaking, the University may take appropriate decisions that shall be final and binding.",
    "I declare that all information provided by me is true and complete. If any statement is found incorrect, I shall face disciplinary/legal action and forfeiture of fees.",
    "The University reserves the right to frame, amend, revoke, or repeal the Provisions including timings and boarding points, which shall be binding.",
    "Jurisdiction for all disputes shall lie with the Courts in Jalandhar or Kapurthala district."
];


type busRoute = {
    CityFullName: string,
    RouteId: string
}
type pickupStation = {
    stationname: string,
    stationid: string
}
type TransportSession = {
    TransportSessionID: string,
    TransportSession: string
}

const TransportPreferenceView = () => {

    console.log("Rendering........");
    const { data: session } = useSession();

    const [openTerms, setOpenTerms] = useState(true);
    const [station, setStation] = useState<pickupStation>({ stationname: "", stationid: "" });
    const [busRoute, setBusRoute] = useState<busRoute | null>(null);
    const [transportSession, setTransportSession] = useState<TransportSession | null>(null);
    const [charges, setCharges] = useState<number | null>(null);
    const [studentInfo, setStudentInfo] = useState<any | null>(null);
    const [allTransportSession, setAllTransportSession] = useState<any[] | null>(null);
    const [allBusRoute, setAllBusRoute] = useState<busRoute[] | null>(null);
    const [allPickupStations, setAllPickupStations] = useState<pickupStation[] | null>(null);
    const [registerationNumber, setRegisterationNumber] = useState<number>(0);
    const [pickupLoading, setPickupLoading] = useState<boolean>(false);
    const [SubmittedRoute, setSubmittedRoute] = useState<any | null>(null);
    const [message, setMessage] = useState<any | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number }[] };
    const fetchBusRouteRef = useRef(false);
    const fetchStudentInfoRef = useRef(false);
    const fetchTransportSessionRef = useRef(false);

      const [open, setOpen] = useState(false);
      const [dialogOpen,setDialogOpen]=useState(false);
    const [responseMessage, setResponseMessage] = useState<{ message?: string; statusCode?: any } >({});


    const idToArrayMap = useRef<Map<string, any[]>>(new Map());

    // Example usage:
    // idToArrayMap.current.set("someId", [/* array values */]);
    // const arr = idToArrayMap.current.get("someId");


    const pickupRef = useRef<Map<string, HTMLElement | null>>(new Map());

    const setInView = () => {

        const map = getMap();
        const element = map.get(station.stationid);
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });


    }

    const getMap = () => {

        return pickupRef.current;



    }

    const theme = useTheme();
    useEffect(() => {
        setRegisterationNumber(profilee.profileData[0]?.registerationNumber);
    }, [profilee])


    const fetchingBusRoutes = async () => {


        if (fetchBusRouteRef.current)
            return

        const formData = {
            VId: registerationNumber
        }
        try {

            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await CommonGetAPIs(formData, `GetBusRouteForTransportPreference`);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log(parsedData);
            setAllBusRoute(parsedData.filter((route: busRoute, index: number) => index !== 0));
        } catch (error) {
            console.log(error);
        }
        finally {
            fetchBusRouteRef.current = true;
        }

    }
    const fetchingPickupStations = async () => {



        const formData = {
            VId: registerationNumber,
            InputData: {
                RouteId: busRoute?.RouteId
            }
        }
        try {
            setPickupLoading(true);
            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await CommonGetAPIs(formData, `GetPickupPointForTransportPreference`);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log(parsedData);
            setAllPickupStations(parsedData.filter((_, index: number) => index !== 0));
            SubmittedRoute && setStation(parsedData?.find(station => station.stationid == String(SubmittedRoute?.Stationid)) ?? { stationname: "", stationid: "" });

        } catch (error) {
            console.log(error);
        }
        finally {
            setPickupLoading(false);
        }

    }
    const fetchingTransportCharge = async () => {
        console.log(station);
        const formData = {
            VId: registerationNumber,
            InputData: {
                Stationid: String(station?.stationid)
            }
        }
        try {

            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await CommonGetAPIs(formData, `GetChargesTransportPreference`);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log(parsedData);
            // setAllPickupStations(parsedData.filter((_, index: number) => index !== 0));
            setCharges(parsedData[0]?.AnnualFee);
        } catch (error) {
            console.log(error);
        }
        finally {

        }

    }
    const fetchingTransportSession = async () => {
        console.log(fetchTransportSessionRef.current);
        if (fetchTransportSessionRef.current) return;
        const formData = {
            VId: registerationNumber,
        }
        try {

            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await CommonGetAPIs(formData, `GetTransportSession`);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log(parsedData);
            // setAllPickupStations(parsedData.filter((_, index: number) => index !== 0));
            setAllTransportSession(parsedData);
        } catch (error) {
            console.log(error);
        }
        finally {
            fetchTransportSessionRef.current = true;
            console.log(fetchTransportSessionRef.current);
        }

    }
    const fetchingStudentInfoSession = async () => {

        if (fetchStudentInfoRef.current) return;

        const formData = {
            VId: registerationNumber,
        }
        try {

            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await CommonGetAPIs(formData, `GetStudentInfoTransportSession`);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log("student Info", parsedData);
            // setAllPickupStations(parsedData.filter((_, index: number) => index !== 0));
            // setAllTransportSession(parsedData);
            setStudentInfo(parsedData[0]);
        } catch (error) {
            console.log(error);
        }
        finally {
            fetchStudentInfoRef.current = true;

        }

    }
    const alreadySubmittedRequest = async () => {

        // if (fetchStudentInfoRef.current) return;

        const formData = {
            VId: registerationNumber,
            InputData: {
                TransportSession: String(transportSession?.TransportSessionID)
            }
        }
        try {

            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await CommonGetAPIs(formData, `AlreadySubmittedTransportPreference`);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            // parsedData[0] = { "RouteId": "16", "Stationid": "1105" };
            console.log("student Info", parsedData);

            // setAllPickupStations(parsedData.filter((_, index: number) => index !== 0));
            // setAllTransportSession(parsedData);
            if (
                // true
                parsedData.length > 0 &&
                typeof parsedData[0] === "object" &&
                "RouteId" in parsedData[0] &&
                "Stationid" in parsedData[0]
            ) {

                setSubmittedRoute(parsedData[0]);
                // setBusRoute(allBusRoute?.find(route => route.RouteId == String(16)) ?? null);

                setBusRoute(allBusRoute?.find(route => route.RouteId == String(parsedData[0].RouteId)) ?? null);
                // setStation(allPickupStations?.find(station => station.stationid == String(parsedData[0]?.Stationid)) ?? { stationname: "", stationid: "" });
                return true;
            } else {
                return false;
            }
        } catch (error) {
            console.log(error);

        }
        finally {
            fetchStudentInfoRef.current = true;

        }

    }
    const allotedSubmitRequest = async () => {

        // if (fetchStudentInfoRef.current) return;

        const formData = {
            VId: registerationNumber,
            InputData: {
                TransportSession: String(transportSession?.TransportSessionID)
            }
        }
        try {

            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await CommonGetAPIs(formData, `AlreadyHadTransportPreferenceRequest`);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log("student Info", parsedData);
            // setAllPickupStations(parsedData.filter((_, index: number) => index !== 0));
            // setAllTransportSession(parsedData);
            if (
                parsedData.length > 0 &&
                typeof parsedData[0] === "object" &&
                "RouteId" in parsedData[0] &&
                "Stationid" in parsedData[0]
            ) {
                setSubmittedRoute(parsedData[0]);
                setBusRoute(allBusRoute?.find(route => route.RouteId == String(parsedData[0]?.RouteId)) ?? null);
                // setStation(allPickupStations?.find(station => station.stationid == String(parsedData[0]?.Stationid)) ?? { stationname: "", stationid: "" });
                return true;
            } else {
                return false;
            }
        } catch (error) {
            console.log(error);

        }
        finally {
            fetchStudentInfoRef.current = true;

        }

    }
    const announcementMessage = async () => {

        // if (fetchStudentInfoRef.current) return;

        const formData = {
            VId: registerationNumber,
            InputData: {
                Subject: "Transport Allotment",
                Announcement: "Dear Student, Your Request is on HOLD. Confirmation regarding allocation of seat will be sent in your UMS within 2 days.",
                AnnouncementBy: "Administrator"
            }
        }


        try {

            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await CommonGetAPIs(formData, `AnnoucementMessageTransportPreference`);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log("Announement", parsedData);
            // setAllPickupStations(parsedData.filter((_, index: number) => index !== 0));
            // setAllTransportSession(parsedData);
            setMessage(parsedData[0]);
        } catch (error) {
            console.log(error);

        }
        finally {
            fetchStudentInfoRef.current = true;

        }

    }
    const submittingTransportApplication = async () => {

        // if (fetchStudentInfoRef.current) return;

        const formData = {
            VId: registerationNumber,
            InputData: {
                RouteId: busRoute?.RouteId,
                Stationid: String(station?.stationid),
                TransportSession: String(transportSession?.TransportSessionID)
            }
        }
        try {

            if (!session?.user?.token) throw new Error("Session token is missing");

            const response = await SubmitTransportPreference(formData);
            let splitValue = String(session.user.token)?.split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);

            if (!Array.isArray(parsedData)) throw new Error("Parsed data is not an array");
            console.log("student submitted", parsedData);
            setResponseMessage(pick(parsedData[0], ['message', 'statusCode']));
            setStudentInfo(parsedData[0]);
        } catch (error) {
            console.log(error);
        }
        finally {
            // fetchStudentInfoRef.current = true;
            setDialogOpen(false)
            setOpen(true);
            

        }

    }

  const onRenderCallback: React.ProfilerOnRenderCallback = (
  id,
  phase,
  actualDuration,
  baseDuration,
  startTime,
  commitTime
) => {
  console.log({ id, phase, actualDuration, baseDuration, startTime, commitTime });
};
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            await fetchingStudentInfoSession();
            await fetchingTransportSession();
            setLoading(false);
        };
        fetchData();
    }, [])


    useEffect(() => {



        const runAll = async () => {

            await fetchingBusRoutes();
            if (!transportSession) return;
            const boolResult = await alreadySubmittedRequest();
            if (boolResult) {
                console.log(SubmittedRoute);
                const boolResult = await allotedSubmitRequest();
                if (boolResult) {
                    console.log(SubmittedRoute);
                }
                announcementMessage();
            }




        };

        runAll();
    }, [transportSession]);

    useEffect(() => {
        if (!station.stationid) return
        fetchingTransportCharge();
        setInView();
    }, [station])

    useEffect(() => {

        if (!busRoute) return

        fetchingPickupStations();
    }, [busRoute])
    return (
        <>

            <Breadcrumb title="Transport Preference" />

            {!loading ?

                <Box sx={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 1 }}>
                    <Box
                        sx={{
                            width: "100%",
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 2,
                            bgcolor: "background.paper",
                            p: 1.5,
                        }}
                    >
                        {/* First row - two 50% width boxes */}
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 1,
                                p: 1,
                               
                                bgcolor:""
                            }}
                        >
                            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                                <Chip label="Verification ID" size="small" sx={{ borderRadius: .5 }} />-
                                <Typography variant="body1" sx={{ fontWeight: "bold" }}>{studentInfo?.RegisterationNumber}</Typography>
                            </Box>
                            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                                <Chip label="User" size="small" sx={{ borderRadius: .5 }} />-
                                <Typography variant="body1" sx={{ fontWeight: "bold" }}>{studentInfo?.Name}</Typography>
                            </Box>
                        </Box>

                        <Box sx={{ gridColumn: "span 1", alignContent: "center", p: 1 }}>
                            <Autocomplete
                                options={allTransportSession ?? []}
                                getOptionLabel={(session) => session.TrasportSession}

                                isOptionEqualToValue={(option, value) =>
                                    option.TransportSessionID === value.TransportSessionID
                                }
                                onChange={(_, value) => {
                                    const selectedSession = allTransportSession?.find(
                                        (session: any) => session.TransportSessionID == value.TransportSessionID
                                    ) ?? null;
                                    console.log(selectedSession, value);
                                    setTransportSession(selectedSession);
                                }}
                                renderInput={(params) => <TextField {...params} label="Select Transport Session" />}
                            />
                        </Box>

                        {/* Second row - full width box */}
                        {message?.statusCode
                            == 0 && <Box sx={{ gridColumn: "span 2", bgcolor: "success.light", p: 2, pt: 1, }}>
                                <Typography variant="body2" color="success.dark" marginBottom={.5}>Important Message </Typography>
                                <Typography variant="h6">{message?.message}</Typography>
                            </Box>}
                    </Box>
                    <Box sx={{ width: "100%", bgcolor: "background.paper", p: 2, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 4 }}>
                        {/* <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between" }}>
                            <Chip label={`Verification ID - ${studentInfo?.RegisterationNumber}`} size="small" sx={{ bgcolor: "secondary.light", color: "secondary.main", borderRadius: .5 }} />
                            <Chip label={`UserName - ${studentInfo?.Name}`} size="small" sx={{ bgcolor: "secondary.light", color: "secondary.main", borderRadius: .5 }} />
                        </Box> */}

                        {/* <Box sx={{ width: "100%" }}>
                            
                            <Typography variant="body1" component="legend" sx={{ mb: .2, fontWeight: "bold" }}>
                                Transport Session
                            </Typography>

                            
                            <RadioGroup
                                aria-labelledby="transport-session-label"
                                name="transportSession"
                                onChange={(_, value) => {
                                    const selectedSession = allTransportSession?.find(
                                        (session: any) => session.TransportSessionID == value
                                    ) ?? null;
                                    setTransportSession(selectedSession);
                                }}
                                sx={{
                                    width: "100%",
                                    display: "flex",
                                    flexDirection: { xs: "column", sm: "row" }, // stacked on small screens, row on larger
                                    alignItems: "center",
                                    gap: 2,

                                }}
                            >
                                {allTransportSession?.map((session: any, index: number) => (
                                    <FormControlLabel
                                        key={index}
                                        value={session.TransportSessionID}
                                        control={<Radio />}
                                        label={
                                            <Chip
                                                label={session.TrasportSession}
                                                sx={{
                                                    bgcolor: "primary.light",
                                                    color: "primary.main",
                                                    borderRadius: 0.5,
                                                    fontWeight: "medium",
                                                    px: 2,
                                                    py: 0.5,
                                                }}
                                            />
                                        }
                                        sx={{ m: 0 }} // Remove default margin to control spacing with gap
                                    />
                                ))}
                            </RadioGroup>

                          
                            {false && (
                                <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1 }}>
                                    {""}
                                </Typography>
                            )}
                        </Box> */}

                        <Box sx={{ p: { xs: .5, md: 3 }, width: "100%", bgcolor: "background.paper", justifyContent: "space-between", alignItems: "center", display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 1 }}>

                            <Box sx={{ width: { xs: "100%", md: "60%" }, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 1 }}>

                                <Box sx={{ p: 2, display: "flex", alignItems: "center", width: "100%" }}>
                                    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                                        <Typography variant="h6">College</Typography>
                                        <Box sx={{ bgcolor: "secondary.main", justifyContent: "space-between", p: .5, height: 140, borderRadius: 1, display: "flex", gap: .5, flexDirection: "column", alignItems: "center" }}>
                                            <Place htmlColor="white" />
                                            <Place htmlColor="white" />
                                        </Box>
                                        <Typography variant="h6">Home</Typography>
                                    </Box>
                                    <Box sx={{ height: 2, width: "100%", bgcolor: grey[300], mx: 2, display: { xs: "none", md: "block" }, borderRadius: 1 }} />
                                    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: .5 }}>
                                        <Autocomplete
                                            disablePortal
                                            disabled={(SubmittedRoute || !transportSession) ? true : false}
                                            id="combo-box-demo"
                                            options={allBusRoute ?? []}
                                            getOptionLabel={(option) => (option.CityFullName.split("::").reverse().join("-"))}
                                            onChange={(event: any, newValue: any) => setBusRoute(newValue)}
                                            value={busRoute} // 👈 pre-selected value
                                            sx={{ width: { xs: 200, md: 300 } }}
                                            renderInput={(params: any) => <TextField {...params} label={!transportSession ? "please select Transport session" : "Select Bus Route"} />}
                                        />
                                        {/* {busRoute && <Typography sx={{ pr: 2 }} color="primary" variant="body2">{"Route Id - " + busRoute.RouteId}</Typography>} */}
                                    </Box>


                                </Box>
                                {charges && <Box sx={{ width: "100%", bgcolor: "background.default", p: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <Typography variant="body1" fontWeight="bold" paddingX={2}>{"Bus Route - " + busRoute?.CityFullName.split("::").reverse().join(",") + " | Pickup Point - " + station?.stationname}</Typography>
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            fontWeight: 500,
                                            letterSpacing: 0.5,
                                            p: 2,
                                            bgcolor: "primary.main",
                                            color: "background.paper",
                                            borderRadius: 1,
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: .5
                                        }}
                                    >
                                        <CurrencyRupeeSharp />
                                        {(charges ?? "...")}{"/-"}
                                    </Typography>
                                </Box>}
                            </Box>
                            <Box sx={{ borderRadius: 1, bgcolor: "secondary.light", height: 350, minWidth: { xs: "100%", md: 350 }, p: 2, display: "flex", gap: 2, flexDirection: "column", alignItems: "center" }}>
                                <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <Typography variant="h6" sx={{ px: 1 }}>Select pickup point</Typography>
                                    {allPickupStations && <Chip label={"Total - " + allPickupStations?.length} size="small" sx={{ borderRadius: .5 }} />
                                    }
                                </Box>
                                <Box
                                    sx={{
                                        bgcolor: "background.paper",
                                        borderRadius: 1,
                                        p: 1,
                                        width: "100%",
                                        flex: 1,
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: `${allPickupStations ? "flex-start" : "center"}`,
                                        alignItems: "center",
                                        gap: 2,
                                        overflow: "auto",
                                        // 👈 optional, so scrollbar shows
                                        "&::-webkit-scrollbar": {
                                            width: 8,
                                        },
                                        "&::-webkit-scrollbar-track": {
                                            backgroundColor: "#f1f1f1",
                                            borderRadius: 8,
                                        },
                                        "&::-webkit-scrollbar-thumb": {
                                            backgroundColor: "#888",
                                            borderRadius: 8,
                                        },
                                        "&::-webkit-scrollbar-thumb:hover": {
                                            backgroundColor: "#555",
                                        },
                                    }}
                                >
                                    {pickupLoading ? <CircularProgress /> : busRoute ? allPickupStations?.map((option: pickupStation, index: number) => (
                                        <StationCard

                                            ref={(node: HTMLElement | any) => {

                                                const maps = getMap();

                                                if (node) {
                                                    maps.set(option.stationid, node);   // mount
                                                } else {
                                                    maps.delete(option.stationid);      // unmount
                                                }

                                            }}
                                            key={option.stationid}
                                            setStation={setStation}
                                            selected={station.stationid === option.stationid}
                                            stationName={option.stationname}
                                            stationId={option.stationid}
                                            disabled={SubmittedRoute ? true : false}
                                        />
                                    )) : <>
                                        <Typography variant="h4" sx={{
                                            color: grey[300],
                                            // extra safety for long strings
                                        }}>Just Select</Typography>
                                        <Typography variant="h4" sx={{
                                            color: grey[300],
                                            // extra safety for long strings
                                        }}>{`${!transportSession ? "transport session" : "Bus Route"} `}</Typography>

                                    </>}
                                </Box>

                            </Box>

                        </Box>


                        <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 1, p: 2 }}>
                            <Alert severity="info"
                                sx={{ cursor: "pointer", }}
                                onClick={() => {
                                    setOpenTerms((pre) => !pre)
                                }}
                                action={
                                    <IconButton
                                        aria-label="close"
                                        color="inherit"
                                        size="small"

                                    >
                                        {openTerms ? <KeyboardArrowDown width={20} /> : <KeyboardArrowRight width={20} />}
                                    </IconButton>
                                }
                            >Offical Transport Undertaking Announcement</Alert>

                            {openTerms && <Box
                                sx={{
                                    p: 3,
                                    border: `2px solid ${grey[400]}`,
                                    borderRadius: 1.5,
                                    backgroundColor: theme.palette.mode === 'light' ? grey[50] : grey[900],
                                    boxShadow: 2,
                                    wordSpacing: '0.1em', // 👈 Adds subtle spacing between words
                                }}


                            >
                                <Box sx={{ display: "flex", alignItems: "center", mb: 1, flexWrap: "wrap" }}>
                                    <Typography variant="body1" component="span">
                                        I
                                    </Typography>
                                    <Chip
                                        label={studentInfo?.Name}
                                        sx={{ mx: 1, borderRadius: .5, fontWeight: "bold", bgcolor: "primary.light", color: "primary.main" }}
                                    />
                                    <Typography variant="body1" component="span">
                                        S/O D/O
                                    </Typography>
                                    <Chip
                                        label={studentInfo?.Fathername}
                                        sx={{ mx: 1, borderRadius: .5, fontWeight: "bold", bgcolor: "secondary.light", color: "secondary.main" }}
                                    />
                                    <Typography variant="body1" component="span">
                                        hereby undertake that:
                                    </Typography>
                                </Box>

                                {clauses.map((text, index) => (
                                    <Box
                                        key={index}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: 1,
                                            mb: 2,
                                        }}
                                    >
                                        <Chip
                                            size="small"
                                            label={index + 1}
                                            sx={{
                                                bgcolor: theme.palette.mode === 'light' ? grey[300] : grey[800],
                                                color: theme.palette.mode === 'light' ? grey[800] : grey[100],
                                            }}
                                        />
                                        <Typography variant="body1" sx={{ flex: 1 }}>{text}</Typography>
                                    </Box>
                                ))}

                            </Box>
                            }

                        </Box>
                        {!SubmittedRoute &&
                        <Profiler id="TickAndSubmit" onRender={onRenderCallback}>
                        <TickAndSubmit busRoute={busRoute} transportSession={transportSession} station={station} submittingTransportApplication={submittingTransportApplication} message={responseMessage} open={open} setOpen={setOpen} dialogOpen={dialogOpen} setDialogOpen={setDialogOpen}/>
                         
                        </Profiler>
                        }
                    </Box>
                </Box>
                : <Loading />}
        </>
    )
}

export default TransportPreferenceView

