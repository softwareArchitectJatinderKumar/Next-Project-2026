"use client"
import { Activity, DataFromBackend } from "@/app/api/interfaces/academicaffair/academicCalendar/interfaces";
import { useEffect, useState } from "react";
import CardContainer from "../Templates/CardContainer";
import NestedCollapsibleList from "../Templates/NestedCollapsibleList";
import { getAcademicCalender } from "@/app/actions/academicActions/AcademicCalendar";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import React from "react";
import TableForAcademicCalendar from "./TableForAcademicCalendar";
const AcademicCalendar = () => {
    const [data,setData] = useState<DataFromBackend[]>([]);
    const [activities,setActivities]=useState<Activity[]>([]);
    const { data: session } = useSession();
      const getData=async()=>{
        if(!session?.user.token)
        {
          throw new Error("Token is undefined");
        }
        else
        {
        const response = await getAcademicCalender();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setData(parsedData);
        }
      }
      useEffect(()=>{
        if(session?.user.token)
        {
          getData();
        }
      },[session]);
      useEffect(()=>{
        if(data.length>0){
          setActivities(data.map((item)=>{
            return {
                name:item.activityName,
                date:item.activityDate,
                status:item.activityStatus
            }
        }));
        }
      },[data]);
return (<div>
    {data.length>0 && <CardContainer title={data[0].academicSession}>

        {activities.length>0 && <TableForAcademicCalendar tileViewLimit={"600px"} data={activities}/>}
        <br/>
        <CardContainer margin="-30px">
        <NestedCollapsibleList contentType="link" listItems={[{text:"To view all academic and examination activities of your respective program Click Here",link:"https://ums.lpu.in/lpuums/frmStudentsAcademicCalendar.aspx"},{text:"To view list of holidays for calendar year 2025 Click Here",link:"/dashboard"}]}/>
        </CardContainer>
    </CardContainer>}</div>
)
}
export default AcademicCalendar;