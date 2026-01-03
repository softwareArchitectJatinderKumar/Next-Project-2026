"use client"
import styled from '@emotion/styled';
import { Box, Button, Grid, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import CustomCheckbox from '@/app/components/forms/theme-elements/CustomCheckbox';
import CardContainer from '../../Templates/CardContainer';
import { ObjectivesForDutyLeave } from '@/app/api/interfaces/academicaffair/dutyLeave/interfaces';
import ConfirmationDialog from '../../Templates/ConfirmationDialog';
interface Props{
    data:ObjectivesForDutyLeave[];
    tileViewLimit?:string;
    handleSave:(items: ObjectivesForDutyLeave[]) => void;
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
const TableForObjectivesForDutyLeave:React.FC<Props>=({data,tileViewLimit="768px",handleSave})=>{
    const [rows,setRows]=useState<ObjectivesForDutyLeave[]>([]);
    const [confirmation,setConfirmation]=useState<boolean>(false);
    useEffect(()=>{
        setRows(data);
    },[data]);
    const handleSelect=(row:number)=>{
        setRows(prevObjectives => 
            prevObjectives.map((objective, index) => 
            index === row 
                ? { ...objective, selected: !objective.selected } 
                : objective
            )
        );
    }
    const handleSaveButton=()=>{
        setConfirmation(true);
    }
    const decideConfirmation=(decision:boolean)=>{
        if(decision){
            handleSave(rows);
        }
        setConfirmation(false);
    }
return(
    <div>
        <TableDiv maxWidth={tileViewLimit}>
            <TableContainer>
                <Table sx={{ whiteSpace: "nowrap" }} stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Select Objectives</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"80%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Objectives</Typography>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            rows && rows.map((row,index)=>{
                                return (
                                <RowWrapper key={index}>
                                    <TableRow>
                                        <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}><CustomCheckbox checked={row['selected']} onChange={(e)=>{handleSelect(index)}}/></TableCell>
                                        <TableCell sx={{ width:"80%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["objectives"]}</TableCell>
                                    </TableRow>
                                </RowWrapper>)
                            })
                        }
                    </TableBody>
                </Table>
            </TableContainer>
        </TableDiv>
        <TileDiv minWidth={tileViewLimit}>
            <Grid container spacing={3}>
                {
                    rows && rows.map((row,index)=>{
                        return(
                        <Grid key={index} size={{ xs: 12, sm: 12, lg: 12, md: 12 }}>
                            <CardContainer>
                                <Stack direction="column" spacing={1}>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Select Objectives : </Box>
                                    <CustomCheckbox checked={row['selected']} onChange={(e)=>{handleSelect(index)}}/></Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Objectives : </Box>
                                    {row['objectives']}</Typography>
                                </Stack>
                            </CardContainer>
                        </Grid>)
                    })
                }
            </Grid>
        </TileDiv>
        <Button fullWidth onClick={handleSaveButton}>Save</Button>
        <ConfirmationDialog open={confirmation} title="Confirmation" context="Are you sure to submit these objectives" decide={decideConfirmation}/>
    </div>
)
}
export default TableForObjectivesForDutyLeave;
interface RowWrapperProps{
  children:React.ReactNode;
}
const RowWrapper:React.FC<RowWrapperProps>=({children})=>{
  return (
    <>{children}</>
  )
}