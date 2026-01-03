'use client'
import React, { useEffect, useState } from 'react';
import AddStudent from './AddStudent';
import { Tabb } from '@/app/api/interfaces/academicaffair/interfaces';
import AllTabs from '../../Templates/Tabs';
import Invites from './Invites';
import YourGroups from './YourGroups';
import { IconLink } from '@tabler/icons-react';
import CustomWidthDialog from '../../Templates/CustomWidthDialog';
import { Badge, Chip } from '@mui/material';
const GroupFormulation:React.FC=()=>{
    const [courses,setCourses]= useState<string[]>([]);
    const [isGroupCreated,setGroupCreated]=useState<boolean>(false);
    const [selectedCourse,setSelectedCourse]=useState<string>("");
    const [openDialog,setOpenDialog]=React.useState<boolean>(false);
    const [hoveredChip,setHoveredChip]=React.useState<boolean>(false);
    let tabs: Tabb[]=[];
    useEffect(()=>{
        setCourses(["Course 1","Course 2","Course 3","Course 4","Course 5"]);
        setGroupCreated(false);
    },[]);
    tabs = courses.map(courseName => ({
      value: courseName,
      icon: undefined,
      label: courseName,
      disabled: false,
    }));
    const handleTabChange = (newValue: string) => {
      setSelectedCourse(newValue);
    };
    return (
      <div style={{margin:"1vw"}}>
      {courses[0] && <AllTabs defaultTab={selectedCourse===""?courses[0]:selectedCourse} tabs={tabs} onTabChange={handleTabChange}/>}
      <br/>
      {!isGroupCreated?<div><AddStudent min={3} max={6} course={selectedCourse===""?courses[0]:selectedCourse}/>
      <div style={{position:'absolute',top:0,right:0,marginTop:4,marginRight:12}}><Badge anchorOrigin={{vertical:'bottom',horizontal:'right'}} badgeContent={2} color="error"><Chip onMouseEnter={()=>{setHoveredChip(true)}} onMouseLeave={()=>{setHoveredChip(false)}} onClick={()=>{setOpenDialog(true)}} size="small" variant={hoveredChip?"filled":"outlined"} label="Invite" color="primary"/></Badge></div></div>:
      <YourGroups course={selectedCourse===""?courses[0]:selectedCourse}/>}
      <CustomWidthDialog maxWidth='lg' open={openDialog} title="Invites" children={<Invites course={selectedCourse===""?courses[0]:selectedCourse}/>} closeDialog={(decision:boolean)=>{setOpenDialog(decision);}} icon={<IconLink width={20}/>}/>
      </div>
    )
}
export default GroupFormulation;