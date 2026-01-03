"use client"
import * as Yup from 'yup';
import { useFormik } from 'formik';
import Grid from '@mui/material/Grid';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Button, FormControl, FormHelperText, InputLabel, MenuItem, Select, SelectChangeEvent, TextField, Tooltip, Typography, Zoom} from '@mui/material';
import CardContainer from '../../Templates/CardContainer';
import { CourseForPatent, PatentInterface } from '@/app/api/interfaces/academicaffair/capstone/interfaces';
import { useEffect, useState } from 'react';
import { FinalSubmissionForPatent, getPatentCourses, getSavedSubmissionsForPatent, saveSubmissionForPatent, updateSubmissionForPatent } from '@/app/actions/academicActions/Capstone';
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import TableForPatent from './TableForPatent';
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import CompletionPopUp from '../../Templates/CompletionPopUp';
import { IconCircleCheck } from '@tabler/icons-react';
import ConfirmationDialog from '../../Templates/ConfirmationDialog';
interface Props{}
const Patent:React.FC<Props>=({})=>{
  const [fileName,setFileName]=useState<string>('');
  const [fileUploadButtonColor,setFileUploadButtonColor]=useState<boolean>(true);
  const [isUpdate,setIsUpdate]=useState<boolean>(false);
  const [courses,setCourses]=useState<CourseForPatent[]>([]);
  const [submissions,setSubmissions]=useState<PatentInterface[]>([]);
  const [updationId,setUpdationId]=useState<number>(0);
  const [updationFile,setUpdationFile]=useState<string>("");
  const [completionPopUp,setCompletionPopUp]=useState<boolean>(false);
  const [confirmationPopUp,setConfirmationPopUp]=useState<boolean>(false);
  const [finalSaveData,setFinalSaveData]=useState<PatentInterface>({}as PatentInterface);
  const { data: session } = useSession();
  const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any,batchYear: number }[] };
  const PatentSchema = Yup.object({
    course: Yup.string().required('Course is required'),
    title: Yup.string().required('Title is required'),
    logRequestId: Yup.string().required('Log Request ID is required'),
    dateOfFiling: Yup.date().required('Date of filing is required').min(new Date(), 'Date of filing cannot be in the past'),
    file: isUpdate? Yup.mixed().notRequired():Yup.mixed().required('Acknowledgement Receipt/Granted Document is required')});
    const currentDate: Date = new Date();
    const initialValues = {course: "",logRequestId:"",title: '',dateOfFiling:currentDate.setHours(0, 0, 0, 0),file: null};
    const afterAllChecks=async()=>{
      if(isUpdate){
        const timestamp = Date.now().toString();
        const last4Digits = timestamp.slice(-4);
        const date = new Date(formik.values.dateOfFiling);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;
        const courseValues=formik.values.course.split("-");
        const formfields={
          IsUploaded:formik.values.file==null?false:true,
          Id:updationId,
          CMAGroupID: courseValues[0],
          CourseCode: courseValues[1],
          TitleOfCopyright: formik.values.title,
          DateOfFiling: formattedDate,
          DiaryNumber: formik.values.logRequestId,
        CopyrightFileName: formik.values.file==null?updationFile:courseValues[0]+"_"+profilee.profileData[0]?.registerationNumber+"_"+last4Digits+"_"+"Patent"
        }
        const totalNonFileData = {
            routeKey:"academic.UpdatePatent",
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
          const response = await updateSubmissionForPatent(formData);
          let apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          afterActivity();
          return ;
      }
      else{
        const timestamp = Date.now().toString();
        const last4Digits = timestamp.slice(-4);
        const date = new Date(formik.values.dateOfFiling);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;
        const courseValues=formik.values.course.split("-");
        const formfields={
          CMAGroupID: courseValues[0],
          CourseCode: courseValues[0],
          TitleOfCopyright: formik.values.title,
          DateOfFiling: formattedDate,
          DiaryNumber: formik.values.logRequestId,
          CopyrightFileName: courseValues[0]+"_"+profilee.profileData[0]?.registerationNumber+"_"+last4Digits+"_"+"Patent"
        }
        const totalNonFileData = {
            routeKey:"academic.SavePatent",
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
          const response = await saveSubmissionForPatent(formData);
          let apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          afterActivity();
          return ;
      }
    }
    const handleSubmitForm=async ()=>{
      formik.handleSubmit();
      if(fileName===""){setFileUploadButtonColor(false);}
    }
    const formik = useFormik({
      initialValues,
      validationSchema: PatentSchema,
      onSubmit:afterAllChecks,
      });
      const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        formik.setFieldValue(event.target.name, event.target.value);
      };
      const handleSelectChange = (event: SelectChangeEvent<string>) => {
        formik.setFieldValue(event.target.name, event.target.value);
      };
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
  const fetchPrerequisiteData=()=>{
        const getCourses=async()=>{
        const response = await getPatentCourses();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setCourses(parsedData);
      }
      getCourses();
    const getSubmissions=async()=>{
        const response = await getSavedSubmissionsForPatent();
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
  const afterActivity=()=>{
    setCompletionPopUp(true);
    setTimeout(()=>{
      setCompletionPopUp(false);
    },1500);
    clearForm();
    fetchPrerequisiteData();
  }
const handleFormEdit=(data:PatentInterface)=>{
  formik.resetForm();
  setIsUpdate(true);
  setUpdationId(data.id);
  setUpdationFile(data.fileName);
  formik.setFieldValue('course',data.cmaId+"-"+data.courseCode);
  formik.setFieldValue('logRequestId',data.diaryNumber);
  formik.setFieldValue('title',data.titleOfCopyright);
  formik.setFieldValue('dateOfFiling',data.dateOfFiling);
  setFileName(data.fileName);
  setFileUploadButtonColor(true);
}
const clearForm=()=>{
  formik.setFieldValue('course',"");
  formik.setFieldValue('logRequestId',"");
  formik.setFieldValue('title',"");
  formik.setFieldValue('dateOfFiling',currentDate.setHours(0, 0, 0, 0));
  formik.setFieldValue('file',null);
  setFileName("");
  setUpdationFile("");
  setFileUploadButtonColor(true);
  setIsUpdate(false);
}
const handleFinalSubmit=(data:PatentInterface)=>{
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
    routeKey:"academic.FinalSubmitPatent",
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
  const response = await FinalSubmissionForPatent(Data);
  let apiData = response.ApiData;
  const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
  afterActivity();
  return ;
}
return(<div><CardContainer>
  <FormControl fullWidth>
  <Grid container spacing={3}>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <FormControl fullWidth>
    <InputLabel id="course-selection" sx={{color: 'grey'}}>Course</InputLabel>
    <Select size="medium" fullWidth name="course" labelId="course-selection" value={formik.values.course} label="Course" onChange={handleSelectChange} error={formik.touched.course && Boolean(formik.errors.course)}>
      {courses.map((course,index)=>{
      return <MenuItem key={index} value={course.cMaID+"-"+course.courseCode}>{course.course}</MenuItem>})}
    </Select>
    </FormControl>
    {formik.touched.course && formik.errors.course && (
        <FormHelperText error>{JSON.stringify(formik.errors.course)}</FormHelperText>
      )}
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Log request Id" name="logRequestId" fullWidth value={formik.values.logRequestId} onChange={handleChange} error={formik.touched.logRequestId && Boolean(formik.errors.logRequestId)} helperText={formik.touched.logRequestId && formik.errors.logRequestId}/>
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Subject/Title of Patent" name="title" fullWidth value={formik.values.title} onChange={handleChange} error={formik.touched.title && Boolean(formik.errors.title)} helperText={formik.touched.title && formik.errors.title}/>
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}} sx={{ marginTop: '-8px' }}>
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DemoContainer components={['DatePicker']}>
        <DatePicker slotProps={{ textField: { fullWidth: true } }} label="Date of Filing" value={new Date(formik.values.dateOfFiling)} onChange={(date) => formik.setFieldValue('dateOfFiling', date)}/>
      </DemoContainer>
    </LocalizationProvider>
    {formik.touched.dateOfFiling && formik.errors.dateOfFiling && (
        <FormHelperText error>{formik.errors.dateOfFiling}</FormHelperText>
      )}
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <div><Tooltip slots={{ transition: Zoom }} title="Upload Acknowledgement Receipt/Granted Document" arrow placement="bottom"><Button size="large" fullWidth variant="outlined" color={fileUploadButtonColor?"primary":"error"} component="label">Upload File<input hidden type="file" accept=".pdf" onChange={handleFile}/></Button></Tooltip>
        {fileName && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{fileName}</Typography>}
        {!fileName && (<FormHelperText error>{formik.errors.file}</FormHelperText>)}</div>
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
      <Grid container>
      <Grid size={{xs:isUpdate?6:12,sm:isUpdate?6:12,md:isUpdate?6:12,lg:isUpdate?6:12}}><Button size="large" variant="outlined" fullWidth onClick={handleSubmitForm}>{isUpdate ? 'Update' : 'Submit'}</Button></Grid>
      <Grid size={{xs:isUpdate?6:0,sm:isUpdate?6:0,md:isUpdate?6:0,lg:isUpdate?6:0}}>{isUpdate && <Button size="large" variant="outlined" fullWidth onClick={clearForm}>Clear</Button>}</Grid>
      </Grid>
    </Grid>
  </Grid>
  </FormControl>
  </CardContainer><br/>
    {submissions.length>0 && <div><Typography variant="h5">Submission Details</Typography>
    <br/>
    <TableForPatent tileViewLimit={"1063px"} data={submissions} handleFormEdit={handleFormEdit} handleFinalSubmit={handleFinalSubmit}/></div>}
    <CompletionPopUp maxWidth={'sm'} open={completionPopUp}>
    <div><IconCircleCheck size={200} color='green'/></div>
  </CompletionPopUp>
  <ConfirmationDialog open={confirmationPopUp} title={'Confirm Final Save'} context={' Are you sure do you want to submit this Patent for Supervisor approval'} decide={decideFinalSave}/>
  </div>
)}
export default Patent;