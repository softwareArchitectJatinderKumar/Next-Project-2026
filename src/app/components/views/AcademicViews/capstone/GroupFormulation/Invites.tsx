'use client'
import { useEffect, useState } from "react";

import StudentTile from "../Templates/StudentTile";
import { Student } from "../../../../../api/interfaces/academicaffair/capstone/interfaces";
import AllTabs from "../../Templates/Tabs";
import { Tabb } from "@/app/api/interfaces/academicaffair/interfaces";
import { Stack } from '@mui/system';
import Button from '@mui/material/Button';
import Grid from "@mui/material/Grid";
interface InviteProps{ course:string; }
interface GroupedData { [key: string]: Student[]; }
const groupedData: GroupedData = {
  "ARGC0001": [
    { name: "Alice Cooper", regno: "45326371" },
    { name: "John Smith", regno: "67892342" },
    { name: "Alice Cooper", regno: "45326373" },
    { name: "John Smith", regno: "67892344" },
    { name: "Alice Cooper", regno: "45326375" },
    { name: "John Smith", regno: "67892346" }
  ],
  "ARGC0002": [
    { name: "Sarah Lee", regno: "78654321" },
    { name: "Michael Green", regno: "12365498" },
    { name: "Sarah Lee", regno: "78654322" },
    { name: "Michael Green", regno: "12365492" },
    { name: "Sarah Lee", regno: "78654323" },
    { name: "Michael Green", regno: "12365493" }
  ],
  "ARGC0003": [
    { name: "Emma Watson", regno: "98565423" },
    { name: "James Hunter", regno: "44531269" },
    { name: "Emma Watson", regno: "98565422" },
    { name: "James Hunter", regno: "44531262" },
    { name: "Emma Watson", regno: "98565425" },
    { name: "James Hunter", regno: "44531263" }
  ],
  "ARGC0004": [
    { name: "Olivia Brown", regno: "34568712" },
    { name: "Liam Davis", regno: "23476598" },
    { name: "Olivia Brown", regno: "34568713" },
    { name: "Liam Davis", regno: "23476592" },
    { name: "Olivia Brown", regno: "34568715" },
    { name: "Liam Davis", regno: "23476593" }
  ],
  "ARGC0005": [
    { name: "Sophia Turner", regno: "56789412" },
    { name: "William Clark", regno: "98761234" },
    { name: "Sophia Turner", regno: "56789411" },
    { name: "William Clark", regno: "98761233" },
    { name: "Sophia Turner", regno: "56789413" },
    { name: "William Clark", regno: "98761232" }
  ]
};
const Invites:React.FC<InviteProps>=({course})=>{
    const [groups,setGroups]=useState<string[]>([]);
    const [selectedGroup,setSelectedGroup]=useState<string>("");
    const [groupDetails,setGroupDetails]=useState<Student[]>([]);
    const handleTabChange = (newValue: string) => {
      setSelectedGroup(newValue);
      };
    let tabs: Tabb[]=[];
    useEffect(()=>{
        setGroups(["ARGC0001","ARGC0002","ARGC0003","ARGC0004","ARGC0005"]);
    },[]);
    useEffect(()=>{
        setSelectedGroup(groups[0]);
    },[groups]);
  useEffect(()=>{
        setGroupDetails(groupedData[selectedGroup]);
    },[selectedGroup]);
    useEffect(()=>{
      //console.log(groupDetails);
  },[groupDetails]);
    tabs = groups.map(groupName => ({
      value: groupName,
      icon: undefined,
      label: groupName,
      disabled: false,
    }));
    const handleDecision=(decision:boolean)=>{
    }
    return (
    <div>
        {selectedGroup && <AllTabs defaultTab={selectedGroup} tabs={tabs} onTabChange={handleTabChange}/>}
        <Grid container spacing={3}>
        {groupDetails && groupDetails.map((student)=>{
          return <Grid key={student.regno} size={{ xs: 12, sm: 6, lg: 3, md:4 }}>
                <StudentTile student={student}/>
          </Grid>})}</Grid>
          {<Stack spacing={2} mt={3}>
            <Button size="large" variant="text" color="primary" 
            onClick={()=>{handleDecision(true);}}>
              Accept
            </Button>
            <Button size="large" variant="text" color="secondary" 
            onClick={()=>{handleDecision(false);}}>
              Reject
            </Button>
          </Stack>
          }
    </div>
    )
}
export default Invites;