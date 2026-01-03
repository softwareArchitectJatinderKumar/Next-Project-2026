"use client"
import { useEffect, useState } from "react";
import { Guideline } from "@/app/api/interfaces/academicaffair/scholarDashboard/interfaces";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { getGuidelines } from "@/app/actions/academicActions/ScholarDashboard";
import { Grid, useTheme } from "@mui/material";
import GuidelinesTile from "./GuidlinesTile";
const Guidelines = () => {
    const [guidelines,setGuidelines]=useState<Guideline[]>([]);
    const { data: session } = useSession();
    const theme = useTheme();
    useEffect(()=>{
    const getData=async()=>{
    // const response = await getSupervisorDetailsForScholarDashboard();
    // const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    // const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    // const parsedData = JSON.parse(decryptedData);
    const response = await getGuidelines();
    if (response.ApiData && response.ApiData.length > 0) {
        setGuidelines(response.ApiData);
    }
    }
    getData();
    },[]);
return (
<div>
<Grid container spacing={3} alignItems="center" justifyContent="space-between">
{guidelines.map((item,index)=>{
        return (
        <Grid size={{xs:12,sm:6,md:6,lg:6}} style={{cursor:"pointer"}} key={index}>
            <GuidelinesTile item={item}/>
        </Grid>)
        })
}</Grid>
</div>
)
}
export default Guidelines;