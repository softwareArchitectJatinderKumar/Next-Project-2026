"use client"
import { useEffect, useState } from "react";
import Grid from '@mui/material/Grid';
import { BenefitStatusForCompetitive, CompetitiveExamType, Course } from "@/app/api/interfaces/academicaffair/studentAcademicBenefit/interfaces";
import TopCard from "../Templates/TopCard";
import CustomWidthDialog from "../../Templates/CustomWidthDialog";
import TableComponent from "../../Templates/TableComponent";
import { demoData } from "../demoData";
import { IconListCheck } from '@tabler/icons-react';
import CardContainer from "../../Templates/CardContainer";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getExamsForStudentAcademicBenefit, getSavedBenefitsForStudentAcademicBenefit } from "@/app/actions/academicActions/StudentAcademicBenefit";
interface handleSaved{
  courseCode: string;
  courseName: string;
  companyName: string;
  status: string;
  resultUpdate: string;
}
const CompetitiveExam = () => { 
  const [exams,setExams]=useState<CompetitiveExamType[]>([]);
  const [savedBenefits,setSavedBenefits]=useState<BenefitStatusForCompetitive[]>([]);
  const [openDialog,setOpenDialog]=useState<boolean>(false);
  const { data: session } = useSession();
  const getData=async()=>{
    const response = await getExamsForStudentAcademicBenefit();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    setExams(parsedData);
  }
  const getSavedData=async()=>{
    const response = await getSavedBenefitsForStudentAcademicBenefit();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    setSavedBenefits(parsedData.map((row:handleSaved,index:number)=>{
      return {
              courseCode: row.courseCode,
              courseName: row.courseName,
              exam: row.companyName,
              status: row.status,
              resultUpdate: row.resultUpdate,
            }
    }));
  }
  useEffect(()=>{
    getData();
    getSavedData();
  },[]);
  const saveSelectedCourses=(courses:Course[])=>{
    setOpenDialog(false);
  }
  return (
    <div style={{paddingTop:"10px"}}>
      {exams.length>0 && <Grid container spacing={3}>
      {exams.map((exam,index) => (
        <Grid key={index} size={{lg: 3,sm: 6,xs: 12,md:4}}>
          <TopCard CompetitiveExamType={exam} openDialog={(decision:boolean)=>{setOpenDialog(decision);}}/>
        </Grid>
      ))}
    </Grid>}
    <br/><br/>
    {savedBenefits.length>0 && <CardContainer title="Applied Benefits' Details">
    <TableComponent tileViewLimit={"781px"} columns={[{name:"courseCode",width:"8%"},{name:"courseName",width:"38%"},{name:"exam",width:"38%"},{name:"status",width:"8%"},{name:"resultUpdate",width:"8%"}]} data={savedBenefits}/>
    </CardContainer>}
    {<CustomWidthDialog icon={<IconListCheck width={30}/>} open={openDialog} maxWidth="lg" title="Course Selection Panel" children={<TableComponent tileViewLimit={"662px"} maxHeight={400} selectLimit={4} saveSelect={saveSelectedCourses} columns={[{name:"courseCode",width:"8%"},{name:"courseName",width:"50%"},{name:"termId",width:"14%"},{name:"grade",width:"8%"},{name:"slotTitle",width:"10%"}]} data={demoData}/>} closeDialog={(decision:boolean)=>{setOpenDialog(decision);}}/>}
    </div>
  );
};
export default CompetitiveExam;