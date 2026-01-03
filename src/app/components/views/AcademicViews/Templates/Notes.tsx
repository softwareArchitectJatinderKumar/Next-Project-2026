"use client"
import { Accordion, AccordionDetails, AccordionSummary, List, Stack, Typography } from "@mui/material";
import { IconChevronDown } from "@tabler/icons-react";
import { useEffect, useState } from "react";
interface Props{
    title?:string;
    list:string[];
    timer?:number;
    titleVariant?:"h1"|"h2"|"h3"|"h4"|"h5"|"h6";
    listVariant?:"h1"|"h2"|"h3"|"h4"|"h5"|"h6"|"subtitle1";
    icon?:React.ReactNode;
}
const Notes:React.FC<Props>=({title="Notes",list,timer=2000,titleVariant="h5",listVariant="h6",icon})=>{
    const [expanded, setExpanded] = useState(true);
    useEffect(()=>{
        setTimeout(()=>{
            setExpanded(false);
        },timer);
    },[]);
    return(
    <Accordion expanded={expanded} onChange={(event, newExpanded) => setExpanded(newExpanded)}>
    <AccordionSummary expandIcon={<IconChevronDown />} aria-controls="panel1a-content" id="panel1a-header" >
    <Stack direction="row" spacing={1} alignItems="center">{icon}<Typography variant={titleVariant}>{title}</Typography></Stack>
    </AccordionSummary>
    <AccordionDetails>
        {list.map((item,index)=>{
            return(
                <Typography key={index} variant={listVariant}>{index+1})  {item}</Typography>
            )
        })}
    </AccordionDetails>
  </Accordion>
    )
}
export default Notes;