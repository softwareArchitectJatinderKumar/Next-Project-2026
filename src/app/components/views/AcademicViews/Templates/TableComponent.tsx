"use client";
import * as React from "react";
import {TableContainer,Table,TableRow,TableCell,TableBody,Typography,TableHead,Button,Badge,Fab,Tooltip,Collapse, Stack, Chip, Box} from "@mui/material";
import CustomCheckbox from "@/app/components/forms/theme-elements/CustomCheckbox";
import PopOver from "./PopOver";
import { BenefitStatusForCompetitive, BenefitStatusForPlacement, Course } from "@/app/api/interfaces/academicaffair/studentAcademicBenefit/interfaces";
import ConfirmationDialog from "./ConfirmationDialog";
import { ArrowUpward } from '@mui/icons-material';
import Zoom from '@mui/material/Zoom';
import { AcademicTask, CourseOutcome } from "@/app/api/interfaces/academicaffair/curriculum/interfaces";
import CustomWidthDialog from "./CustomWidthDialog";
import { IconClipboardCheck,IconPointerExclamation,IconCheck,IconX,IconLoader,IconHandFinger } from '@tabler/icons-react';
import { Column } from "@/app/api/interfaces/academicaffair/interfaces";
import CustomRadio from "@/app/components/forms/theme-elements/CustomRadio";
import styled from '@emotion/styled';
import CardContainer from "./CardContainer";
import Grid from '@mui/material/Grid';
import { BooksDetails,  ChapterDetails,  ConferenceDetails,  CopyRightDetails,  FundedProjectDetails,  PatentDetails,  ResearchPaperDetails,  SupervisorQualification } from "@/app/api/interfaces/academicaffair/supervisorSelection/interfaces";
import { PhDDisciplinePreferenceEntryDetail } from "@/app/api/interfaces/academicaffair/phDDisciplinePreferenceEntry/interfaces";
import { CourseOutcomeSavedFeedback } from "@/app/api/interfaces/academicaffair/courseOutcomeFeedback/interfaces";
import { RecomandationStatusInterface, StudentInterface, StudentRevenueIdeaInterface } from "@/app/api/interfaces/academicaffair/studentRevenueIdea/interfaces";
interface Props{
  maxHeight?:number;
  selectLimit?:number;
  columns:Column[];
  data:Course[] | CourseOutcome[] | AcademicTask[] | BenefitStatusForCompetitive[] | BenefitStatusForPlacement[] | SupervisorQualification[]
  | PhDDisciplinePreferenceEntryDetail[] | CourseOutcomeSavedFeedback[] | RecomandationStatusInterface[] | StudentRevenueIdeaInterface[]
  | StudentInterface[] | ResearchPaperDetails[] | ConferenceDetails[] | BooksDetails[] | ChapterDetails[] | PatentDetails[] | CopyRightDetails[]
  | FundedProjectDetails[];//ADD INTERFACE WHENEVER YOU ARE GOING TO USE TABLE COMPONENT
  saveSelect?:(items: any) => void;
  RowExpandComponent?:React.ComponentType<any>;
  radio?:(item: any) => void;
  confirmationDialogContext?:string;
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
const formatHeader = (str: string) => {
  return str.replace(/([A-Z])/g, ' $1').replace(/^./, (match) => match.toUpperCase());
};
const TableComponent:React.FC<Props>=({maxHeight,selectLimit,saveSelect,columns,data,RowExpandComponent,radio,confirmationDialogContext,tileViewLimit="768px"})=>{
  const tableRef = React.useRef<HTMLDivElement>(null);
  const tileRef = React.useRef<HTMLDivElement>(null);
  interface Row{ isChecked: boolean; dataRow: typeof data[0]; isRadio: boolean;}
  const tooltipRef = React.useRef<HTMLElement | null>(null);
  const [selected,setSelected]=React.useState<number>(0);
  const [pop,setPop]=React.useState<boolean>(false);
  const [rows,setRows]=React.useState<Row[]>([]);
  const [confirmation,setConfirmation]=React.useState<boolean>(false);
  const [openDialog,setOpenDialog]=React.useState<boolean>(false);
  const [dialogComponent,setDialogComponent]=React.useState<React.ReactNode>(<div></div>);
  const [dialogTitle,setDialogTitle]=React.useState<string>("");
  const [rowExpanded,setRowExpanded]=React.useState<number>(-1);
  const [tilePop,setTilePop]=React.useState<boolean>(false);
  React.useEffect(() => {
    setRows(data.map((item) => ({ isChecked: false,dataRow: item,isRadio: false })));
  }, [data]);
  const handleSelect=(e:React.ChangeEvent<HTMLInputElement>|React.MouseEvent<HTMLButtonElement, MouseEvent>,row:number)=>{
    tooltipRef.current=e.target as HTMLElement;
    if(selected===0 && !rows[row]['isChecked']){
      setTilePop(true);
      setTimeout(()=>{setTilePop(false);},1500);
    }
    if (selectLimit && rows.filter(value => value['isChecked']).length >=selectLimit && !rows[row]['isChecked']) {
      setPop(true);
      setTimeout(()=>{setPop(false);},1500);
    }else{
      setRows((prevArray) => {
        const newArray = [...prevArray];
        setSelected(selected+(newArray[row]['isChecked']?-1:1));
        newArray[row]['isChecked'] = !newArray[row]['isChecked'];
        newArray.sort((a, b) => (b['isChecked'] ? 1 : 0) - (a['isChecked'] ? 1 : 0));
        return newArray;
      });
    }}
    const saveSelection=(decision:boolean)=>{
      if(decision && saveSelect){
      const items=rows.filter(row=>row['isChecked']).map(row => row.dataRow);
      saveSelect(items);}setConfirmation(false);
      }
    const handleDialogComponent=(component:React.ReactNode,componentTitle:string)=>{
      setDialogTitle(componentTitle);
      setDialogComponent(component);
      setOpenDialog(true);
    }
    const handleRowExpand=(row:number)=>{
      if(row==rowExpanded){setRowExpanded(-1)}else{setRowExpanded(row);}
    }
    const handleRadio=(row:number)=>{
      const updatedData = rows.map((item, i) =>
        i === row ? { ...item, isRadio: true } : { ...item, isRadio: false }
      );
      setRows(updatedData);
      if(radio){
      radio(rows[row]['dataRow']);}
    }
return (<div ref={tileRef}>
  <TableDiv maxWidth={tileViewLimit}>
  <TableContainer sx={{ maxHeight: maxHeight }} ref={tableRef}>
    <Table sx={{ whiteSpace: "nowrap" }} stickyHeader>
      <TableHead>
        <TableRow>
        {radio?<TableCell/>:null}
        {selectLimit && <TableCell><Badge badgeContent={selected} color="primary"><Typography variant="h6">Select</Typography></Badge></TableCell>}
        {columns.map((column) => (
          <TableCell sx={column.width ? { width:column.width,whiteSpace: "normal", overflow: "hidden", textOverflow: "ellipsis"} : {}} key={column.name}>
            {column.component ? (
              <Badge sx={{ cursor: 'pointer' }} badgeContent="?" color="primary" onClick={()=>{handleDialogComponent(column.component,column.componentTitle?column.componentTitle:column.name)}}>
                <Typography variant="h6">{formatHeader(column.name)}</Typography>
              </Badge>
            ) : (
              <Typography variant="h6">{formatHeader(column.name)}</Typography>
            )}
          </TableCell>
        ))}
        {RowExpandComponent && <TableCell/>}
        </TableRow>
      </TableHead>
      <TableBody>
        {rows && rows.map((row,index) => {
          return (<RowWrapper key={index}>
          <TableRow selected={row['isChecked']} hover>
          {radio?<TableCell><CustomRadio checked={row['isRadio']} onChange={(e)=>{handleRadio(index)}}/></TableCell>:null}
          {selectLimit && <TableCell>
          <CustomCheckbox checked={row['isChecked']} onChange={(e)=>{handleSelect(e,index)}}/>
          </TableCell>}
            {columns.map((column,indx) => (
              <TableCell sx={column.width ? { width:column.width,whiteSpace:"normal",overflow:"hidden",textOverflow: "ellipsis"} : {}} key={indx}>
                <Typography component="span" variant="subtitle2">
                {!column.contentType?row['dataRow'][column.name as keyof typeof row['dataRow']]:null}
                {column.contentType==="boolean"?(row['dataRow'][column.name as keyof typeof row['dataRow']]?<IconCheck color="green" width={30}/>:(row['dataRow'][column.name as keyof typeof row['dataRow']]===false?<IconX color="red" width={30}/>:null)):null}
                {column.contentType==="button"?
                <Button variant="outlined" onClick={()=>{column.ButtonForRow?.onClick(row['dataRow'])}}>{column.ButtonForRow?.label}</Button>:null}
                {column.contentType==="status"?
                row['dataRow'][column.name as keyof typeof row['dataRow']]==="pending"?<IconLoader color="orange" width={30}/>:row['dataRow'][column.name as keyof typeof row['dataRow']]==="done"?<IconCheck color="green" width={30}/>:row['dataRow'][column.name as keyof typeof row['dataRow']]==="cancelled"?<IconX color="red" width={30}/>:null:null}
                {column.contentType==="yes/no"?
                row['dataRow'][column.name as keyof typeof row['dataRow']]===" "?<IconLoader color="orange" width={30}/>:row['dataRow'][column.name as keyof typeof row['dataRow']]==="Yes"?<IconCheck color="green" width={30}/>:row['dataRow'][column.name as keyof typeof row['dataRow']]==="No"?<IconX color="red" width={30}/>:null:null}
                </Typography>
              </TableCell>
            ))}
            {RowExpandComponent?<TableCell onClick={()=>{handleRowExpand(index)}}><Button>{index===rowExpanded?"Hide":"View"}</Button></TableCell>:null}
          </TableRow>
          {RowExpandComponent?
          <TableRow>
          <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={columns.length+1}>
              <Collapse in={index==rowExpanded} timeout="auto" /*unmountOnExit*/>
                  <div style={{ margin: 20 }}>
                      <RowExpandComponent unStructured={row['dataRow']}/>
                  </div>
              </Collapse>
          </TableCell>
      </TableRow>:null}</RowWrapper>)
          })}
      </TableBody>
    </Table>
  </TableContainer>
  {selected>0 && maxHeight?<Tooltip slots={{ transition: Zoom }} title="See Selections" arrow placement="right">
  <Fab onClick={()=>{if (tableRef.current) {tableRef.current.scrollTop = 0;}}} size="small" color="primary" sx={{position: 'absolute',bottom: 8,left: 80,zIndex: 1}}><ArrowUpward/></Fab></Tooltip>:null}
  </TableDiv>
  <TileDiv minWidth={tileViewLimit}>
    <Grid container spacing={3}>{
  rows && rows.map((row,index) => {
    return(<Grid key={index} size={{ xs: 12, sm: 12, lg: 12, md: 12 }}>
    <CardContainer><Stack direction="column" spacing={1}>{        
    columns.map((column,indx) =>{
      return(
        <Typography key={indx} textAlign="justify">
        {column.contentType!=="button"?<Box component="span" fontWeight="bold" fontSize="1rem">{formatHeader(column.name)}: </Box>:null}
        {!column.contentType?row['dataRow'][column.name as keyof typeof row['dataRow']]:null}
        {column.contentType==="boolean"?(row['dataRow'][column.name as keyof typeof row['dataRow']]?<IconCheck color="green" width={30}/>:<IconX color="red" width={30}/>):null}
        {column.contentType==="button"?
        <Button fullWidth variant="outlined" onClick={()=>{column.ButtonForRow?.onClick(row['dataRow'])}}>{column.ButtonForRow?.label}</Button>:null}
        {column.contentType==="status"?
        row['dataRow'][column.name as keyof typeof row['dataRow']]==="pending"?<IconLoader color="orange" width={30}/>:row['dataRow'][column.name as keyof typeof row['dataRow']]==="done"?<IconCheck color="green" width={30}/>:<IconX color="red" width={30}/>:null}
        </Typography>)
  })}</Stack>
  {RowExpandComponent &&
  <div style={{position:'absolute',top:0,right:0,marginTop:4,marginRight:4}}><Button size="small" onClick={()=>{setOpenDialog(true);setDialogComponent(<RowExpandComponent unStructured={row['dataRow']}/>);setDialogTitle("More Details");}}>See More</Button></div>}
  {selectLimit && <Button fullWidth variant={row['isChecked']?"contained":"outlined"} onClick={(e)=>{handleSelect(e,index)}}>{row['isChecked']?"Selected":"Select"}</Button>}
  </CardContainer></Grid>)
  })
  }</Grid>
  {tilePop && tileRef.current && <PopOver icon={<IconHandFinger width={30}/>} anchor={tileRef.current} title={"Scroll up to see selections"} message={""}/>}
  </TileDiv>
  {saveSelect && <Button onClick={()=>{setConfirmation(true)}} style={{position: 'absolute',bottom: 8,left: 10,zIndex: 1}}>Save</Button>}
  {pop && tooltipRef.current?<PopOver icon={<IconPointerExclamation width={30}/>} anchor={tooltipRef.current} title={"Select Limit Reached"} message={""}/>:null}
  <ConfirmationDialog icon={<IconClipboardCheck width={30}/>} open={confirmation} title="Selection Confirmation" context={confirmationDialogContext?confirmationDialogContext:"validate whether you want to Submit the rows you selected or do the selection again."} decide={saveSelection}/>
  <CustomWidthDialog open={openDialog} maxWidth="xl" title={dialogTitle} children={dialogComponent} closeDialog={(decision:boolean)=>{setOpenDialog(decision);}}/>
  </div>
  );
};
interface RowWrapperProps{
  children:React.ReactNode;
}
const RowWrapper:React.FC<RowWrapperProps>=({children})=>{
  return (
    <>{children}</>
  )
}
export default TableComponent;