"use client"
import { PatentInterface } from "@/app/api/interfaces/academicaffair/capstone/interfaces";
import styled from '@emotion/styled';
import { Box, Button, Collapse, Grid, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography, Zoom } from "@mui/material";
import { useState } from "react";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CardContainer from "../../Templates/CardContainer";
import CustomWidthDialog from "../../Templates/CustomWidthDialog";
import { IconCheck, IconLoader, IconX } from "@tabler/icons-react";
interface Props{
    data:PatentInterface[];
    tileViewLimit?:string;
    handleFormEdit:(items: PatentInterface) => void;
    handleFinalSubmit:(items: PatentInterface) => void;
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
const TableForPatent:React.FC<Props>=({data,tileViewLimit="768px",handleFormEdit,handleFinalSubmit})=>{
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
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Course</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"40%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Title Of Copyright</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"15%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Diary Number</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Recommendation</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Action</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"15%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Final Submission</Typography>
                            </TableCell>
                            <TableCell/>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            data && data.map((row,index)=>{
                                return (
                                <RowWrapper key={index}>
                                    <TableRow hover>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["courseCode"]}</TableCell>
                                        <TableCell sx={{ width:"40%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["titleOfCopyright"]}</TableCell>
                                        <TableCell sx={{ width:"15%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["diaryNumber"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}><Tooltip slots={{ transition: Zoom }} title={row['recommendation']} arrow placement="right">{row['recommendation']==="Pending"?<IconLoader color="orange" width={30}/>:row['recommendation']==="Recommended"?<IconCheck color="green" width={30}/>:row['recommendation']==="Not-Recommended"?<IconX color="red" width={30}/>:<div></div>}</Tooltip></TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{!row['isFinalSubmit'] && <Button variant="outlined" onClick={()=>{handleFormEdit(row)}}>Edit</Button>}</TableCell>
                                        <TableCell sx={{ width:"15%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{!row['isFinalSubmit'] && <Button variant="outlined" onClick={()=>{handleFinalSubmit(row)}}>Final Save</Button>}</TableCell>
                                        <TableCell onClick={()=>{handleRowExpand(index)}}><Button>{index===rowExpanded?"Hide":"View"}</Button></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={7}>
                                                  <Collapse in={index==rowExpanded} timeout="auto">
                                                      <div style={{ margin: 20 }}>
                                                            <PatentTableExpandible unStructured={row}/>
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
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Course Code : </Box>
                                    {row['courseCode']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Title Of Publication : </Box>
                                    {row['titleOfCopyright']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Diary Number : </Box>
                                    {row['diaryNumber']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Recommendation : </Box>
                                    {row['recommendation']}</Typography>
                                    <Button fullWidth variant="outlined" onClick={()=>{handleFormEdit(row)}}>Edit</Button>
                                    <Button fullWidth variant="outlined" onClick={()=>{handleFinalSubmit(row)}}>Final Save</Button>
                                </Stack>
                                <div style={{position:'absolute',top:0,right:0,marginTop:4,marginRight:4}}><Button size="small" onClick={()=>{setOpenDialogForExpand(true);setDialogComponent(<PatentTableExpandible unStructured={row}/>);}}>See More</Button></div>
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
export default TableForPatent;
interface RowWrapperProps{
  children:React.ReactNode;
}
const RowWrapper:React.FC<RowWrapperProps>=({children})=>{
  return (
    <>{children}</>
  )
}
interface PatentTableExpandibleProps{ unStructured:PatentInterface; }
const PatentTableExpandible:React.FC<PatentTableExpandibleProps>=({unStructured})=>{
  return(<CardContainer colour='primary.light' elevation={0}>
    <Grid container spacing={3}>
      <Grid size={{ lg: 3, sm: 3, xs: 4, md: 3 }}>
        <Typography variant="h6" mb={1}>Session</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.session}
        </Typography>
      </Grid>
      <Grid size={{ lg: 3, sm: 4, xs: 6, md: 3 }}>
        <Typography variant="h6" mb={1}>Group Code</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.groupCode}
        </Typography>
      </Grid>
      <Grid size={{ lg: 3, sm: 4, xs: 6, md: 3 }}>
        <Typography variant="h6" mb={1}>Date Of Filing</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.dateOfFiling}
        </Typography>
      </Grid>
      <Grid size={{ lg: 3, sm: 4, xs: 6, md: 3 }}>
        <Typography variant="h6" mb={1}>Is Final Submitted</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.isFinalSubmit?"yes":"No"}
        </Typography>
      </Grid>
      <Grid size={{ lg: 6, sm: 12, xs: 12, md: 6 }}>
        <Typography variant="h6" mb={1}>File</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.fileName}
        </Typography>
      </Grid>
      <Grid size={{ lg: 6, sm: 12, xs: 12, md: 6 }}>
        <Typography variant="h6" mb={1}>Guide Remarks</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.guideRemarks}
        </Typography>
      </Grid>
    </Grid></CardContainer>
  )
}