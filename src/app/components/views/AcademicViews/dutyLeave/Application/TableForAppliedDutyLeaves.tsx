"use client"
import styled from '@emotion/styled';
import { Box, Button, Grid, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import CardContainer from "../../Templates/CardContainer";
import { AppliedDutyLeave } from '@/app/api/interfaces/academicaffair/dutyLeave/interfaces';
interface Props{
    data:AppliedDutyLeave[];
    tileViewLimit?:string;
    handleObjectives:(items: AppliedDutyLeave) => void;
    handleDocument:(items: AppliedDutyLeave) => void;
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
const TableForAppliedDutyLeaves:React.FC<Props>=({data,tileViewLimit="768px",handleObjectives,handleDocument})=>{
return(
    <div>
        <TableDiv maxWidth={tileViewLimit}>
            <TableContainer>
                <Table sx={{ whiteSpace: "nowrap" }} stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width:"5%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Days</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"15%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">From Date</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"15%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">To Date</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Reason</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"15%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Applied On</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Approval Status</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Objectives</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Supporting Document</Typography>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            data && data.map((row,index)=>{
                                return (
                                <RowWrapper key={index}>
                                    <TableRow hover>
                                        <TableCell sx={{ width:"5%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["days"]}</TableCell>
                                        <TableCell sx={{ width:"15%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["fromDate"]}</TableCell>
                                        <TableCell sx={{ width:"15%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["toDate"]}</TableCell>
                                        <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["reason"]}</TableCell>
                                        <TableCell sx={{ width:"15%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["appliedDate"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["approvalStatus"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}><Button variant="outlined" onClick={()=>{handleObjectives(row)}}>Objectives</Button></TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}><Button variant="outlined" onClick={()=>{handleDocument(row)}}>View</Button></TableCell>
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
                    data && data.map((row,index)=>{
                        return(
                        <Grid key={index} size={{ xs: 12, sm: 12, lg: 12, md: 12 }}>
                            <CardContainer>
                                <Stack direction="column" spacing={1}>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Days : </Box>
                                    {row['days']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">From Date : </Box>
                                    {row['fromDate']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">To Date : </Box>
                                    {row['toDate']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Reason : </Box>
                                    {row['reason']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Applied Date : </Box>
                                    {row['appliedDate']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Approval Status : </Box>
                                    {row['approvalStatus']}</Typography>
                                    <Button fullWidth variant="outlined" onClick={()=>{handleObjectives(row)}}>Objectives</Button>
                                    <Button fullWidth variant="outlined" onClick={()=>{handleDocument(row)}}>View</Button>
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
export default TableForAppliedDutyLeaves;
interface RowWrapperProps{
  children:React.ReactNode;
}
const RowWrapper:React.FC<RowWrapperProps>=({children})=>{
  return (
    <>{children}</>
  )
}