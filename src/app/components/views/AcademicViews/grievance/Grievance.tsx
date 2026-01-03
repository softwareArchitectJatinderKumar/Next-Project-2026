"use client"
import { useEffect,useState } from "react";
import CardContainer from "../Templates/CardContainer";
import { Fee } from "@/app/api/interfaces/academicaffair/grievance/interfaces";
import { data } from "./demoData";
import Tile from "./Templates/Tile";
import Grid from '@mui/material/Grid';
import CustomWidthDialog from "../Templates/CustomWidthDialog";
import { Button, TextField } from "@mui/material";
import { IconCreditCard, IconPencil } from "@tabler/icons-react";
import TableForGrievance from "./TableForGrievance";
const Grievance = () => {
    const [fees,setFees]=useState<Fee[]>([]);
    const [openDialog,setOpenDialog]=useState<boolean>(false);
    const [remarks,setRemarks]=useState<string>("");
    const [currentFee,setCurrentFee]=useState<string>("");
    useEffect(() => {
        setFees(data);
    },[]);
const handleDialog=(decision:boolean)=>{
    setOpenDialog(decision);
}
return(
<CardContainer>
<Grid container spacing={3}>
    {fees.map((item,index)=>{
        return (
        !item.paid &&
        <Grid key={index} size={{ xs: 12, sm: 6, lg: 4, md: 4 }} onClick={()=>{setCurrentFee(item.category);setOpenDialog(true)}}>
        <Tile category={item.category} fee={item.fee} paid={item.paid}/>
        </Grid>)
    })}
</Grid>
<br/>
<CardContainer icon={<IconCreditCard width={27} height={27} />} title="Previous Transactions">
<TableForGrievance data={data.filter(item=>item.paid)}/>
</CardContainer>
<CustomWidthDialog icon={<IconPencil width={27} height={27} />} maxWidth={"lg"} open={openDialog} title={currentFee} closeDialog={(decision:boolean)=>{setOpenDialog(decision);}}>
<br/>
<div>
<TextField style={{width:"50vw"}} value={remarks} onChange={(e)=>setRemarks(e.target.value)} multiline rows={5} fullWidth label="Remarks" variant="outlined"/>
</div>
<br/>
<Button size="large" fullWidth>Apply</Button>
</CustomWidthDialog>
</CardContainer>
)
}
export default Grievance;