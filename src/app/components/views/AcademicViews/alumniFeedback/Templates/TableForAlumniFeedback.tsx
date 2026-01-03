"use client"
import styled from '@emotion/styled';
import { Box, Grid, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import CardContainer from '../../Templates/CardContainer';
import { AlumniResponse } from '@/app/api/interfaces/academicaffair/alumniFeedback/interfaces';
interface Props{
    data:AlumniResponse[];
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
const TableForAlumniFeedback:React.FC<Props>=({data,tileViewLimit="768px"})=>{
    const [rows,setRows]=useState<AlumniResponse[]>([]);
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
                            <TableCell sx={{ width:"70%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Outcome</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"30%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Response</Typography>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            rows && rows.map((row,index)=>{
                                return (
                                <RowWrapper key={index}>
                                    <TableRow>
                                        <TableCell sx={{ width:"70%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}><b>{row["ponumber"]}</b> {row['heading'] && <>::</>} <b>{row["heading"]}</b> :: {row["poutcome"]}</TableCell>
                                        <TableCell sx={{ width:"30%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["response"]}</TableCell>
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
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Outcome : </Box>
                                    </Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Response : </Box>
                                    {row['response']}</Typography>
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
export default TableForAlumniFeedback;
interface RowWrapperProps{
  children:React.ReactNode;
}
const RowWrapper:React.FC<RowWrapperProps>=({children})=>{
  return (
    <>{children}</>
  )
}