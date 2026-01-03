"use client"
import { useEffect, useState } from "react";
import CardContainer from "../Templates/CardContainer"
import AllTabs from "../Templates/Tabs";
import { Tabb } from "@/app/api/interfaces/academicaffair/interfaces";
import { IconCertificate, IconNotebook } from "@tabler/icons-react";
import Publications from "./Publications";
import ConferencePresentationCertificate from "./ConferencePresentationCertificate";
interface Props{
    getActivities:() => void;
    finalSubmit:boolean;
}
const PublicationsAndConferenceDetails:React.FC<Props>=({finalSubmit,getActivities})=>{
    const [tabs,setTabs]=useState<Tabb[]>([]);
    const [selectedTab,setSelectedTab]=useState<string>("Publications");
    const onLoad=async()=>{
        setTabs([
            {value:"Publications",icon:<IconNotebook/>,label:"Publications",disabled:false},
            {value:"Conference Presentation Certificate",icon:<IconCertificate/>,label:"Conference Presentation Certificate",disabled:false}
        ])
    }
    useEffect(()=>{
        onLoad();
    },[]);
    useEffect(()=>{
        if(tabs.length>0){
            setSelectedTab(tabs[0].value);
        }
    },[tabs]);
    const handleTabChange = (newValue: string) => {
      setSelectedTab(newValue);
    };
    return(
        <CardContainer title="Publications and Conference Details">
            <AllTabs defaultTab={selectedTab} tabs={tabs} onTabChange={handleTabChange}/>
            <br/>
            {selectedTab==="Publications" && <Publications finalSubmit={finalSubmit} getActivities={getActivities}/>}
            {selectedTab==="Conference Presentation Certificate" && <ConferencePresentationCertificate finalSubmit={finalSubmit} getActivities={getActivities}/>}
        </CardContainer>
    )
}
export default PublicationsAndConferenceDetails;