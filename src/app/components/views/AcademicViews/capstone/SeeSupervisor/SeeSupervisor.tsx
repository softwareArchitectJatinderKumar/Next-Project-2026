"use client"
import React, { useEffect, useState } from 'react';
import InlineItemCard from '@/app/components/shared/InlineItemCard';
import {Button}  from '@mui/material';
import { Colors } from '@/app/api/interfaces/academicaffair/interfaces';
import Grid from '@mui/material/Grid';
import { Specialization, Supervisor } from '@/app/api/interfaces/academicaffair/capstone/interfaces';
import TextField from '@mui/material/TextField';
import SupervisorInfoPanel from './SupervisorInfoPanel';
import CustomWidthDialog from '../../Templates/CustomWidthDialog';
import SupervisorTile from '../Templates/SupervisorTile';
import CardContainer from '../../Templates/CardContainer';
import {IconUserStar } from "@tabler/icons-react";
import { useSession } from "next-auth/react";
import { encryptData,decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { getCapstoneSpecializations, getSupervisors } from '@/app/actions/academicActions/Capstone';
const SeeSupervisor: React.FC = () => {
  const { data: session } = useSession();
  const [specializations,setSpecializations]=useState<Specialization[]>([]);
  const [selectedSpecialization,setSelectedSpecialization]=useState<Specialization>({Specialization:""});
  const [supervisors,setSupervisors]=useState<Supervisor[]>([]);
  const [searchedSpecialization, setSearchedSpecialization] = useState<string>("");
  const [filteredSpecializations,setFilteredSpecializations]=useState<Specialization[]>([]);
  const [openDialog,setOpenDialog]=useState<boolean>(false);
  const [hoveredChip,setHoveredChip]=useState<string>();
  const [selectedSupervisor,setSelectedSupervisor]=useState<Supervisor>();
  const colors: Colors["buttonColors"] = ["primary", "secondary", "error", "info", "success", "warning"];
  useEffect(()=>{
    const getSpecializations=async()=>{
        // const response = await getCapstoneSpecializations();
        // const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        // const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        // const parsedData = JSON.parse(decryptedData);
        const response=await getCapstoneSpecializations();
        setSpecializations(response.ApiData??[]);
      }
    getSpecializations();
  },[]);
  useEffect(()=>{
    setFilteredSpecializations(
      specializations.filter(specialization =>
        specialization.Specialization.toLowerCase().includes(searchedSpecialization.toLowerCase())
      )
    );
  },[searchedSpecialization,specializations]);
  useEffect(()=>{
    const getSupervisorsData=async()=>{
      // const formfields = {Specialization :selectedSpecialization.Specialization};
      // let splitValue = String(session?.user?.token).split("NEXT2121ANG");
      // const credentialsJson = JSON.stringify(formfields);
      // const { Data } = encryptData(credentialsJson, splitValue[1]);
      // const response = await getSupervisors(Data);
      // let apiData = response.ApiData;
      // const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
      const response=await getSupervisors(selectedSpecialization.Specialization);
      setSupervisors(response.ApiData??[]);
    }
    getSupervisorsData();
  },[selectedSpecialization]);
  return (
    <div style={{padding:"1vw"}}>
    <CardContainer>
    <TextField size="small" label="Search Specialization" fullWidth onChange={(e:React.ChangeEvent<HTMLInputElement>) => {setSearchedSpecialization(e.target.value)}}/>
    <InlineItemCard>
  {filteredSpecializations.length>0?filteredSpecializations.map((specialization,index)=>{
        return <Button onClick={()=>{setSelectedSpecialization(specialization)}} onMouseEnter={() => setHoveredChip(specialization.Specialization)} onMouseLeave={() => setHoveredChip("")} size="medium" key={index} variant={specialization === selectedSpecialization || specialization.Specialization === hoveredChip? "contained" : "outlined"} color={colors[index % 6]}>
  {specialization.Specialization}</Button>
      }):<></>}
      </InlineItemCard>
      </CardContainer>
      <br/>
      {supervisors && <Grid container spacing={3}>
        {supervisors.map((supervisor)=>{
          return <Grid key={supervisor.name} size={{ xs: 12, sm: 6, md: 6, lg: 4 }}>
            <SupervisorTile selectSupervisor={setSelectedSupervisor} Supervisor={supervisor} openDialog={(decision:boolean)=>{setOpenDialog(decision);}}/>
          </Grid>})}
      </Grid>}
      <br/>
      {selectedSupervisor && <CustomWidthDialog icon={<IconUserStar width={30}/>} open={openDialog} maxWidth="lg" title="Supervisor Information Panel" children={<SupervisorInfoPanel supervisor={selectedSupervisor}/>} closeDialog={(decision:boolean)=>{setOpenDialog(decision);}}/>}
    </div>
  );
};
export default SeeSupervisor;