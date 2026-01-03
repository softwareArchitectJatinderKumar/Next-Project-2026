"use client"
import PageSustainedTabs from '@/app/components/views/AcademicViews/Templates/PageSustainedTabs';
import Application from '@/app/components/views/AcademicViews/dutyLeave/Application/Application';
import UploadPVR from '@/app/components/views/AcademicViews/dutyLeave/UploadPVR/UploadPVR';
import { IconClipboardText, IconDoorExit } from '@tabler/icons-react';
import { Box, Button, Typography } from '@mui/material';
import CustomWidthDialog from '../Templates/CustomWidthDialog';
import { useEffect, useState } from 'react';
import ApplyForm from './Application/ApplyForm';
const DutyLeave = () => {
    const tabs = [
    {
      value: "Applied Duty Leaves",
      icon: <IconDoorExit width={20} height={20}/>,
      label: "Applied Duty Leaves",
      disabled: false,
    },
    {
      value: "Upload Post Visit Report",
      icon: <IconClipboardText width={20} height={20}/>,
      label: "Upload Post Visit Report",
      disabled: false,
    }
  ];
  const[openDialog,setOpenDialog]=useState<boolean>(false);
  const [allowApply,setAllowApply]=useState<string>("");
  const [reloadApplication,setReloadApplication]=useState<boolean>(false);
  useEffect(()=>{
    if(!openDialog){
      setReloadApplication(!reloadApplication);
    }
  },[openDialog]);
  return (
    <div>
    <Box display="flex" justifyContent="flex-end">
    {allowApply==="allow" && <Button startIcon={<IconDoorExit width={25} height={25}/>} variant="contained" color="primary" onClick={()=>{setOpenDialog(true);}}>Apply Duty Leave</Button>}
    {allowApply==="dontallow" && <Typography variant='h6'>Status of your last leave is still pending, Hence you can't apply for Duty Leave</Typography>}
    </Box>
    <PageSustainedTabs tabs={tabs} components={[<Application handleAllowApply={setAllowApply} reloadSaved={reloadApplication}/>,<UploadPVR/>]}/>
    <CustomWidthDialog icon={<IconDoorExit width={25} height={25}/>} open={openDialog} title={"Apply Duty Leave"} maxWidth="lg" children={<ApplyForm closeApplyForm={setOpenDialog}/>} closeDialog={setOpenDialog}/>
    </div>
  )
}   
export default DutyLeave;