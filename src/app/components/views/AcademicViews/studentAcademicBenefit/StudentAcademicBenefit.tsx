'use client'
import React, { useEffect, useState } from 'react';
import CompetitiveExam from '@/app/components/views/AcademicViews/studentAcademicBenefit/CompetitiveExam/CompetitiveExam';
import InternshipPlacement from '@/app/components/views/AcademicViews/studentAcademicBenefit/InternshipPlacement/InternshipPlacement';
import PageSustainedTabs from '@/app/components/views/AcademicViews/Templates/PageSustainedTabs';
import {IconTie,IconPencil } from "@tabler/icons-react";
import LoadingForAcademicAffair from '../Templates/LoadingForAcademicAffair';
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getEligibilityForInternshipPlacement, getEligibilityForStudentAcademicBenefit } from '@/app/actions/academicActions/StudentAcademicBenefit';
import CardContainer from '../Templates/CardContainer';
import { Tabb } from '@/app/api/interfaces/academicaffair/interfaces';
import { PlacementTabEligibility } from '@/app/api/interfaces/academicaffair/studentAcademicBenefit/interfaces';
const StudentAcademicBenefit:React.FC=()=>{
    const [loading,setLoading]=useState<boolean>(true);
    const [eligibility,setEligibility]=useState<string>("");
    const [internshipPlacementEligibility,setInternshipPlacementEligibility]=useState<PlacementTabEligibility[]>([]);
    const [components,setComponents]=useState<React.ReactNode[]>([]);
    const [tabs,setTabs]=useState<Tabb[]>([]);
    const { data: session } = useSession();
    const getData=async()=>{
      const response = await getEligibilityForStudentAcademicBenefit();
      const splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decryptedData);
      setEligibility(parsedData[0].studentActiveStatus);
    }
    const getInternshipPlacementEligibility=async()=>{
        try{
        const response = await getEligibilityForInternshipPlacement();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setInternshipPlacementEligibility(parsedData);
        }
        catch(error){}
        finally{
            setLoading(false);
        }
        }
    useEffect(()=>{
        if(session?.user.token){
            getData();
            getInternshipPlacementEligibility()
        }
        else{
            throw new Error("Token is undefined");
        }
    },[session]);
    useEffect(()=>{
        if(internshipPlacementEligibility.length>0){
            setTabs([
                {
                value: "CompetitiveExam",
                icon: <IconPencil width={20} height={20} />,
                label: "Competitive Exam",
                disabled: false,
                },
                {
                value: "InternshipPlacement",
                icon: <IconTie width={20} height={20} />,
                label: "Internship/Placement",
                disabled: internshipPlacementEligibility[0].batchYear!=="1",
                }]);
        }
    },[internshipPlacementEligibility]);
    useEffect(()=>{
        if(tabs.length>0){
            setComponents([<CompetitiveExam/>,tabs[1].disabled?<div></div>:<InternshipPlacement/>]);
        }
    },[tabs]);
if(loading){
    return <LoadingForAcademicAffair/>
}
else{
  return (
  <div>
    {eligibility==="1" && tabs.length>0?<PageSustainedTabs tabs={tabs} components={components}/>:
    <CardContainer>You are not eligible for Student Academic Benefit</CardContainer>}
  </div>);
}
}
export default StudentAcademicBenefit;