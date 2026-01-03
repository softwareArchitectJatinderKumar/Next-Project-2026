'use client'
import { useEffect, useState } from "react";

import StudentTile from "../Templates/StudentTile";
import { Student } from "../../../../../api/interfaces/academicaffair/capstone/interfaces";
import { Grid, Typography } from "@mui/material";
interface InviteProps{ course:string; }
const groupedData: Student[] = [
    { name: "Alice Cooper", regno: "45326371" },
    { name: "John Smith", regno: "67892342" },
    { name: "Alice Cooper", regno: "45326373" },
    { name: "John Smith", regno: "67892344" },
    { name: "Alice Cooper", regno: "45326375" },
    { name: "John Smith", regno: "67892346" }
  ]
const Invites:React.FC<InviteProps>=({course})=>{
    const [groupDetails,setGroupDetails]=useState<Student[]>([]);
    useEffect(()=>{
      setGroupDetails(groupedData);
    },[]);
    return (
    <div style={{margin:"10px"}}>
      <Typography variant="h6" mb={1}>Your Group</Typography>
      <Grid container spacing={3}>
      {groupDetails && groupDetails.map((student)=>{
        return <Grid key={student.regno} size={{ xs: 12, sm: 6, lg: 4, md: 4 }}>
          <StudentTile student={student}/>
        </Grid>})}</Grid>
    </div>
    )
}
export default Invites;