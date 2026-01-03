"use client"
import { useEffect, useState } from "react";
import CardContainer from "../Templates/CardContainer"
import AllTabs from "../Templates/Tabs";
import { Tabb } from "@/app/api/interfaces/academicaffair/interfaces";
import { IconCertificate, IconNotebook } from "@tabler/icons-react";
import BookChapters from "./BookChapters";
import IPR from "./IPR";
interface Props{
    getActivities:() => void;
    finalSubmit:boolean;
}
const BookAndIpr:React.FC<Props>=({finalSubmit,getActivities})=>{
    const [tabs,setTabs]=useState<Tabb[]>([]);
    const [selectedTab,setSelectedTab]=useState<string>("Book/Chapters");
    const onLoad=async()=>{
        setTabs([
            {value:"Book/Chapters",icon:<IconNotebook/>,label:"Book/Chapters",disabled:false},
            {value:"IPR",icon:<IconCertificate/>,label:"IPR",disabled:false}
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
        <CardContainer title="Book And IPR Details">
            <AllTabs defaultTab={selectedTab} tabs={tabs} onTabChange={handleTabChange}/>
            <br/>
            {selectedTab==="Book/Chapters" && <BookChapters finalSubmit={finalSubmit} getActivities={getActivities}/>}
            {selectedTab==="IPR" && <IPR finalSubmit={finalSubmit} getActivities={getActivities}/>}
        </CardContainer>
    )
}
export default BookAndIpr;