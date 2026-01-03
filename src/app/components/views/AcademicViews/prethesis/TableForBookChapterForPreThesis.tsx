"use client"
import styled from '@emotion/styled';
import { Box, Button, Grid, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { BookChapterForPreThesis } from "@/app/api/interfaces/academicaffair/prethesis/interfaces";
import CardContainer from "../Templates/CardContainer";
import CustomCheckbox from '@/app/components/forms/theme-elements/CustomCheckbox';
import ConfirmationDialog from '../Templates/ConfirmationDialog';
interface Props{
    isFinalSubmit:boolean;
    data:BookChapterForPreThesis[];
    tileViewLimit?:string;
    handleSave:(items: BookChapterForPreThesis[]) => void;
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
const TableForBookChapterForPreThesis:React.FC<Props>=({isFinalSubmit,data,tileViewLimit="768px",handleSave})=>{
    const [rows,setRows]=useState<BookChapterForPreThesis[]>([]);
    const [confirmation,setConfirmation]=useState<boolean>(false);
    useEffect(()=>{
        setRows(data);
    },[data]);
    const handleSelect=(row:number)=>{
        setRows(prevChapters => 
            prevChapters.map((chapter, index) => 
            index === row 
                ? { ...chapter, bookStatus: chapter.bookStatus==="0"?"1":"0"} 
                : chapter
            )
        );
    }
    const decide=(decision:boolean)=>{
        if(decision){
            const selected: BookChapterForPreThesis[] = rows.filter(row => row.bookStatus==="1");
            handleSave(selected);
        }
        setConfirmation(false);
    }
    const handleSaveButton=()=>{
        setConfirmation(true);
    }
return(
    <div>
        <TableDiv maxWidth={tileViewLimit}>
            <TableContainer>
                <Table sx={{ whiteSpace: "nowrap" }} stickyHeader>
                    <TableHead>
                        <TableRow>
                            {!isFinalSubmit && <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Select if related to your Thesis</Typography>
                            </TableCell>}
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Type</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Book Title</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"20%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Chapter Title</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Publication Date</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Indexing</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">Publication Name</Typography>
                            </TableCell>
                            <TableCell sx={{ width:"10%",whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"}}>
                                <Typography variant="h6">ISBN</Typography>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            rows && rows.map((row,index)=>{
                                return (
                                <RowWrapper key={index}>
                                    <TableRow>
                                        {!isFinalSubmit && <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}><CustomCheckbox disabled={isFinalSubmit} checked={row['bookStatus']==="1"} onChange={(e)=>{handleSelect(index)}}/></TableCell>}
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["dType"]}</TableCell>
                                        <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["bookTitle"]}</TableCell>
                                        <TableCell sx={{ width:"20%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["nameOfChapter"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["date"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["indexing"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["publisherName"]}</TableCell>
                                        <TableCell sx={{ width:"10%", whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"}}>{row["isbn"]}</TableCell>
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
                                    {!isFinalSubmit && <div><Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Select if related to your Thesis : </Box>
                                    <CustomCheckbox disabled={isFinalSubmit} checked={row['bookStatus']==="1"} onChange={(e)=>{handleSelect(index)}}/></Typography>
                                    </div>}
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Type : </Box>
                                    {row['dType']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Book Title : </Box>
                                    {row['bookTitle']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Chapter Title : </Box>
                                    {row['nameOfChapter']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Publication Date : </Box>
                                    {row['date']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Indexing : </Box>
                                    {row['indexing']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">Publication Name : </Box>
                                    {row['publisherName']}</Typography>
                                    <Typography textAlign="justify">
                                    <Box component="span" fontWeight="bold" fontSize="1rem">ISBN : </Box>
                                    {row['isbn']}</Typography>
                                </Stack>
                            </CardContainer>
                        </Grid>)
                    })
                }
            </Grid>
        </TileDiv>
        {!isFinalSubmit && <Stack alignItems="center"><Button onClick={handleSaveButton}>Save</Button></Stack>}
        <ConfirmationDialog open={confirmation} title={'Confirmation'} context={'Do you want Submit the selected Book Chapters?'} decide={decide}/>
    </div>
)
}
export default TableForBookChapterForPreThesis;
interface RowWrapperProps{
  children:React.ReactNode;
}
const RowWrapper:React.FC<RowWrapperProps>=({children})=>{
  return (
    <>{children}</>
  )
}