"use client"
import styled from '@emotion/styled';
import { Box, Button, Grid, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import CardContainer from "../Templates/CardContainer";
import { AcademicAchievementForPrethesis } from '@/app/api/interfaces/academicaffair/prethesis/interfaces';
interface Props{
    finalSubmit:boolean;
    data:AcademicAchievementForPrethesis[];
    tileViewLimit?:string;
    handleFormEdit:(items: AcademicAchievementForPrethesis) => void;
    handleDelete:(items: AcademicAchievementForPrethesis) => void;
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
const TableForAcademicAchievementsPrethesis:React.FC<Props>=({data,tileViewLimit="768px",handleFormEdit,handleDelete,finalSubmit})=>{
    const handleDownload=(fileName:string)=>{
        window.open(`http://172.19.2.52/umsweb/webftp/PHD/PhdScholarPreSubmissionDocument/${fileName}`, '_blank', 'noopener,noreferrer');
    }
return(
    <div>
        <TableDiv maxWidth={tileViewLimit}>
            <TableContainer>
                <Table sx={{ whiteSpace: "nowrap" }} stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Travel Grant</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Travel Grant Type</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Other Rewards</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Supporting Document</Typography>
                            </TableCell>
                            {!finalSubmit && <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Edit</Typography>
                            </TableCell>}
                            {!finalSubmit && <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Delete</Typography>
                            </TableCell>}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            data && data.map((row,index)=>{
                                return (
                                    <TableRow hover key={index}>
                                        <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["isTravelGrantRecieved"]}</TableCell>
                                        <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["travelGrantType"]}</TableCell>
                                        <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["otherRewards"]}</TableCell>
                                        <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row['supportingDocument'] && <Button onClick={()=>{handleDownload(row["supportingDocument"])}}>View File</Button>}</TableCell>
                                        {!finalSubmit && <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}><Button variant="outlined" onClick={()=>{handleFormEdit(row)}}>Edit</Button></TableCell>}
                                        {!finalSubmit && <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}><Button variant="outlined" onClick={()=>{handleDelete(row)}}>Delete</Button></TableCell>}
                                    </TableRow>)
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
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Travel Grant : </Box>
                                    {row['isTravelGrantRecieved']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Travel Grant Type : </Box>
                                    {row['travelGrantType']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Other Rewards : </Box>
                                    {row['otherRewards']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Supporting Document : </Box>
                                    {row['supportingDocument']}</Typography>
                                    {!finalSubmit && <Button fullWidth variant="outlined" onClick={()=>{handleFormEdit(row)}}>Edit</Button>}
                                    {!finalSubmit && <Button fullWidth variant="outlined" onClick={()=>{handleDelete(row)}}>Delete</Button>}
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
export default TableForAcademicAchievementsPrethesis;