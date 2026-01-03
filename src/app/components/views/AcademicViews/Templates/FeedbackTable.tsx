"use client";
import * as React from "react";
import {TableContainer,Table,TableRow,TableCell,TableBody,Typography,TableHead,Button,Radio,TableFooter, Stack} from "@mui/material";
import ConfirmationDialog from "./ConfirmationDialog";
import { IconClipboardCheck,IconCheck,IconX,IconCircleDot,IconCircleDotFilled } from '@tabler/icons-react';
import { ColumnForFeedbackTable } from "@/app/api/interfaces/academicaffair/interfaces";
import { CourseOutcomeFeedbackData } from "@/app/api/interfaces/academicaffair/courseOutcomeFeedback/interfaces";
import { ProgramOutcome } from "@/app/api/interfaces/academicaffair/programExitSurvey/interfaces";
import styled from '@emotion/styled';
import CardContainer from "./CardContainer";
import Grid from '@mui/material/Grid';
import { useTheme } from "@mui/material/styles";
import { AlumniFeedbackData } from "@/app/api/interfaces/academicaffair/alumniFeedback/interfaces";

interface Props{
  maxHeight?:number;
  columns:ColumnForFeedbackTable[];
  data:CourseOutcomeFeedbackData[] | ProgramOutcome[] | AlumniFeedbackData[];//ADD INTERFACE WHENEVER YOU ARE GOING TO USE TABLE COMPONENT
  saveFeedback:(items: any) => void;
  confirmationDialogContext?:string;
  radioLabel?:string;
  tileViewLimit?:string;
}
const TileDiv = styled.div<{ minWidth: string }>`
  @media (min-width: ${(props) => props.minWidth}) {
    display: none;
  }
`;
const TableDiv = styled.div<{ maxWidth: string }>`
  @media (max-width: ${(props) => props.maxWidth}) {
    display: none;
  }
`;
const formatHeader = (str: string) => {
  return str.replace(/([A-Z])/g, ' $1').replace(/^./, (match) => match.toUpperCase());
};
const FeedbackTable:React.FC<Props>=({maxHeight,columns,data,saveFeedback,confirmationDialogContext,radioLabel="Feedback Levels",tileViewLimit="768px"})=>{
  const theme = useTheme();
  const [confirmation,setConfirmation]=React.useState<boolean>(false);
  const [dataToReturn,setDataToReturn]=React.useState<typeof data>(data);
  const [filledRows,setFilledRows]=React.useState<boolean[]>(Array(data.length).fill(false));
  React.useEffect(()=>{
    setDataToReturn(data);
    setFilledRows(Array(data.length).fill(false));
  },[data]);
  const handleRadio=(row:typeof data[0],column: string,index:number)=>{
    if(!filledRows[index]){
      setFilledRows(filledRows.map((item,i)=>{if(i===index){return true;}else{return item;}}));
    }
    let ne:typeof data[0]=row;
    columns.forEach((col) => {
      if (col.name === column) {
        ne = { ...ne, [col.name]: true };
      }
    })
    columns.forEach((col) => {
      if (col.name !== column && col.isRadio) {
        ne = { ...ne, [col.name]: false };
      }
    })
    setDataToReturn(dataToReturn.map(item=>{if(item===row){return ne;}else{return item;}}) as CourseOutcomeFeedbackData[] | ProgramOutcome[]);//ADD INTERFACE WHENEVER YOU ARE GOING TO USE TABLE COMPONENT
  }
  const saveSelection=(decision:boolean)=>{
    if(decision){
      saveFeedback(dataToReturn);
    }    
    setConfirmation(false);
  }
return (<div>
  <TableDiv maxWidth={tileViewLimit}>
  <TableContainer sx={{ maxHeight: maxHeight }}>
    <Table sx={{ whiteSpace: "nowrap" }} stickyHeader>
      <TableHead>
        <TableRow>
        {columns.map((column) => (
          !column.isRadio?<TableCell rowSpan={columns.filter(value => !value.isRadio).length} sx={column.width ? { width:column.width,whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"} : {}} key={column.name}>
            <Typography variant="h6">{formatHeader(column.name)}</Typography>
          </TableCell>:null
        ))}
        <TableCell align="center" colSpan={columns.filter(value => value.isRadio).length} style={{ fontWeight: "bold" }}>{radioLabel}</TableCell>
        </TableRow>
        <TableRow>
        {columns.map((column) => (
          column.isRadio?<TableCell sx={column.width ? { width:column.width,whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"} : {}} key={column.name}>
            <Typography variant="h6">{formatHeader(column.name)}</Typography>
          </TableCell>:null
        ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {dataToReturn.length>0 && dataToReturn.map((row,index) => {
          return (
          <TableRow hover key={index}>
            {columns.map((column,indx) => (
              !column.isRadio?<TableCell sx={column.width ? { width:column.width,whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"} : {}} key={indx}>
                <Typography component="span" variant="subtitle2">
                {!column.contentType?row[column['name'] as keyof typeof row]:null}
                {column.contentType==="boolean"?(column['name']?<IconCheck color="green" width={30}/>:<IconX color="red" width={30}/>):null}
                {column.contentType==="button"?
                <Button variant="outlined" onClick={()=>{column.ButtonForRow?.onClick(column['name'])}}>{column.ButtonForRow?.label}</Button>:null}
                </Typography>
              </TableCell>:null
            ))}
          {columns.map((column,indx) => (
          column.isRadio?<TableCell sx={column.width ? { width:column.width,whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"} : {}} key={indx}>
            <Radio checked={row[column['name'] as keyof typeof row] as unknown as boolean} onClick={()=>{handleRadio(row,column['name'],index)}}/>
          </TableCell>:null
          ))}
          </TableRow>)
          })}
      </TableBody>
      <TableFooter style={{position:'sticky',bottom:0}}>
      </TableFooter>
    </Table>
  </TableContainer>
  <br/>
  {filledRows.filter(value => value).length===dataToReturn.length && <Button style={{ display: 'block', margin: '0 auto' }} variant="contained" onClick={()=>{setConfirmation(true)}}>Save</Button>}
  </TableDiv>
  <TileDiv minWidth={tileViewLimit}>
    <Grid container spacing={3}>{
    dataToReturn.length>0 && dataToReturn.map((row,index) => {
      return(<Grid key={index} size={{ xs: 12, sm: 12, lg: 12, md: 12 }}>
      <CardContainer><Stack direction="column" spacing={1}>{        
      columns.map((column,indx) =>{
        return(
          !column.isRadio?<div key={indx} style={{display:"inline"}}>
          {column.contentType!=="button"?<Typography variant="h6" mb={1}>{formatHeader(column.name)}</Typography>:null}
          <Typography component="span" variant="subtitle2">
          {!column.contentType?row[column['name'] as keyof typeof row]:null}
          {column.contentType==="boolean"?(column['name']?<IconCheck color="green" width={30}/>:<IconX color="red" width={30}/>):null}
          {column.contentType==="button"?<Button variant="outlined" onClick={()=>{column.ButtonForRow?.onClick(column['name'])}}>{column.ButtonForRow?.label}</Button>:null}
          </Typography>
          </div>:null)
    })}
    {columns.map((column,indx) => (
      column.isRadio?<Button style={{justifyContent:"flex-start",paddingLeft:"15%",textAlign:"left"}} key={indx} startIcon={row[column['name'] as keyof typeof row] as unknown as boolean?<IconCircleDotFilled color={theme.palette.secondary.main} width={30}/>:<IconCircleDot color={theme.palette.primary.main} width={30}/>} fullWidth variant={row[column['name'] as keyof typeof row] as unknown as boolean?"contained":"outlined"} onClick={()=>{handleRadio(row,column['name'],index)}}>{formatHeader(column['name'])}</Button>:null
      ))}
    </Stack>
    </CardContainer></Grid>)
    })
    }</Grid>
    <br/>
    {filledRows.filter(value => value).length===dataToReturn.length && <Button  style={{ display: 'block', margin: '0 auto' }} variant="contained" onClick={()=>{setConfirmation(true)}}>Save</Button>}
  </TileDiv>
  <ConfirmationDialog icon={<IconClipboardCheck width={30}/>} open={confirmation} title="Selection Confirmation" context={confirmationDialogContext?confirmationDialogContext:"validate whether you want to Submit the rows you selected or do the selection again."} decide={saveSelection}/>
  </div>
  );
};
export default FeedbackTable;