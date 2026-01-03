"use client"
import React, { useEffect,useState } from "react";
import Insight from "./Insight";
import CustomWidthDialog from "../Templates/CustomWidthDialog";
import { IconFileText } from "@tabler/icons-react";
import TopCard from "./Templates/TopCard";
import { Course, Session } from "@/app/api/interfaces/academicaffair/curriculum/interfaces";
import Grid from '@mui/material/Grid';
import AllTabs from "../Templates/Tabs";
import { Tabb } from "@/app/api/interfaces/academicaffair/interfaces";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getCourses, getSessions } from "@/app/actions/academicActions/Curriculum";
interface Props{ course?:string; }
const SessionCourses:React.FC<Props>=({course})=>{
    const [sessions,setSessions]=useState<Session[]>([]);
    const [selectedSession,setSelectedSession]=useState<string>("");
    const [openDialog,setOpenDialog]=useState<boolean>(false);
    const [courses,setCourses]= useState<Course[]>([]);
    const [selectedCourse,setSelectedCourse]=useState<Course>();
    const { data: session } = useSession();
    let tabs: Tabb[]=[];

    useEffect(()=>{
        const getData=async()=>{
        const response = await getSessions();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setSessions(parsedData);
        }
        getData();
    },[]);
    useEffect(()=>{
        if(sessions.length>0){
        setSelectedSession(sessions[0].session);
        }
    },[sessions]);
    useEffect(()=>{
        if(course){
        setSelectedCourse({courseCode:course,courseName:course,termId:""} as Course); 
        setOpenDialog(true);
    }
    },[sessions]);
    useEffect(()=>{
        const getData=async()=>{
        if(selectedSession!==""){
        const formfields = {
                            routeKey:"academic.GetRegisteredCourses",
                            method:"Post",
                            body:{ AcademicSession: selectedSession },
                            isFormData:false,
                            isQueryString:false
                        };
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getCourses(Data);
        let apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        setCourses(JSON.parse(decryptedData));
    }
        }
        getData();
    },[selectedSession]);
    tabs = sessions.map(session => ({
        value: session.session,
        icon: undefined,
        label: session.session,
        disabled: false,
      }));
    const handleTabChange = (newValue: string) => {
        setSelectedSession(newValue);
      };
    const handleCourse=(course:Course)=>{
        setSelectedCourse(course);
    }
return(<div>
    {sessions[0] && <AllTabs defaultTab={selectedSession===""?sessions[0].session:selectedSession} tabs={tabs} onTabChange={handleTabChange}/>}
    <br/>
    <Grid container spacing={3}>
    {courses.map((course,index)=>{
        return <Grid key={index} size={{lg: 3,sm: 6,xs: 12,md:4}}>
        <TopCard key={index} course={course} openDialog={(decision:boolean)=>{setOpenDialog(decision);}} setCourse={handleCourse}/></Grid>
    })}
    </Grid>
    <CustomWidthDialog icon={<IconFileText width={30}/>} maxWidth={'lg'} open={openDialog} closeDialog={(decision:boolean)=>{setOpenDialog(decision);}} children={selectedCourse?<Insight course={selectedCourse}/>:null} title={selectedCourse?.courseCode+" | "+selectedCourse?.courseName}/>
    </div>)
}
export default SessionCourses;