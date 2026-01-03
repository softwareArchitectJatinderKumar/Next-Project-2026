"use client"
import { useEffect, useState } from "react";
import Grid from '@mui/material/Grid';
import { BenefitStatusForPlacement, Company, Course } from "@/app/api/interfaces/academicaffair/studentAcademicBenefit/interfaces";
import TopCard from "../Templates/TopCard";
import CustomWidthDialog from "../../Templates/CustomWidthDialog";
import { demoData } from "../demoData";
import TableComponent from "../../Templates/TableComponent";
import { IconListCheck } from '@tabler/icons-react';
import CardContainer from "../../Templates/CardContainer";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getPlacements, getSavedBenefitsOfPlacementsForStudentAcademicBenefit } from "@/app/actions/academicActions/StudentAcademicBenefit";
const InternshipPlacement = () => {
    const [companies,setCompanies]=useState<Company[]>([]);
    const [openDialog,setOpenDialog]=useState<boolean>(false);
    const [savedBenefits,setSavedBenefits]=useState<BenefitStatusForPlacement[]>([]);
    const { data: session } = useSession();
    const getData=async()=>{
      const response = await getPlacements();
      const splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decryptedData);
      setCompanies(parsedData);
    }
    const getSavedData=async()=>{
      const response = await getSavedBenefitsOfPlacementsForStudentAcademicBenefit();
      const splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decryptedData);
      setSavedBenefits(parsedData);
    }
    useEffect(()=>{
      getSavedData();
      getData();
    },[]);
    const saveSelectedCourses=(courses:Course[])=>{
      setOpenDialog(false);
    }
  return (
    <div style={{paddingTop:"10px"}}>
      <Grid container spacing={3}>
      {companies.map((company,index) => (
        <Grid key={index} size={{lg: 6,sm: 12,xs: 12,md:6}}>
          <TopCard Company={company} openDialog={(decision:boolean)=>{setOpenDialog(decision);}}/>
        </Grid>
      ))}
    </Grid>
    <br/><br/>
    {savedBenefits.length>0 && <CardContainer title="Applied Benefits' Details">
    <TableComponent tileViewLimit={"781px"} columns={[{name:"courseCode",width:"8%"},{name:"courseName",width:"38%"},{name:"companyName",width:"38%"},{name:"status",width:"8%"},{name:"resultUpdate",width:"8%"}]} data={savedBenefits}/>
    </CardContainer>}
    <CustomWidthDialog icon={<IconListCheck width={30}/>} open={openDialog} maxWidth="lg" title="Course Selection Panel" children={<TableComponent tileViewLimit={"662px"} maxHeight={400} selectLimit={4} saveSelect={saveSelectedCourses} columns={[{name:"courseCode",width:"8%"},{name:"courseName",width:"50%"},{name:"termId",width:"14%"},{name:"grade",width:"8%"},{name:"slotTitle",width:"10%"}]} data={demoData}/>} closeDialog={(decision:boolean)=>{setOpenDialog(decision);}}/>
    </div>
  );
};
export default InternshipPlacement;