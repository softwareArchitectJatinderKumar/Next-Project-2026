"use client"
import { useEffect, useState } from "react";
import AllTabs from "../../Templates/Tabs";
import { Tabb } from "@/app/api/interfaces/academicaffair/interfaces";
import ResearchPublication from "./ResearchPublication";
import Patent from "./Patent";
import BookChapter from "./BookChapter";
const IPRPublication:React.FC=()=>{
    const SubmissionTypeComponents:{[key:string]:React.FC<{}>} = {
        ResearchPublication:ResearchPublication, Patent:Patent, BookChapter:BookChapter
    }
    const [submissionTypes,setSubmissionTypes]= useState<string[]>([]);
    const [selectedSubmissionType,setSelectedSubmissionType]=useState<string>("");
    useEffect(()=>{
        setSubmissionTypes(["ResearchPublication","Patent","BookChapter"]);
    },[]);
    useEffect(()=>{
        if(submissionTypes.length>0){setSelectedSubmissionType(submissionTypes[0]);}
    },[submissionTypes]);
    let tabs: Tabb[]=[];
    tabs = submissionTypes.map(submission => ({
      value: submission,
      icon: undefined,
      label: submission.replace(/(?!^)([A-Z])/g, ' $1'),
      disabled: false,
    }));
    const handleTabChange = (newValue: string) => {
        setSelectedSubmissionType(newValue);
      };
    const renderComponent=(a:string)=>{
        const SubmissionTypeComponent=SubmissionTypeComponents[a];
        return <SubmissionTypeComponent/>
    }
return(
    <div style={{margin:"1vw"}}>
    {selectedSubmissionType && <AllTabs defaultTab={selectedSubmissionType} tabs={tabs} onTabChange={handleTabChange}/>}
    <br/>
    {selectedSubmissionType && renderComponent(selectedSubmissionType)}
    </div>
    )
}
export default IPRPublication;