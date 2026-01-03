"use client"
import * as Yup from 'yup';
import { useFormik } from 'formik';
import Grid from '@mui/material/Grid';
import { Button, FormControl, FormHelperText, InputLabel, MenuItem, Select, SelectChangeEvent, TextField, Tooltip, Typography, Zoom} from '@mui/material';
import CardContainer from '../../Templates/CardContainer';
import { BookChapterInterface, CourseForBookChapter } from '@/app/api/interfaces/academicaffair/capstone/interfaces';
import { useEffect, useState } from 'react';
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getBookChapterCourses, getSavedSubmissionsForBookChapter, saveSubmissionForBookChapter } from '@/app/actions/academicActions/Capstone';
import TableForBookChapter from './TableForBookChapter';
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import CompletionPopUp from '../../Templates/CompletionPopUp';
import { IconCircleCheck } from '@tabler/icons-react';
interface Props{}
const BookChapter:React.FC<Props>=({})=>{
  const [fileUploadButtonColor,setFileUploadButtonColor]=useState<boolean>(true);
  const [courses,setCourses]=useState<CourseForBookChapter[]>([]);
  const [submissions,setSubmissions]=useState<BookChapterInterface[]>([]);
  const [completionPopUp,setCompletionPopUp]=useState<boolean>(false);
  const { data: session } = useSession();
const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any,batchYear: number }[] };
  const fetchPrerequisiteData=()=>{
        const getCourses=async()=>{
        const response = await getBookChapterCourses();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setCourses(parsedData);
      }
      getCourses();
    const getSubmissions=async()=>{
        const response = await getSavedSubmissionsForBookChapter();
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
  const BookChapterSchema = Yup.object({
    course: Yup.string().required('Course is required'),
    title: Yup.string().required('Title is required'),
    file: Yup.mixed().required('Acknowledgement Receipt/Granted Document is required')});

    const initialValues = {course: '',title: '',file: null};

    const handleSubmitForm=()=>{
      formik.handleSubmit();
      if(formik.values.file===null){
        setFileUploadButtonColor(false);
      }
    }
    const submitForm=async ()=>{
      const timestamp = Date.now().toString();
        const last4Digits = timestamp.slice(-4);
        const courseValues=formik.values.course.split("-");
        const formfields={
          CMAGroupID: courseValues[0],
          TitleOfBookChapter: formik.values.title,
          BookChapterFileName: courseValues[0]+"_"+profilee.profileData[0]?.registerationNumber+"_"+last4Digits+"_"+"Patent"
        }
        const totalNonFileData = {
            routeKey:"academic.SaveBookChapter",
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
          const response = await saveSubmissionForBookChapter(formData);
          let apiData = response.ApiData;
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          afterActivity();
          return ;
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
      validationSchema: BookChapterSchema,
      onSubmit:submitForm,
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
        } else {setFileUploadButtonColor(false);
          formik.setFieldValue('file', null);
        }
      }
const clearForm=()=>{
  formik.setFieldValue('course',"");
  formik.setFieldValue('title',"");
  setFileUploadButtonColor(true);
  formik.setFieldValue('file',null);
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
        <FormHelperText error>{formik.errors.course}</FormHelperText>
      )}
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Title of Book Chapter" name="title" fullWidth value={formik.values.title} onChange={handleChange} error={formik.touched.title && Boolean(formik.errors.title)} helperText={formik.touched.title && formik.errors.title}/>
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <div><Tooltip slots={{ transition: Zoom }} title="Upload Acknowledgement Receipt/Granted Document" arrow placement="bottom"><Button fullWidth size="large" variant="outlined" color={fileUploadButtonColor?"primary":"error"} component="label">Upload File<input hidden type="file" accept=".pdf" onChange={handleFile}/></Button></Tooltip>
      <FormHelperText error>{formik.errors.file}</FormHelperText></div>
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
      <Button size="large" variant="outlined" fullWidth onClick={handleSubmitForm}>Submit</Button>
    </Grid>
  </Grid>
  </FormControl>
  </CardContainer><br/>
  {submissions.length>0 && <div><Typography variant="h5">Submission Details</Typography>
  <br/>
  <TableForBookChapter data={submissions}/></div>}
    <CompletionPopUp maxWidth={'sm'} open={completionPopUp}>
    <div><IconCircleCheck size={200} color='green'/></div>
  </CompletionPopUp>
  </div>
)    
}
export default BookChapter;