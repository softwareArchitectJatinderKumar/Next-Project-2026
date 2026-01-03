'use client'
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { useEffect, useState } from 'react';
import { Button, FormControl, InputLabel, MenuItem, Select, Stack } from '@mui/material';
import { BookSlotZoneDates, MessageFromBookSlot, Supervisor, TimeSlotForSupervisorSelection } from '@/app/api/interfaces/academicaffair/supervisorSelection/interfaces';
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getStartDateEndDateForBookSlot, getTimeSlotsForSupervisorSelection, saveSlotSlotForSupervisorSelection } from '@/app/actions/academicActions/SupervisorSelection';
import { IconCircleCheck } from '@tabler/icons-react';
import CustomWidthDialog from '../Templates/CustomWidthDialog';
import CloseIcon from '@mui/icons-material/Close';
interface Props{
    supervisor:Supervisor;
    closeDialog:(decision: boolean) => void; 
}
const BookSlot:React.FC<Props>=({supervisor,closeDialog})=>{
    const { data: session } = useSession();
    const [dateZone,setDateZone]=useState<BookSlotZoneDates[]>([]);
    const [date,setDate]=useState<Date | null>(null);
    const [timeSlots,setTimeSlots]=useState<TimeSlotForSupervisorSelection[]>([]);
    const [selectedSlot,setSelectedSlot]=useState<string>("");
    const [completion,setCompletion]=useState<boolean>(false);
    const [message,setMessage]=useState<MessageFromBookSlot[]>([]);
    useEffect(()=>{
        const getDates=async()=>{
        const response = await getStartDateEndDateForBookSlot();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setDateZone(parsedData);
        }
        getDates();
    },[]);
    useEffect(() => {
        const getFreeTimeSlots=async()=>{
        if(date!==null){
        const formfields={UID:supervisor.UId,Date:date.toISOString().split("T")[0]};
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getTimeSlotsForSupervisorSelection(Data);
        let apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setTimeSlots(parsedData);}}
        if(date!==null){
        getFreeTimeSlots();
    }
    }, [date]);
    const handleCloseDialog=(decision:boolean)=>{
        setCompletion(false);
        closeDialog(false);
    }
    const handleBookSlot=async()=>{
            if(date!==null){
            const formfields={Discipline:supervisor.Discipline,UID:supervisor.UId,Date:date.toLocaleDateString('en-CA'),Time:selectedSlot};
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(formfields);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await saveSlotSlotForSupervisorSelection(Data);
            let apiData = response.ApiData;
            const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            setMessage(parsedData);
            setCompletion(true);
            }
    }
return (
    <div>
        {dateZone.length>0 && <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DemoContainer components={['DatePicker']}>
            <DatePicker slotProps={{ textField: { fullWidth: true} }} label="Select Date" value={date} onChange={(date)=>{setDate(date)}} minDate={new Date(dateZone[0].StartDate)} maxDate={new Date(dateZone[0].EndDate)}/>
            </DemoContainer>
        </LocalizationProvider>}
        <br/>
        <FormControl fullWidth>
            <InputLabel id="time-selection" sx={{color: 'grey'}}>Time Slots</InputLabel>
            <Select size="medium" fullWidth name="time" labelId="time-selection" value={selectedSlot} label="Time Slots" onChange={(e)=>{setSelectedSlot(e.target.value);}} disabled={date===null}>
            {timeSlots.map((timeSlot,index)=>{
            return <MenuItem key={index} value={timeSlot.TimeSlot}>{timeSlot.TimeSlot}</MenuItem>})}
            </Select>
        </FormControl>
        <br/><br/>
        <Button fullWidth size="large" variant="contained" color="primary" onClick={handleBookSlot} disabled={selectedSlot===""}>Save Slot</Button>
    <CustomWidthDialog maxWidth={'md'} open={completion} title={''} closeDialog={handleCloseDialog}>
        <Stack alignItems="center">{message.length>0 && message[0].Message==="Saved Successfully"?<IconCircleCheck size={200} color='green'/>:<CloseIcon style={{ fontSize: 200 }} color="error"/>}
        {message.length>0 && <h2>{message[0].Message}</h2>}</Stack>
    </CustomWidthDialog>
    </div>
)
}
export default BookSlot;