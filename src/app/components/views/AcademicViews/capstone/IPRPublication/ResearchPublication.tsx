"use client"
import * as Yup from 'yup';
import { useFormik } from 'formik';
import Grid from '@mui/material/Grid';
import { FormikErrors } from 'formik';
import { Button,FormControl,FormControlLabel,InputLabel,MenuItem,Select,SelectChangeEvent,Stack,Switch,TextField,Tooltip,Typography, Zoom } from '@mui/material';
import PopOver from '../../Templates/PopOver';
import React, { useEffect, useRef,useState } from 'react';
import { IconCircleCheck, IconColumns, IconPencilX } from '@tabler/icons-react';
import CardContainer from '../../Templates/CardContainer';
import { CourseForResearchPublication, ResearchPublicationInterface } from '@/app/api/interfaces/academicaffair/capstone/interfaces';
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { FinalSubmissionForResearchPublication, getResearchPublicationCourses, getSavedSubmissionsForResearchPublication, saveSubmissionForResearchPublication, updateSubmissionForResearchPublication } from '@/app/actions/academicActions/Capstone';
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import TableForResearchPublication from './TableForResearchPublication';
import CompletionPopUp from '../../Templates/CompletionPopUp';
import ConfirmationDialog from '../../Templates/ConfirmationDialog';
interface Props{ }
interface GridProps { component: React.ReactNode; }
const GridWrapper:React.FC<GridProps>=({component})=>{
  return (<Grid size={{ lg: 4, sm: 6, xs: 12, md: 4 }}>{component}</Grid>);};
const ResearchPublication:React.FC<Props>=({})=>{
  const errorRef = useRef<Element | null>(null);
  const fileInputRef = useRef<HTMLLabelElement | null>(null);
  const [popUp,setPopUp]=useState<boolean>(false);
  const [errorMessage,setErrorMessage]=useState<string>('');
  const [fileName,setFileName]=useState<string>('');
  const [fileUploadButtonColor,setFileUploadButtonColor]=useState<boolean>(true);
  const [isUpdate,setIsUpdate]=useState<boolean>(false);
  const [courses,setCourses]=useState<CourseForResearchPublication[]>([]);
  const [submissions,setSubmissions]=useState<ResearchPublicationInterface[]>([]);
  const [updationID,setUpdationID]=useState<number>(0);
  const [updationFile,setUpdationFile]=useState<string>("");
  const [completionPopUp,setCompletionPopUp]=useState<boolean>(false);
  const [confirmationPopUp,setConfirmationPopUp]=useState<boolean>(false);
  const [finalSaveData,setFinalSaveData]=useState<ResearchPublicationInterface>({}as ResearchPublicationInterface);
  const { data: session } = useSession();
  const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any,batchYear: number }[] };
  const ResearchPublicationSchema = Yup.object({
    course: Yup.string().required('Course is required'),
    logRequestId: Yup.string().required('Log Request ID is required'),
    title: Yup.string().required('Title is required'),
    journalName: Yup.string().required('Journal Name is required'),
    volume: Yup.string().required('Volume is required'),
    publicationYear: Yup.string().required('Publication Year is required'),
    pageFrom: Yup.string().required('Starting Page no. is required'),
    pageTo: Yup.string().required('Ending Page no. is required'),
    indexingAgency: Yup.string().required('Indexing Agency is required'),
    otherAgency: Yup.string().when('indexingAgency', ([indexingAgency]) =>
      indexingAgency === "Any Other" ? Yup.string().required('Other Agency is required') : Yup.string().notRequired(),
    ),
    impactFactor: Yup.string().required('Impact Factor is required'),
    sjr: Yup.string().required('SJR is required'),
    issnNo: Yup.string().matches(/^[a-zA-Z0-9]+$/, 'ISSN No must be alphanumeric').required('ISSN No is required'),
    onlineLink: Yup.string().required('Online Link is required'),
    file: isUpdate? Yup.mixed().notRequired():Yup.mixed().required('Paper Publication/Acceptance Letter is required').test('fileType', 'Only PDF files are allowed',(value)=>{if (value && (value as File).type === 'application/pdf'){return true;}return false;}),
    isAffiliated: Yup.boolean()});

    const initialValues={course:'',logRequestId:'',title:'',journalName:'',volume:'',publicationYear:'',pageFrom:'',pageTo:'',
    indexingAgency:'',otherAgency:'',impactFactor:'',sjr:'',issnNo:'',onlineLink:'',file:null,isAffiliated:false};

    const handleSubmitForm = async () => {
      formik.handleSubmit();
      const errors: FormikErrors<{ [key: string]: string | undefined }> = await formik.validateForm();
      const errorKeys = Object.keys(errors);
      if (errorKeys.length > 0) {
        const firstError = errors[errorKeys[0]];
        const fieldElement = document.querySelector(`[name="${Object.keys(errors)[0]}"]`);
        errorRef.current = fieldElement;
        setPopUp(true);
        setErrorMessage(firstError?firstError:"");
        setTimeout(()=>{setPopUp(false);},1500);
        if(errorKeys.length===1 && errors.file && errors.file==="Paper Publication/Acceptance Letter is required"){
          errorRef.current=fileInputRef.current;
          setFileUploadButtonColor(false);
          setPopUp(true);
          setErrorMessage('File is required');
          setTimeout(()=>{setPopUp(false);},1500);
        }
        if(errors.file && errors.file==="Paper Publication/Acceptance Letter is required"){
          setFileUploadButtonColor(false);
        }
        return ;
      }
      if(!isUpdate){
        const timestamp = Date.now().toString();
        const last4Digits = timestamp.slice(-4);
        const formfields={
          CMAGroupID: formik.values.course,
          TitleOfPublication: formik.values.title,
          JournalName: formik.values.journalName,
          Volume: formik.values.volume,
          PublicationYear: formik.values.publicationYear,
          PageFrom: formik.values.pageFrom,
          PageTo: formik.values.pageTo,
          IndexingAgency: formik.values.indexingAgency,
          AnyOther: formik.values.otherAgency,
          ImpactFactor: formik.values.impactFactor,
          ISSNNO: formik.values.issnNo,
          OnlineLinkDOI: formik.values.onlineLink,
          FileName: formik.values.course+"_"+profilee.profileData[0]?.registerationNumber+"_"+last4Digits+"_"+"Publication",
          SJJR: formik.values.sjr,
          IsAffiliatedToLPU: formik.values.isAffiliated,
          LogRequestId: formik.values.logRequestId
        }
        const totalNonFileData = {
            routeKey:"academic.SavePublication",
            method:"Post",
            body:formfields,
            isFormData:true,
            isQueryString:false
        };
          if (!session || !session.user || !session.user.token) {
            throw new Error("Session or token is missing");
          }
          let splitValue = session.user.token.split("NEXT2121ANG");
          const credentialsJson = JSON.stringify(totalNonFileData);
          const { Data } = encryptData(credentialsJson, splitValue[1]);
          const formData=new FormData();
          formData.append("data",Data);
          if(formik.values.file!==null){
          formData.append("file",formik.values.file);}
          const response = await saveSubmissionForResearchPublication(formData);
          let apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          afterActivity();
          return ;
      }
      else{
        const timestamp = Date.now().toString();
        const last4Digits = timestamp.slice(-4);
        const formfields={
          IsUploaded:formik.values.file===null?false:true,
          Id: updationID,
          TitleOfPublication: formik.values.title,
          JournalName: formik.values.journalName,
          Volume: formik.values.volume,
          PublicationYear: formik.values.publicationYear,
          PageFrom: formik.values.pageFrom,
          PageTo: formik.values.pageTo,
          IndexingAgency: formik.values.indexingAgency,
          AnyOther: formik.values.otherAgency,
          ImpactFactor: formik.values.impactFactor,
          ISSNNO: formik.values.issnNo,
          OnlineLinkDOI: formik.values.onlineLink,
          FileName: formik.values.file===null?updationFile:formik.values.course+"_"+profilee.profileData[0]?.registerationNumber+"_"+last4Digits+"_"+"Publication",
          SJJR: formik.values.sjr,
          IsAffiliatedToLPU: formik.values.isAffiliated,
          LogRequestId: formik.values.logRequestId
        }
        const totalNonFileData = {
            routeKey:"academic.UpdatePublication",
            method:"Post",
            body:formfields,
            isFormData:true,
            isQueryString:false
        };
          if (!session || !session.user || !session.user.token) {
            throw new Error("Session or token is missing");
          }
          let splitValue = session.user.token.split("NEXT2121ANG");
          const credentialsJson = JSON.stringify(totalNonFileData);
          const { Data } = encryptData(credentialsJson, splitValue[1]);
          const formData=new FormData();
          formData.append("data",Data);
          if(formik.values.file==null){
          const dummyContent = "This is a dummy PDF file for testing purposes.";
          const blob = new Blob([dummyContent], { type: 'application/pdf' });
          const dummyFile = new File([blob], 'dummy_file.pdf', { 
            type: 'application/pdf',
            lastModified: new Date().getTime()
          });
          formData.append("file",dummyFile);}
          else{
            formData.append("file",formik.values.file);
          }
          const response = await updateSubmissionForResearchPublication(formData);
          let apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          afterActivity();
          return ;
      }
    }
    const afterActivity=()=>{
      setCompletionPopUp(true);
      setTimeout(()=>{
        setCompletionPopUp(false);
      },1500);
      clearForm();
      fetchPrerequisiteData();
    }
  const formik = useFormik({
    initialValues,
    validationSchema: ResearchPublicationSchema,
    onSubmit:()=>{}
    })
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      formik.setFieldValue(event.target.name,event.target.value);
    }
    const handleSelectChange = (event: SelectChangeEvent<string>) => {
      formik.setFieldValue(event.target.name, event.target.value);
    }
    const handleToggle = (event: React.ChangeEvent<HTMLInputElement>) => {
      formik.setFieldValue(event.target.name,!formik.values.isAffiliated);
    }
    const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.currentTarget.files?.[0];
      if (file) {setFileUploadButtonColor(true);
        formik.setFieldValue('file', file);
        setFileName(file.name);
      } else {setFileUploadButtonColor(false);
        formik.setFieldValue('file', null);
        setFileName('');
      }
    }
  const agencies = ["SCI", "UGC", "SCOPUS","Any Other"];
  const fetchPrerequisiteData=()=>{
    const getCourses=async()=>{
        const response = await getResearchPublicationCourses();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setCourses(parsedData);
      }
      getCourses();
    const getSubmissions=async()=>{
        const response = await getSavedSubmissionsForResearchPublication();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setSubmissions(parsedData);
      }
      getSubmissions();
  }
  useEffect(()=>{
    fetchPrerequisiteData();
  },[]);
const handleFormEdit=(data:ResearchPublicationInterface)=>{
  formik.resetForm();
  setIsUpdate(true);
  setUpdationID(data.id);
  setUpdationFile(data.fileName);
  formik.setFieldValue('course',data.cmaId);
  formik.setFieldValue('logRequestId',data.logRequestId);
  formik.setFieldValue('title',data.titleOfPublication);
  formik.setFieldValue('journalName',data.journalName);
  formik.setFieldValue('volume',data.volume);
  formik.setFieldValue('publicationYear',data.publicationYear);
  formik.setFieldValue('pageFrom',data.pageFrom);
  formik.setFieldValue('pageTo',data.pageTo);
  if(data.indexingAgency!=="Any Other" && agencies.includes(data.indexingAgency)){
    formik.setFieldValue('indexingAgency',data.indexingAgency);
    formik.setFieldValue('otherAgency',"");
  }else{
    formik.setFieldValue('indexingAgency',"Any Other");
    formik.setFieldValue('otherAgency',data.indexingAgency);
  }
  formik.setFieldValue('impactFactor',data.impactFactor);
  formik.setFieldValue('sjr',data.sjjr);
  formik.setFieldValue('issnNo',data.issnno);
  formik.setFieldValue('onlineLink',data.onlineLinkDOI);
  formik.setFieldValue('isAffiliated',data.affiliation);
  setFileName(data.fileName);
  setFileUploadButtonColor(true);
}
const clearForm=()=>{
  formik.setFieldValue('course',"");
  formik.setFieldValue('logRequestId',"");
  formik.setFieldValue('title',"");
  formik.setFieldValue('journalName',"");
  formik.setFieldValue('volume',"");
  formik.setFieldValue('publicationYear',"");
  formik.setFieldValue('pageFrom',"");
  formik.setFieldValue('pageTo',"");
  formik.setFieldValue('indexingAgency',"");
  formik.setFieldValue('otherAgency',"");
  formik.setFieldValue('impactFactor',"");
  formik.setFieldValue('sjr',"");
  formik.setFieldValue('issnNo',"");
  formik.setFieldValue('onlineLink',"");
  formik.setFieldValue('isAffiliated',false);
  formik.setFieldValue('file',null);
  setFileName("");
  setUpdationFile("");
  setFileUploadButtonColor(true);
  setIsUpdate(false);
}
const handleFinalSubmit=async(data:ResearchPublicationInterface)=>{
  setFinalSaveData(data);
  setConfirmationPopUp(true);
}
const decideFinalSave=(decision:boolean)=>{
  if(decision){
    finalSave();
  }
  setConfirmationPopUp(false);
}
const finalSave=async()=>{
  const formfields={Id: finalSaveData.id};
  const totalNonFileData = {
    routeKey:"academic.FinalSubmitPublication",
    method:"Post",
    body:formfields,
    isFormData:false,
    isQueryString:false
  };
  if (!session || !session.user || !session.user.token) {
    throw new Error("Session or token is missing");
  }
  let splitValue = session.user.token.split("NEXT2121ANG");
  const credentialsJson = JSON.stringify(totalNonFileData);
  const { Data } = encryptData(credentialsJson, splitValue[1]);
  const response = await FinalSubmissionForResearchPublication(Data);
  let apiData = response.ApiData;
  const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
  afterActivity();
  return ;
}
return(<div><CardContainer>
  <FormControl fullWidth>
  <Grid container spacing={3}>
    <GridWrapper component={
    <FormControl fullWidth>
    <InputLabel id="course-selection" sx={{color: 'grey'}}>Course</InputLabel>
    <Select size="medium" fullWidth labelId="course-selection" name="course" error={formik.touched.course && Boolean(formik.errors.course)} value={formik.values.course} label="Course" onChange={handleSelectChange}>
      {courses.map((course,index)=>{
      return <MenuItem key={index} value={course.cMaID}>{course.course}</MenuItem>})}
    </Select>
    </FormControl>}/>
    <GridWrapper component={<TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Log request Id" fullWidth name="logRequestId" error={formik.touched.logRequestId && Boolean(formik.errors.logRequestId)} value={formik.values.logRequestId} onChange={handleChange}/>}/>
    <GridWrapper component={<TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Subject/Title of Research Publication" fullWidth name="title" error={formik.touched.title && Boolean(formik.errors.title)} value={formik.values.title} onChange={handleChange}/>}/>
    <GridWrapper component={<TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Journal Name" fullWidth name="journalName" error={formik.touched.journalName && Boolean(formik.errors.journalName)} value={formik.values.journalName} onChange={handleChange}/>}/>
    <GridWrapper component={<TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Volume" fullWidth name="volume" error={formik.touched.volume && Boolean(formik.errors.volume)} value={formik.values.volume} onChange={handleChange}/>}/>
    <GridWrapper component={<FormControl fullWidth>
    <InputLabel id="year-selection" sx={{color: 'grey'}}>Year</InputLabel>
    <Select size="medium" fullWidth labelId="year-selection" name="publicationYear" error={formik.touched.publicationYear && Boolean(formik.errors.publicationYear)} value={formik.values.publicationYear} label="Year" onChange={handleSelectChange}>
    {Array.from({ length: 11 }, (_, i) => {
      const currentYear = new Date().getFullYear();
      return currentYear - 1 + i;
    }).map((year) => (
      <MenuItem key={year} value={year}>{year}</MenuItem>
    ))}
    </Select></FormControl>}/>
    <GridWrapper component={<div><TextField sx={{ width: '50%' }} slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Page From" name="pageFrom" error={formik.touched.pageFrom && Boolean(formik.errors.pageFrom)} value={formik.values.pageFrom} onChange={handleChange}/>
    <TextField sx={{ width: '50%' }} slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Page To" name="pageTo" error={formik.touched.pageTo && Boolean(formik.errors.pageTo)} value={formik.values.pageTo} onChange={handleChange}/></div>}/>
    <GridWrapper component={<Grid container direction="row">
    <FormControl sx={{ width: formik.values.indexingAgency=== 'Any Other'?'50%':'100%' }}>
    <InputLabel id="agency-selection" sx={{color: 'grey'}}>Indexing Agency</InputLabel>
    <Select size="medium" labelId="agency-selection" name="indexingAgency" error={formik.touched.indexingAgency && Boolean(formik.errors.indexingAgency)} value={formik.values.indexingAgency}  label="Indexing Agency" onChange={handleSelectChange}>
    {agencies.map((agency) => (
      <MenuItem key={agency} value={agency}>{agency}</MenuItem>
    ))}
    </Select>
    </FormControl>
    {formik.values.indexingAgency==='Any Other' && <TextField sx={{ width: '50%' }} disabled={formik.values.indexingAgency!== 'Any Other'} slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Any Other Agency" name="otherAgency" error={formik.touched.otherAgency && Boolean(formik.errors.otherAgency)} value={formik.values.otherAgency} onChange={handleChange}/>}
    </Grid>}/>
    <GridWrapper component={<TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Impact factor" fullWidth name="impactFactor" error={formik.touched.impactFactor && Boolean(formik.errors.impactFactor)} value={formik.values.impactFactor} onChange={handleChange}/>}/>
    <GridWrapper component={<TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="SJR" fullWidth name="sjr" error={formik.touched.sjr && Boolean(formik.errors.sjr)} value={formik.values.sjr} onChange={handleChange}/>}/>
    <GridWrapper component={<TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="ISSN No." fullWidth name="issnNo" error={formik.touched.issnNo && Boolean(formik.errors.issnNo)} value={formik.values.issnNo} onChange={handleChange}/>}/>
    <GridWrapper component={<TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Online Link/DOI" fullWidth name="onlineLink" error={formik.touched.onlineLink && Boolean(formik.errors.onlineLink)} value={formik.values.onlineLink} onChange={handleChange}/>}/>
    <GridWrapper component={<div><Tooltip slots={{ transition: Zoom }} title="Upload Publication/Acceptance Letter" arrow placement="bottom"><Button size="large" fullWidth ref={fileInputRef} variant="outlined" color={(fileUploadButtonColor||updationFile)?"primary":"error"} component="label">Upload File<input hidden type="file" accept=".pdf" onChange={handleFile}/></Button></Tooltip>
    {(fileName || updationFile)&& <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{fileName || updationFile}</Typography>}</div>}/>
    <GridWrapper component={<Stack direction="row">
    <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">Research Paper affiliated to LPU:</Typography>
    <FormControlLabel control={<Switch name="isAffiliated" checked={formik.values.isAffiliated} onChange={handleToggle} color="primary"/>}name="" label={formik.values.isAffiliated ? 'Yes' : 'No'} labelPlacement="start"/>
    </Stack>}/>
    <GridWrapper component={<Grid container>
      <Grid size={{xs:isUpdate?6:12,sm:isUpdate?6:12,md:isUpdate?6:12,lg:isUpdate?6:12}}><Button size="large" variant="outlined" fullWidth onClick={handleSubmitForm}>{isUpdate ? 'Update' : 'Submit'}</Button></Grid>
      <Grid size={{xs:isUpdate?6:0,sm:isUpdate?6:0,md:isUpdate?6:0,lg:isUpdate?6:0}}>{isUpdate && <Button size="large" variant="outlined" fullWidth onClick={clearForm}>Clear</Button>}</Grid>
      </Grid>}/>

  </Grid>
  {errorRef.current && popUp && <PopOver icon={<IconPencilX width={20}/>} title="Invalid Entry" message={errorMessage} anchor={errorRef.current}/>}
  </FormControl></CardContainer><br/>
  {submissions.length>0 && <div><Typography variant="h5">Submission Details</Typography>
  <br/>
  <TableForResearchPublication tileViewLimit={"956px"} data={submissions} handleFormEdit={handleFormEdit} handleFinalSubmit={handleFinalSubmit}/></div>}
  <CompletionPopUp maxWidth={'sm'} open={completionPopUp}>
    <div><IconCircleCheck size={200} color='green'/></div>
  </CompletionPopUp>
  <ConfirmationDialog open={confirmationPopUp} title={'Confirmation'} context={' Are you sure do you want to submit this for Supervisor approval'} decide={decideFinalSave}/>
  </div>
)}
export default ResearchPublication;