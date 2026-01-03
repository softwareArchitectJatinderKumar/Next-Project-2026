"use client";
import * as React from "react";
import {TableContainer,Table,TableRow,TableCell,TableBody,Typography,TableHead,Button,Radio,TableFooter, Stack} from "@mui/material";
import { IconClipboardCheck,IconCircleDot,IconCircleDotFilled } from '@tabler/icons-react';
import styled from '@emotion/styled';
import Grid from '@mui/material/Grid';
import { useTheme } from "@mui/material/styles";
import { AlumniFeedbackData } from "@/app/api/interfaces/academicaffair/alumniFeedback/interfaces";
import CardContainer from "../../Templates/CardContainer";
import ConfirmationDialog from "../../Templates/ConfirmationDialog";
interface Props{
  maxHeight?:number;
  data:AlumniFeedbackData[];
  saveFeedback:(items: AlumniFeedbackData[]) => void;
  confirmationDialogContext?:string;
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
const FeedbackTableForAlumniFeedback:React.FC<Props>=({maxHeight,data,saveFeedback,confirmationDialogContext,tileViewLimit="768px"})=>{
  const theme = useTheme();
  const [confirmation,setConfirmation]=React.useState<boolean>(false);
  const [dataToReturn,setDataToReturn]=React.useState<AlumniFeedbackData[]>(data);
  const [filledRows,setFilledRows]=React.useState<boolean[]>(Array(data.length).fill(false));
  React.useEffect(()=>{
    setDataToReturn(data);
    setFilledRows(Array(data.length).fill(false));
  },[data]);
  const handleRadio=(row:AlumniFeedbackData,column:string,index:number)=>{
    if(!filledRows[index]){
      setFilledRows(filledRows.map((item,i)=>{if(i===index){return true;}else{return item;}}));
    }
    let ne:AlumniFeedbackData=row;
    ["StronglyDisagree","Disagree","ModeratelyAgree","Agree","StronglyAgree"].forEach((col) => {
      ne = { ...ne, [col]: false };
    });
    ["StronglyDisagree","Disagree","ModeratelyAgree","Agree","StronglyAgree"].forEach((col) => {
      if (col === column) {
        ne = { ...ne, [col]: true };
      }
    });
    setDataToReturn(dataToReturn.map(item=>{if(item===row){return ne;}else{return item;}}));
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
          <TableCell rowSpan={2} sx={{ width:"5%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
            <Typography variant="h6">Sr No</Typography>
          </TableCell>
          <TableCell rowSpan={2} sx={{ width:"35%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
            <Typography variant="h6">Outcome</Typography>
          </TableCell>
        <TableCell align="center" colSpan={5} style={{ fontWeight: "bold" }}>Response</TableCell>
        </TableRow>
        <TableRow>
          <TableCell sx={{ width:"12%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
            <Typography variant="h6">Strongly Disagree</Typography>
          </TableCell>
          <TableCell sx={{ width:"12%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
            <Typography variant="h6">Disagree</Typography>
          </TableCell>
          <TableCell sx={{ width:"12%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
            <Typography variant="h6">Moderately Agree</Typography>
          </TableCell>
          <TableCell sx={{ width:"12%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
            <Typography variant="h6">Agree</Typography>
          </TableCell>
          <TableCell sx={{ width:"12%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
            <Typography variant="h6">Strongly Agree</Typography>
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {dataToReturn.length>0 && dataToReturn.map((row,index) => {
          return (
          <TableRow hover key={index}>
            <TableCell sx={{ width:"5%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["srNo"]}</TableCell>
            <TableCell sx={{ width:"35%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}><b>{row["poNumber"]}</b> {row['heading'] && <>::</>} <b>{row["heading"]}</b> :: {row["pOutcome"]}</TableCell>
            <TableCell sx={{ width:"12%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>
            <Radio checked={row['StronglyDisagree']} onClick={()=>{handleRadio(row,"StronglyDisagree",index)}}/>
            </TableCell>
            <TableCell sx={{ width:"12%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>
            <Radio checked={row['Disagree']} onClick={()=>{handleRadio(row,"Disagree",index)}}/>
            </TableCell>
            <TableCell sx={{ width:"12%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>
            <Radio checked={row['ModeratelyAgree']} onClick={()=>{handleRadio(row,"ModeratelyAgree",index)}}/>
            </TableCell>
            <TableCell sx={{ width:"12%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>
            <Radio checked={row['Agree']} onClick={()=>{handleRadio(row,"Agree",index)}}/>
            </TableCell>
            <TableCell sx={{ width:"12%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>
            <Radio checked={row['StronglyAgree']} onClick={()=>{handleRadio(row,"StronglyAgree",index)}}/>
            </TableCell>
          </TableRow>)
          })}
      </TableBody>
      <TableFooter style={{position:'sticky',bottom:0}}>
      </TableFooter>
    </Table>
  </TableContainer>
  {filledRows.filter(value => value).length===dataToReturn.length && <Button style={{ display: 'block', margin: '0 auto' }} variant="contained" onClick={()=>{setConfirmation(true)}}>Save</Button>}
  </TableDiv>
  <TileDiv minWidth={tileViewLimit}>
    <Grid container spacing={3}>{
    dataToReturn.length>0 && dataToReturn.map((row,index) => {
      return(<Grid key={index} size={{ xs: 12, sm: 12, lg: 12, md: 12 }}>
      <CardContainer><Stack direction="column" spacing={1}>
        <div style={{display:"inline"}}>
          <Typography variant="h6" mb={1}>Sr No</Typography>
          <Typography component="span" variant="subtitle2">
          {row["srNo"]}
          </Typography>
        </div>
        <div style={{display:"inline"}}>
          <Typography variant="h6" mb={1}>Outcome</Typography>
          <Typography component="span" variant="subtitle2">
          <b>{row["poNumber"]}</b>{row['heading'] && <>::</>}<b>{row["heading"]}</b>::{row["pOutcome"]}
          </Typography>
        </div>
        <Button style={{justifyContent:"flex-start",paddingLeft:"15%",textAlign:"left"}} startIcon={row["StronglyDisagree"]?<IconCircleDotFilled color={theme.palette.secondary.main} width={30}/>:<IconCircleDot color={theme.palette.primary.main} width={30}/>} fullWidth variant={row["StronglyDisagree"]?"contained":"outlined"} onClick={()=>{handleRadio(row,"StronglyDisagree",index)}}>StronglyDisagree</Button>
        <Button style={{justifyContent:"flex-start",paddingLeft:"15%",textAlign:"left"}} startIcon={row["Disagree"]?<IconCircleDotFilled color={theme.palette.secondary.main} width={30}/>:<IconCircleDot color={theme.palette.primary.main} width={30}/>} fullWidth variant={row["Disagree"]?"contained":"outlined"} onClick={()=>{handleRadio(row,"Disagree",index)}}>Disagree</Button>
        <Button style={{justifyContent:"flex-start",paddingLeft:"15%",textAlign:"left"}} startIcon={row["ModeratelyAgree"]?<IconCircleDotFilled color={theme.palette.secondary.main} width={30}/>:<IconCircleDot color={theme.palette.primary.main} width={30}/>} fullWidth variant={row["ModeratelyAgree"]?"contained":"outlined"} onClick={()=>{handleRadio(row,"ModeratelyAgree",index)}}>ModeratelyAgree</Button>
        <Button style={{justifyContent:"flex-start",paddingLeft:"15%",textAlign:"left"}} startIcon={row["Agree"]?<IconCircleDotFilled color={theme.palette.secondary.main} width={30}/>:<IconCircleDot color={theme.palette.primary.main} width={30}/>} fullWidth variant={row["Agree"]?"contained":"outlined"} onClick={()=>{handleRadio(row,"Agree",index)}}>Agree</Button>
        <Button style={{justifyContent:"flex-start",paddingLeft:"15%",textAlign:"left"}} startIcon={row["StronglyAgree"]?<IconCircleDotFilled color={theme.palette.secondary.main} width={30}/>:<IconCircleDot color={theme.palette.primary.main} width={30}/>} fullWidth variant={row["StronglyAgree"]?"contained":"outlined"} onClick={()=>{handleRadio(row,"StronglyAgree",index)}}>StronglyAgree</Button>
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
export default FeedbackTableForAlumniFeedback;