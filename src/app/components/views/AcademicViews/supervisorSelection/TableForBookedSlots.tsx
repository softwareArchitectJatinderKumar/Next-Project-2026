"use client"
import styled from '@emotion/styled';
import { Box, Button, Grid, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import CardContainer from '../Templates/CardContainer';
import { BookedSlot } from '@/app/api/interfaces/academicaffair/supervisorSelection/interfaces';
interface Props{
    data:BookedSlot[];
    tileViewLimit?:string;
    handleUpload:(items: BookedSlot) => void;
    handleDownload:(items: string | null) => void;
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
const TableForBookedSlot:React.FC<Props>=({data,tileViewLimit="768px",handleUpload,handleDownload})=>{
return(
    <div>
        <TableDiv maxWidth={tileViewLimit}>
            <TableContainer>
                <Table sx={{ whiteSpace: "nowrap" }} stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">UID</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Supervisor</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Discipline</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Slot Date</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Slot Time</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Venue</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Category</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">File Upload</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Attachment</Typography>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            data && data.map((row,index)=>{
                                return (
                                <RowWrapper key={index}>
                                    <TableRow hover>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["Uid"]}</TableCell>
                                        <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["Supervisor"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["Discipline"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["SlotDate"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["SlotTime"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["Venue"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["Category"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row['Check']==="1"?<Button fullWidth variant="outlined" onClick={()=>{handleUpload(row)}}>Upload</Button>:<h4>Meeting Held</h4>}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{(row['Attachment']!==null && row['Attachment']!=="") && <Button fullWidth variant="outlined" onClick={()=>{handleDownload(row['Attachment'])}}>Download</Button>}</TableCell>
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
                                    <Box component="span" fontWeight="bold" fontSize="1rem">UID : </Box>
                                    {row['Uid']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Supervisor : </Box>
                                    {row['Supervisor']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Discipline : </Box>
                                    {row['Discipline']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Slot Date : </Box>
                                    {row['SlotDate']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Slot Time : </Box>
                                    {row['SlotTime']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Venue : </Box>
                                    {row['Venue']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Category : </Box>
                                    {row['Category']}</Typography>
                                    {row['Check']==="1"?<Button fullWidth variant="outlined" onClick={()=>{handleUpload(row)}}>Upload</Button>:<h4>Meeting Held</h4>}
                                    {(row['Attachment']!==null && row['Attachment']!=="") && <Button fullWidth variant="outlined" onClick={()=>{handleDownload(row['Attachment'])}}>Download</Button>}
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
export default TableForBookedSlot;
interface RowWrapperProps{
  children:React.ReactNode;
}
const RowWrapper:React.FC<RowWrapperProps>=({children})=>{
  return (
    <>{children}</>
  )
}