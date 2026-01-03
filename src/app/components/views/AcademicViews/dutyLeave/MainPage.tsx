"use client"
import DutyLeave from "./DutyLeave";
import { Divider } from "@mui/material";
import CardContainer from "../Templates/CardContainer";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { Grid, Typography } from "@mui/material";
import { getSupervisorDetailsForDutyLeave } from "@/app/actions/academicActions/DutyLeave";
import { SupervisorDetailsForDutyLeave } from "@/app/api/interfaces/academicaffair/dutyLeave/interfaces";
import { useEffect, useState } from "react";
import LoadingForAcademicAffair from "../Templates/LoadingForAcademicAffair";
interface Props{
  showSupervisor?:boolean;
}
const MainPage:React.FC<Props>=({showSupervisor=true})=>{
  const { data: session } = useSession();
  const [supervisors,setSupervisors]=useState<SupervisorDetailsForDutyLeave[]>([]);
  const [loading,setLoading]=useState<boolean>(true);
  const getSupervisorDetailsData=async()=>{
    if(!session?.user.token){
        throw new Error("Token is undefined");
      }
      else{
        try{
    const response = await getSupervisorDetailsForDutyLeave();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    setSupervisors(parsedData);}
        catch(error){

        }
        finally{
          setLoading(false);
        }
  }}
  useEffect(()=>{
    if(session?.user.token){
    getSupervisorDetailsData();}
  },[session]);
  if(loading){
    <LoadingForAcademicAffair/>
  }
  else{
  return(
    <CardContainer>
  {supervisors.length>0 && showSupervisor && <Grid container spacing={3}>
  <Grid size={{ lg: 3, sm: 6, xs: 6, md: 3 }}>
    <Typography variant="h6" mb={1}>Supervisor UID</Typography>
    <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
      {supervisors[0].supervisorUID}
    </Typography>
  </Grid>
  <Grid size={{ lg: 3, sm: 6, xs: 6, md: 3 }}>
    <Typography variant="h6" mb={1}>Supervisor Name</Typography>
    <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
      {supervisors[0].supervisorName}
    </Typography>
  </Grid>
  <Grid size={{ lg: 3, sm: 6, xs: 6, md: 3 }}>
    <Typography variant="h6" mb={1}>CoSupervisor UID</Typography>
    <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
      {supervisors[0].coSupervisorUID}
    </Typography>
  </Grid>
  <Grid size={{ lg: 3, sm: 6, xs: 6, md: 3 }}>
    <Typography variant="h6" mb={1}>Batch year</Typography>
    <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
      {supervisors[0].batchYear}
    </Typography>
  </Grid>
  </Grid>}
  {(supervisors.length>0 && showSupervisor) ? <div><br/><Divider/><br/></div>:<h3>You are not authorised, as duty leave is applicable only for regular scholars.</h3>}
  {supervisors.length>0 && <DutyLeave/>}
    </CardContainer>
  )
}
}
export default MainPage;