"use client"
import styled from '@emotion/styled';
import { Box, Button, Collapse, Grid, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography } from "@mui/material";
import { useState } from "react";
import { IconCheck,IconX } from "@tabler/icons-react";
import Zoom from '@mui/material/Zoom';
import CardContainer from "../Templates/CardContainer";
import CustomWidthDialog from "../Templates/CustomWidthDialog";
import { SavedPublication } from "@/app/api/interfaces/academicaffair/prethesis/interfaces";
interface Props{
    finalSubmit:boolean;
    data:SavedPublication[];
    tileViewLimit?:string;
    handleFormEdit:(items: SavedPublication) => void;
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
const TableForPublication:React.FC<Props>=({data,tileViewLimit="768px",handleFormEdit,finalSubmit})=>{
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
                            <TableCell sx={{ width:"50%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Paper Title</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Type</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Approval Remarks</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Is Thesis Work</Typography>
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
                                      <TableCell sx={{ width:"50%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["paperTitle"]}</TableCell>
                                      <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["type"]}</TableCell>
                                      <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["approvalRemarks"]}</TableCell>
                                      <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}><Tooltip slots={{ transition: Zoom }} title={row['isThesisWork']} arrow placement="right">{row['isThesisWork']==="Yes"?<IconCheck color="green" width={30}/>:<IconX color="red" width={30}/>}</Tooltip></TableCell>
                                      {!finalSubmit && <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{<Button variant="outlined" onClick={()=>{handleFormEdit(row)}}>Edit</Button>}</TableCell>}
                                      <TableCell onClick={()=>{handleRowExpand(index)}}><Button>{index===rowExpanded?"Hide":"View"}</Button></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
                                                  <Collapse in={index==rowExpanded} timeout="auto">
                                                      <div style={{ margin: 20 }}>
                                                            <PublicationTableExpandible unStructured={row}/>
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
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Paper Title : </Box>
                                    {row['paperTitle']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Type : </Box>
                                    {row['type']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Is Thesis Work : </Box>
                                    {row['isThesisWork']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Approval Remarks : </Box>
                                    {row['approvalRemarks']}</Typography>
                                    {!finalSubmit && <Button fullWidth variant="outlined" onClick={()=>{handleFormEdit(row)}}>Edit</Button>}
                                </Stack>
                                <div style={{position:'absolute',top:0,right:0,marginTop:4,marginRight:4}}><Button size="small" onClick={()=>{setOpenDialogForExpand(true);setDialogComponent(<PublicationTableExpandible unStructured={row}/>);}}>See More</Button></div>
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
export default TableForPublication;
interface RowWrapperProps{
  children:React.ReactNode;
}
const RowWrapper:React.FC<RowWrapperProps>=({children})=>{
  return (
    <>{children}</>
  )
}
interface PublicationTableExpandibleProps{ unStructured:SavedPublication; }
const PublicationTableExpandible:React.FC<PublicationTableExpandibleProps>=({unStructured})=>{
  return(
    <CardContainer colour='primary.light' elevation={0}>
    <Grid container spacing={3}>
      <Grid size={{ lg: 3, sm: 6, xs: 12, md: 4 }}>
        <Typography variant="h6" mb={1}>Type Of Paper</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.type}
        </Typography>
      </Grid>
      <Grid size={{ lg: 3, sm: 6, xs: 12, md: 4 }}>
        <Typography variant="h6" mb={1}>Log Request ID</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.logId}
        </Typography>
      </Grid>
      <Grid size={{ lg: 3, sm: 6, xs: 12, md: 4 }}>
        <Typography variant="h6" mb={1}>Publication Date</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.publicationDate}
        </Typography>
      </Grid>
      <Grid size={{ lg: 3, sm: 6, xs: 12, md: 4 }}>
        <Typography variant="h6" mb={1}>Volumne And Issue No.</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.volumeNo}
        </Typography>
      </Grid>
      <Grid size={{ lg: 3, sm: 6, xs: 12, md: 4 }}>
        <Typography variant="h6" mb={1}>ISSN No.</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.issn}
        </Typography>
      </Grid>
      <Grid size={{ lg: 3, sm: 6, xs: 12, md: 4 }}>
        <Typography variant="h6" mb={1}>Journal Indexing</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.indexedin}
        </Typography>
      </Grid>
      {unStructured.objectives!==null && <Grid size={{ lg: 12, sm: 12, xs: 12, md: 12 }}>
        <Typography variant="h6" mb={1}>Research Objective</Typography>
        <Box display="flex" flexWrap="wrap" gap={1}>
          {unStructured.objectives.split(",").map((objective, index) => (
            <Typography 
              key={index} 
              variant="subtitle1" 
              color="textSecondary"
              overflow="hidden"
              textOverflow="ellipsis"
              whiteSpace="normal"
              maxWidth="100%"
            >
              {objective}
            </Typography>
          ))}
        </Box>
      </Grid>}
      <Grid size={{ lg: 6, sm: 12, xs: 12, md:6 }}>
        <Typography variant="h6" mb={1}>Name Of Journal</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.nameofJournal}
        </Typography>
      </Grid>
    </Grid></CardContainer>
  )
}