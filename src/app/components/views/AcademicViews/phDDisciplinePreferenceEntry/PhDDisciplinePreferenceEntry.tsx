"use client"
import CardContainer from "../Templates/CardContainer";
import * as Yup from 'yup';
import Grid from '@mui/material/Grid';
import { useFormik } from 'formik';
import { useEffect, useState } from "react";
import { Button, FormControl, FormControlLabel, FormHelperText, InputLabel, MenuItem, Select, SelectChangeEvent, Stack, Switch, TextField, Tooltip, Typography, Zoom } from "@mui/material";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getDisciplines, getPreferenceEntries, getPreferenceLastDate, uploadPhDDisciplinePreferenceEntry, uploadPhDDisciplinePreferenceEntryForNoNationalTest } from "@/app/actions/academicActions/PhDDisciplinePreferenceEntry";
import { Discipline,EndDate,PhDDisciplinePreferenceEntryDetail } from "@/app/api/interfaces/academicaffair/phDDisciplinePreferenceEntry/interfaces";
import TableComponent from "../Templates/TableComponent";
import { Column } from "@/app/api/interfaces/academicaffair/interfaces";
import { IconCircleCheck, IconPencil } from "@tabler/icons-react";
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import Notes from "../Templates/Notes";
import CompletionPopUp from "../Templates/CompletionPopUp";
const PhDDisciplinePreferenceEntry = () => {
    const { data: session } = useSession();
    const [phDDisciplines,setPhDDisciplines]=useState<Discipline[]>([]);
    const [endDate,setEndDate]=useState<EndDate>({status:"",endDate:""});
    const [parsedEndDate,setParsedEndDate]=useState<Date | null>(null);
    const [todaysDate,setTodaysDate]=useState<Date | null>(null);
    const [fileName,setFileName]=useState<string>('');
    const [fileUploadButtonColor,setFileUploadButtonColor]=useState<boolean>(true);
    const [entries,setEntries]=useState<PhDDisciplinePreferenceEntryDetail[]>([]);
    const [loading,setLoading]=useState<boolean>(true);
    const [completion,setCompletion]=useState<boolean>(false);
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any,batchYear: number }[] };
    const getData=async()=>{
      if(!session?.user.token)
        {
          throw new Error("Token is undefined");
        }
      else{
        try{
          const response = await getDisciplines();
          const splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          setPhDDisciplines(parsedData);
        }
        catch(error){}
        finally{
          setLoading(false);
        }
      }
    }
    const getEntries=async()=>{
      const response = await getPreferenceEntries();
      const splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decryptedData);
      setEntries(parsedData);
    }
    const getLastDate=async()=>{
      const response = await getPreferenceLastDate();
      const splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decryptedData);
      setEndDate(parsedData[0]);
    }
    useEffect(()=>{
      if(session?.user.token){
        getData();
      }
    },[session]);
    useEffect(()=>{
      if(phDDisciplines.length>0){
        getEntries();
        getLastDate();
        }
    },[phDDisciplines]);
    useEffect(()=>{
      if(endDate.endDate){
        const targetDate = new Date(endDate.endDate);
        targetDate.setHours(23, 59, 59, 0);
        setParsedEndDate(targetDate);
        setTodaysDate(new Date());
      }
    },[endDate]);
    const PreferenceEntrySchema = Yup.object({
  phDDiscipline: Yup.string()
    .required('Ph.D Discipline is required'),
    
  contactNumber: Yup.string()
    .required('Contact Number is required')
    .matches(
      /^\+?[0-9]{7,15}$/, 
      'Contact Number must be a valid international number (7-15 digits)'
    )
    .test(
      'is-valid-number',
      'Contact Number must be valid',
      value => !value.includes('e') // Prevent scientific notation
    ),
    
  emailID: Yup.string()
    .email('Email ID must be a valid email address')
    .required('Email ID is required')
    .max(254, 'Email too long')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Invalid email format'
    ),
    
  passedNationalTest: Yup.boolean(),

  nationalLevelTest: Yup.string()
    .when('passedNationalTest', ([passedNationalTest]) =>
      passedNationalTest === true 
        ? Yup.string()
            .required('National Test is required')
            .max(50, 'Test name too long')
            .matches(/^[a-zA-Z0-9\s\-]+$/, 'Test name contains invalid characters')
        : Yup.string().notRequired()
    ),   
    
  otherTest: Yup.string()
    .when('nationalLevelTest', ([nationalLevelTest]) =>
      nationalLevelTest === "Other" 
        ? Yup.string()
            .required('Other National Test is required')
            .max(50, 'Test name too long')
            .matches(/^[a-zA-Z0-9\s\-]+$/, 'Test name contains invalid characters')
        : Yup.string().notRequired()
    ),
  file: Yup.mixed().when(['passedNationalTest'], ([passedNationalTest], schema) => {
    return passedNationalTest === true
      ? schema
          .required('Test File is required')
          .test('fileType', 'Only ZIP and RAR files are allowed', value => {
            if (!value) return false;
            const file = value as File;
            return file.type === 'application/zip' || 
                  file.type === 'application/x-rar-compressed' ||
                  file.type === 'application/pdf' ||
                  // Fallback for browsers that don't report MIME types correctly
                  file.name.toLowerCase().endsWith('.zip') ||
                  file.name.toLowerCase().endsWith('.rar') ||
                  file.name.toLowerCase().endsWith('.pdf');
          })
          .test('fileSize', 'File too large (max 4MB)', value => value && (value as File).size <= 4 * 1024 * 1024)
      : schema.notRequired();
  })
});
    const initialValues={phDDiscipline:"",contactNumber:"",emailID:"",passedNationalTest:false,nationalLevelTest:"",otherTest:"",file:null}
    const formik = useFormik({
        initialValues,
        validationSchema: PreferenceEntrySchema,
        onSubmit:()=>{},
        });
    const handleSubmitForm=async ()=>{
        const errors = await formik.validateForm();
        if(Object.values(errors).length>0){
          formik.handleSubmit();
          return ;
        }
        if(fileName===""){setFileUploadButtonColor(false);}
        var formfields;
        if(formik.values.passedNationalTest){
          if(formik.values.nationalLevelTest!=="Other"){
            formfields={
              Email:formik.values.emailID,
              Phone:formik.values.contactNumber,
              Discipline:formik.values.phDDiscipline,
              TestTaken:formik.values.nationalLevelTest,
              FileName:"PGDisciplineSelection" + "_" + profilee.profileData[0]?.registerationNumber,
              IsTest:true,
            }
          }
          else{
            formfields={
              Email:formik.values.emailID,
              Phone:formik.values.contactNumber,
              Discipline:formik.values.phDDiscipline,
              TestTaken:formik.values.otherTest,
              FileName:"PGDisciplineSelection" + "_" + profilee.profileData[0]?.registerationNumber,
              IsTest:true,
            }
          }
        }
        else{
            formfields={
              Email:formik.values.emailID,
              Phone:formik.values.contactNumber,
              Discipline:formik.values.phDDiscipline,
              IsTest:false,
            }
            if (!session || !session.user || !session.user.token) {
                throw new Error("Session or token is missing");
            }
            const totalNonFileData = {
            routeKey:"academic.SavePreferencesFileless",
            method:"Post",
            body:formfields,
            isFormData:false,
            isQueryString:false
        };
            let splitValue = session.user.token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(totalNonFileData);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await uploadPhDDisciplinePreferenceEntryForNoNationalTest(Data);
            let apiData = response.ApiData;
            const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
            handleCompletion();
            return ;
        }
        if (!session || !session.user || !session.user.token) {
            throw new Error("Session or token is missing");
        }
        const totalFileData = {
            routeKey:"academic.SavePreferences",
            method:"Post",
            body:formfields,
            isFormData:true,
            isQueryString:false
        };
        let splitValue = session.user.token.split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(totalFileData);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const formData=new FormData();
        formData.append("data",Data);
        if(formik.values.file!==null){
        formData.append("file",formik.values.file);}
        const response = await uploadPhDDisciplinePreferenceEntry(formData);
        let apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        handleCompletion();
        }
    const handleSelectChange = (event: SelectChangeEvent<string>) => {
    formik.setFieldValue(event.target.name, event.target.value);
    };
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        formik.setFieldValue(event.target.name, event.target.value);
      };
    const handleToggle = (event: React.ChangeEvent<HTMLInputElement>) => {
        if(formik.values.passedNationalTest===true){
          formik.setFieldValue('nationalLevelTest','');
          formik.setFieldValue('otherTest','');
        }
        formik.setFieldValue(event.target.name,!formik.values.passedNationalTest);
    }
    const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.currentTarget.files?.[0];
        if (file) {setFileUploadButtonColor(true);
          formik.setFieldValue('file', file);
          setFileName(file.name);
          const maxSize = 2 * 1024 * 1024;
          if(file.size > maxSize){
            
          }
        } else {setFileUploadButtonColor(false);
          formik.setFieldValue('file', null);
          setFileName('');
        }
      }
      const handleCompletion=()=>{
          setCompletion(true);
          getEntries();
          formik.resetForm();
          setFileName("");
          setTimeout(() => {
            setCompletion(false);
          }, 1500);
      }
  const columns:Column[]=[{name:"discipline"},{name:"phoneNo"},{name:"email"},{name:"isActive",contentType:"boolean"},{name:"testTaken"}]
  if(loading){
    return (
        <div></div>
    )
}
else{return(
<CardContainer>
  {phDDisciplines.length>0?<div>
    <CardContainer margin="-30px">
      <Notes icon={<IconPencil/>} list={[
        "There will be NO fee applicable for applying to the LPU NEST.",
        "The tentative date of LPU NEST for Ph.D. admission is 19th April 2024 to be conducted at LPU campus.",
        "Students qualifying LPU NEST will be eligible for a minimum 20% scholarship while a maximum of 50% scholarship on the basis of LPU NEST can also be availed.",
        "PhD at LPU entitles you rich facilitation in the form of travel grant, research contingency grants, research publication incentives, state-of-the art Central Instrumentation facility, International research programme and much more.",
        "For any further queries, please visit Center for Research Degree Programme in Block 38-202 or reach us through following RMS path: Centre for Research Degree Programmes >> Centre for Research Degree Programmes >> Any other Ph.D. queries"
        ]} listVariant="subtitle1" title="Important Notes"/>
    </CardContainer>
    <br/>
    {parsedEndDate && todaysDate && parsedEndDate>=todaysDate && entries.length===0 ? <CardContainer title={`Last Date to Submit Preference: ${endDate.endDate}`}>
    <FormControl fullWidth>
    <Grid container spacing={3}>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <FormControl fullWidth>
    <InputLabel id="discipline-selection" sx={{color: 'grey'}}>{!formik.values.phDDiscipline && "Select "}Ph.D Discipline</InputLabel>
    <Select size="medium" fullWidth name="phDDiscipline" labelId="discipline-selection" value={formik.values.phDDiscipline} label={!formik.values.phDDiscipline ? "Select Ph.D Discipline" : "Ph.D Discipline"} onChange={handleSelectChange} error={formik.touched.phDDiscipline && Boolean(formik.errors.phDDiscipline)}>
      {phDDisciplines.map((item,index)=>{
      return <MenuItem key={index} value={item.discipline}>{item.discipline}</MenuItem>})}
    </Select>
    </FormControl>
    {formik.touched.phDDiscipline && formik.errors.phDDiscipline && (
        <FormHelperText error>{formik.errors.phDDiscipline}</FormHelperText>
      )}
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Contact Number" name="contactNumber" fullWidth value={formik.values.contactNumber} onChange={handleChange} error={formik.touched.contactNumber && Boolean(formik.errors.contactNumber)} helperText={formik.touched.contactNumber && formik.errors.contactNumber}/>
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Email ID" name="emailID" fullWidth value={formik.values.emailID} onChange={handleChange} error={formik.touched.emailID && Boolean(formik.errors.emailID)} helperText={formik.touched.emailID && formik.errors.emailID}/>
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <Stack direction="row">
    <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">Have you qualified any national level test:</Typography>
    <FormControlLabel control={<Switch name="passedNationalTest" checked={formik.values.passedNationalTest} onChange={handleToggle} color="primary"/>} name="" label={formik.values.passedNationalTest ? 'Yes' : 'No'} labelPlacement="start"/>
    </Stack>
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <FormControl fullWidth>
    <InputLabel id="nationalLevelTest-selection" sx={{color: 'grey'}}>{!formik.values.nationalLevelTest && "Select "}National Level Test</InputLabel>
    <Select disabled={formik.values.passedNationalTest===false} size="medium" fullWidth name="nationalLevelTest" labelId="nationalLevelTest-selection" value={formik.values.nationalLevelTest} label={!formik.values.nationalLevelTest ? "Select National Level Test" : "National Level Test"} onChange={handleSelectChange} error={formik.touched.nationalLevelTest && Boolean(formik.errors.nationalLevelTest)}>
      {["UGC-NET","GATE","Other"].map((nationalTest,index)=>{
      return <MenuItem key={index} value={nationalTest}>{nationalTest}</MenuItem>})}
    </Select>
    </FormControl>
    {formik.touched.nationalLevelTest && formik.errors.nationalLevelTest && (<FormHelperText error>{formik.errors.nationalLevelTest}</FormHelperText>)}
    </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}}>
    <TextField disabled={formik.values.nationalLevelTest!== "Other" || formik.values.passedNationalTest=== false} slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Other Test" name="otherTest" fullWidth value={formik.values.otherTest} onChange={handleChange} error={formik.touched.otherTest && Boolean(formik.errors.otherTest)} helperText={formik.touched.otherTest && formik.errors.otherTest}/>
    </Grid>
    {formik.values.passedNationalTest && <Grid size={{lg:6,sm:6,xs:12,md:6}}>
    <div><Tooltip slots={{ transition: Zoom }} title="Select Test File" arrow placement="bottom"><Button size="large" fullWidth variant="outlined" color={fileUploadButtonColor?"primary":"error"} component="label">Upload File<input hidden type="file" accept=".pdf,.zip,.rar,application/zip,application/x-rar-compressed" onChange={handleFile}/></Button></Tooltip>
        {fileName && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{fileName}</Typography>}
        {formik.touched.file && formik.errors.file && <FormHelperText error>{formik.errors.file}</FormHelperText>}</div>
    </Grid>}
    <Grid size={{lg:6,sm:6,xs:12,md:6}}>
    <Button variant="outlined" size="large" fullWidth onClick={handleSubmitForm}>Submit</Button>
    </Grid>
    </Grid>
    </FormControl>
    </CardContainer>:<h3>Interface is Closed</h3>}
    <br/></div>:<h3>You are not eligible Candidate. Hence, access to the interface is not available for you.</h3>}
    <div>
    {entries.length>0 && <TableComponent columns={columns} data={entries} />}
    </div>
    <CompletionPopUp maxWidth={"sm"} open={completion} >
      <div><IconCircleCheck size={200} color='green'/></div>
    </CompletionPopUp>
</CardContainer>
)
}}
export default PhDDisciplinePreferenceEntry;