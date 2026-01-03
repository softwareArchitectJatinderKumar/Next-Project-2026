"use client"
import Breadcrumb from "@/app/dashboard/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb"
import { Box, Chip, useTheme } from "@mui/material"
import InventryCard from "./inventryCard";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useEffect, useRef, useState } from "react";
import { getInventryRecord } from "@/app/actions/StudentAccounts/inventryrecord/getInventryRecord";
import { useSelector } from "react-redux";
import { ProfileState } from "@/store/store";
import { grey } from "@mui/material/colors";
import Loading from "@/app/loading";


const Center = () => {


    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number }[] };

    const { data: session } = useSession();
    const [loading, setLoading] = useState(false); const [error, setError] = useState<any>(null);
    const [allInventry, setAllInventry] = useState<any>();
    const [registerationNumber, setRegisterationNumber] = useState(0);

    const isDataFetched = useRef(false);
    const fetchData = async () => {
        try {
            console.log("registerationNumber", registerationNumber);
            if (isDataFetched.current) return;

            setLoading(true);
            setError(null);
            if (!session?.user?.token) throw new Error("Session token is missing");

            const response1 = await getInventryRecord(registerationNumber);

            let splitValue = String(session.user.token).split("NEXT2121ANG");
            if (!splitValue[1]) throw new Error("Invalid token format");
            const decryptedData1 = decryptDataforResponse(response1.ApiData, splitValue[1]);

            const parsedData1 = JSON.parse(decryptedData1);
            if (!Array.isArray(parsedData1)) throw new Error("Parsed data is not an array");
            const sortedData1 = parsedData1.sort((a: any, b: any) => a.ItemName.length - b.ItemName.length);
            setAllInventry(sortedData1);
            console.log("data", parsedData1);
        } catch (err) {
            setError("Failed to fetch messages.");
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


    const theme = useTheme();
    return (
        <>
            <Breadcrumb title="Inventry Record" items={[ { title: "Home", to: "/dashboard" }]} />

            {loading ? <Loading /> :

                <Box sx={{ p: 2, bgcolor: theme.palette.background.paper, mt: 2, display: "flex", flexDirection: "column", flexWrap: "wrap", alignItems: "right", gap: 2 }}>
                    <Chip label={`Total Items- ${allInventry?.length == 1 && allInventry[0]?.message ? "0" : allInventry?.length}`} sx={{ letterSpacing: 1, width: "fit-content", bgcolor: theme.palette.secondary.main, color: theme.palette.secondary.contrastText }} />
                    {allInventry?.length === 1 &&
                        (allInventry[0]?.message || Object.keys(allInventry[0] || {}).length < 3) ? <Box sx={{ display: "flex", color: grey[400], alignItems: "center", justifyContent: "center", height: "100%" }}><h1>No Inventry Record Found</h1>
                    </Box> :

                        <Box sx={{ alignItems: "flex-start", p: 1.5, width: "100%", bgcolor: theme.palette.background.paper, display: "flex", flexDirection: { xs: "column", md: "row" }, flexWrap: "wrap", AlignItems: { xs: "center", md: "flex-start" }, justifyContent: "flex-start", gap: { xs: 1, md: 7 } }}>
                            {allInventry?.map((item: any, index: number) => <InventryCard key={index} item={item} />)}
                        </Box>
                    }
                </Box>
            }



        </>
    )
}

export default Center