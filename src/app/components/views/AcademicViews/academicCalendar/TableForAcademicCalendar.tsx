"use client"
import styled from '@emotion/styled';
import { Box, Grid, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import CardContainer from '../Templates/CardContainer';
import { Activity } from '@/app/api/interfaces/academicaffair/academicCalendar/interfaces';
interface Props{
    data:Activity[];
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
const TableForAcademicCalendar:React.FC<Props>=({data,tileViewLimit="768px"})=>{
    const [rows,setRows]=useState<Activity[]>([]);
    useEffect(()=>{
        setRows(data);
    },[data]);
return(
    <div>
        <TableDiv maxWidth={tileViewLimit}>
            <TableContainer>
                <Table sx={{ whiteSpace: "nowrap" }} stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width:"55%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Name</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Date</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"25%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Status</Typography>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            rows && rows.map((row,index)=>{
                                return (
                                <RowWrapper key={index}>
                                    <TableRow>
                                        <TableCell sx={{ width:"55%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["name"]}</TableCell>
                                        <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["date"]}</TableCell>
                                        <TableCell sx={{ width:"25%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["status"]}</TableCell>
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
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Name : </Box>
                                    {row['name']}
                                    </Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Date : </Box>
                                    {row['date']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Status : </Box>
                                    {row['status']}</Typography>
                                </Stack>
                            </CardContainer>
                        </Grid>)
                    })
                }
            </Grid>
        </TileDiv>
    </div>
)
}
export default TableForAcademicCalendar;
interface RowWrapperProps{
  children:React.ReactNode;
}
const RowWrapper:React.FC<RowWrapperProps>=({children})=>{
  return (
    <>{children}</>
  )
}