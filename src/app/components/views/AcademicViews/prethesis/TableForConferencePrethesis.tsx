"use client"
import styled from '@emotion/styled';
import { Box, Button, Collapse, Grid, Link, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { useState } from "react";
import CardContainer from "../Templates/CardContainer";
import CustomWidthDialog from "../Templates/CustomWidthDialog";
import { ConferenceForPrethesis } from '@/app/api/interfaces/academicaffair/prethesis/interfaces';
interface Props{
    finalSubmit:boolean;
    data:ConferenceForPrethesis[];
    tileViewLimit?:string;
    handleFormEdit:(items: ConferenceForPrethesis) => void;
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
const TableForConferencePrethesis:React.FC<Props>=({data,tileViewLimit="768px",handleFormEdit,finalSubmit})=>{
    const [rowExpanded,setRowExpanded]=useState<number>(-1);
    const [dialogComponent,setDialogComponent]=useState<React.ReactNode>(<div></div>);
    const [openDialogForExpand,setOpenDialogForExpand]=useState<boolean>(false);
    const handleRowExpand=(row:number)=>{
        if(row==rowExpanded){setRowExpanded(-1)}else{setRowExpanded(row);}
    }
return(
    <div>
        <TableDiv maxWidth={tileViewLimit}>
            <TableContainer>
                <Table sx={{ whiteSpace: "nowrap" }} stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width:"15%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Approval Remarks</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Conference Name</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"15%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Conference Type</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"15%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Title of Research</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"15%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Conference Date</Typography>
                            </TableCell>
                            {!finalSubmit && <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Edit</Typography>
                            </TableCell>}
                            <TableCell/>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            data && data.map((row,index)=>{
                                return (
                                <RowWrapper key={index}>
                                    <TableRow hover>
                                        <TableCell sx={{ width:"15%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["approvalRemarks"]}</TableCell>
                                        <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["conferenceName"]}</TableCell>
                                        <TableCell sx={{ width:"15%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["conferenceType"]}</TableCell>
                                        <TableCell sx={{ width:"15%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["titleOfResearch"]}</TableCell>
                                        <TableCell sx={{ width:"15%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["conferenceDate"]}</TableCell>
                                        {!finalSubmit && <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}><Button variant="outlined" onClick={()=>{handleFormEdit(row)}}>Edit</Button></TableCell>}
                                        <TableCell onClick={()=>{handleRowExpand(index)}}><Button>{index===rowExpanded?"Hide":"View"}</Button></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
                                                  <Collapse in={index==rowExpanded} timeout="auto">
                                                      <div style={{ margin: 20 }}>
                                                            <ConferencePrethesisTableExpandible unStructured={row}/>
                                                      </div>
                                                  </Collapse>
                                              </TableCell>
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
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Approval Remarks : </Box>
                                    {row['approvalRemarks']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Conference Name : </Box>
                                    {row['conferenceName']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Conference Type : </Box>
                                    {row['conferenceType']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Title of Research : </Box>
                                    {row['titleOfResearch']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Conference Date : </Box>
                                    {row['conferenceDate']}</Typography>
                                    {!finalSubmit && <Button fullWidth variant="outlined" onClick={()=>{handleFormEdit(row)}}>Edit</Button>}
                                </Stack>
                                <div style={{position:'absolute',top:0,right:0,marginTop:4,marginRight:4}}><Button size="small" onClick={()=>{setOpenDialogForExpand(true);setDialogComponent(<ConferencePrethesisTableExpandible unStructured={row}/>);}}>See More</Button></div>
                            </CardContainer>
                        </Grid>)
                    })
                }
            </Grid>
        </TileDiv>
    <CustomWidthDialog open={openDialogForExpand} maxWidth="xl" title={"More Information"} children={dialogComponent} closeDialog={setOpenDialogForExpand}/>
    </div>
)
}
export default TableForConferencePrethesis;
interface RowWrapperProps{
  children:React.ReactNode;
}
const RowWrapper:React.FC<RowWrapperProps>=({children})=>{
  return (
    <>{children}</>
  )
}
interface ConferencePrethesisTableExpandibleProps{ unStructured:ConferenceForPrethesis; }
const ConferencePrethesisTableExpandible:React.FC<ConferencePrethesisTableExpandibleProps>=({unStructured})=>{
  return(
    <CardContainer colour='primary.light' elevation={0}>
    <Grid container spacing={3}>
        <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
            <Typography variant="h6" mb={1}>Indexing</Typography>
            <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
            {unStructured.indexing}
            </Typography>
        </Grid>
        <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
            <Typography variant="h6" mb={1}>Participation Type</Typography>
            <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
            {unStructured.participationType}
            </Typography>
        </Grid>
        <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
            <Typography variant="h6" mb={1}>Conference Location</Typography>
            <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
            {unStructured.conferenceLocation}
            </Typography>
        </Grid>
        <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
            <Typography variant="h6" mb={1}>Authors</Typography>
            <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
            {unStructured.authors}
            </Typography>
        </Grid>
        <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
            <Typography variant="h6" mb={1}>Is Thesis Outcome</Typography>
            <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
            {unStructured.isThesisOutcome}
            </Typography>
        </Grid>
        <Grid size={{ lg: 4, sm: 12, xs: 12, md: 6 }}>
            <Typography variant="h6" mb={1}>Is LPU Affiliation</Typography>
            <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
            {unStructured.isLPUAffliation}
            </Typography>
        </Grid>
        <Grid size={{ lg: 12, sm: 12, xs: 12, md: 12 }}>
            <Typography variant="h6" mb={1}>Uploaded File</Typography>
            <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
            <Link href={`http://172.19.2.52/umsweb/webftp/PHD/PhdScholarPreSubmissionDocument/${unStructured.fileName}`}>{unStructured.fileName}</Link>
            </Typography>
        </Grid>
    </Grid></CardContainer>
  )
}