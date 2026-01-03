"use client"
import * as Yup from 'yup';
import { useFormik } from 'formik';
import Grid from '@mui/material/Grid';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Button,FormControl,FormControlLabel,FormHelperText,InputLabel,MenuItem,Select,SelectChangeEvent,Typography } from "@mui/material";
import { useEffect, useState } from 'react';
import CustomWidthDialog from '../../Templates/CustomWidthDialog';
import { IconCircleCheck, IconListCheck } from '@tabler/icons-react';
import { ObjectivesForDutyLeave } from '@/app/api/interfaces/academicaffair/dutyLeave/interfaces';
import CustomCheckbox from '@/app/components/forms/theme-elements/CustomCheckbox';
import { useSession } from "next-auth/react";
import { decryptDataforResponse,encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { applyDutyLeave, getObjectivesToApplyForDutyLeave } from '@/app/actions/academicActions/DutyLeave';
import TableForObjectivesForDutyLeave from './TableForObjectivesForDutyLeave';
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import CompletionPopUp from '../../Templates/CompletionPopUp';
import ConfirmationDialog from '../../Templates/ConfirmationDialog';
interface Props{
  closeApplyForm:(close: boolean) => void;
}
const ApplyForm:React.FC<Props>=({closeApplyForm})=>{
  const [openDialogForObjectives,setOpenDialogForObjectives]=useState<boolean>(false);
  const [objectives,setObjectives]=useState<ObjectivesForDutyLeave[]>([]);
  const [fileUploadButtonColor,setFileUploadButtonColor]=useState<boolean>(true);
  const [completion,setCompletion]=useState<boolean>(false);
  const [confirmation,setConfirmation]=useState<boolean>(false);
  const { data: session } = useSession();
  const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any,batchYear: number }[] };
  const getObjectives=async()=>{
    const response = await getObjectivesToApplyForDutyLeave();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    setObjectives(parsedData.map((objective:ObjectivesForDutyLeave)=>{
      return {
        id:objective.id,
        selected:false,
        objectives:objective.objectives
      }
    }));
  }
  useEffect(()=>{
    getObjectives();
  },[]);
  const DutyLeaveApplicationSchema = Yup.object({
    dateFrom: Yup.date().required('Date of filing is required').min(new Date(new Date().setDate(new Date().getDate() + 5)), 'Date of filing cannot be in the past'),
    dateTo: Yup.date()
    .required('Date of filing is required')
    .min(Yup.ref('dateFrom'), 'Date to cannot be before Date from')
    .test('date-to-after-from', 'Date To should be after Date From', function(value) {
      const { dateFrom } = this.parent;
      if (!value) { return false; }
      return new Date(value) >= new Date(dateFrom);
    })
    .test('date-to-max-90-days', 'Date To cannot be more than 90 days after Date From', function(value) {
      const { dateFrom } = this.parent;
      if (!dateFrom || !value) { return false; }
      
      const fromDate = new Date(dateFrom);
      const toDate = new Date(value);
      const maxDate = new Date(fromDate);
      maxDate.setDate(fromDate.getDate() + 90);
      
      return toDate <= maxDate;
    }),
    reason: Yup.string().required('Reason is required'),
    objectives: Yup.string()
      .when('reason', {
        is: (reason: string) => ['State/National level Exams'].includes(reason),
        then: (schema) => schema.notRequired(),
        otherwise: (schema) => schema.required('Objectives are required for this reason')
      }),
    file: Yup.mixed()
    .required('File is required')
    .test('fileType', 'Only ZIP,RAR and PDF files are allowed', value => {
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
    .test('fileSize', 'File too large (max 2MB)', value => value && (value as File).size <= 2 * 1024 * 1024),
    confirmation: Yup.boolean()
    .oneOf([true], 'Confirmation is required')
    .required('Confirmation is required')
  }); 
  const initialValues = {dateFrom:new Date(new Date().setDate(new Date().getDate() + 6)),dateTo:new Date(new Date().setDate(new Date().getDate() + 6)),reason:"",objectives:"",file: null,confirmation:false};
  const checkValidation=async()=>{
  formik.handleSubmit();
  const errors = await formik.validateForm();
  if(Object.keys(errors).length>0){ 
    if(!formik.values.file){setFileUploadButtonColor(false);}
  }else{
    setConfirmation(true);
  }
  }
  const hanbleSubmitDutyLeave=async()=>{
    let formfields;
    if(formik.values.file){
    formfields={
      reason: formik.values.reason,
      startDate: formik.values.dateFrom.toISOString().split('T')[0],
      toDate: formik.values.dateTo.toISOString().split('T')[0],
      attachment: profilee.profileData[0]?.registerationNumber+"_DL",
      xmlObjective: formik.values.objectives
    }}
    const totalFileData = {
        routeKey:"academic.InsertDutyLeave",
        method:"Post",
        body:formfields,
        isFormData:true,
        isQueryString:false
    };
    if (!session || !session.user || !session.user.token) {
            throw new Error("Session or token is missing");
        }
    let splitValue = session.user.token.split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(totalFileData);
    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const formData=new FormData();
    formData.append("data",Data);
    if(formik.values.file!==null){
    formData.append("file",formik.values.file);}
    const response = await applyDutyLeave(formData);
    let apiData = response.ApiData;
    const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
    setCompletion(true);
    setTimeout(() => {
      closeApplyForm(false);
      setCompletion(false);
    }, 1500);
  }
  const formik = useFormik({
  initialValues,
  validationSchema: DutyLeaveApplicationSchema,
  onSubmit:()=>{},
  });
  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    formik.setFieldValue(event.target.name, event.target.value);
  };
  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (file) {setFileUploadButtonColor(true);
      formik.setFieldValue('file', file);
      const maxSize = 2 * 1024 * 1024;
      if(file.size > maxSize){
        
      }
    } else {setFileUploadButtonColor(false);
      formik.setFieldValue('file', null);
    }
}
  const handleSelectedObjectives=(data:ObjectivesForDutyLeave[])=>{
    setObjectives(data);
    let xmlString:string="<NewDataSet>";
    for (let i = 0; i < data.length; i++) {
      if(data[i].selected){
      xmlString+="<Table1><Id>"+data[i].id+"</Id></Table1>";}
    }
    if(xmlString.length===12){
      formik.setFieldValue('objectives',"");
    }else{
    xmlString+="</NewDataSet>";
    formik.setFieldValue('objectives',xmlString);}
    setOpenDialogForObjectives(false);
  }
  const decide=(decision:boolean)=>{
    if(decision){
      hanbleSubmitDutyLeave();
    }
    setConfirmation(false);
  }
  return(<div>
  <FormControl fullWidth>
  <Grid container spacing={3}>  
  <Grid size={{lg:4,sm:6,xs:12,md:4}}>
  <LocalizationProvider dateAdapter={AdapterDateFns}>
    <DemoContainer components={['DatePicker']}>
      <DatePicker slotProps={{ textField: { fullWidth: true } }} label="From Date" value={new Date(formik.values.dateFrom)} onChange={(date) => {formik.setFieldValue('dateFrom', date);formik.setFieldValue('dateTo',date)}} minDate={new Date(new Date().setDate(new Date().getDate() + 6))}/>
    </DemoContainer>
  </LocalizationProvider>
  {formik.touched.dateFrom && formik.errors.dateFrom && (
      <FormHelperText error>{typeof formik.errors.dateFrom === 'string' ? formik.errors.dateFrom : ''}</FormHelperText>
    )}
  </Grid>
  <Grid size={{lg:4,sm:6,xs:12,md:4}}>
  <LocalizationProvider dateAdapter={AdapterDateFns}>
    <DemoContainer components={['DatePicker']}>
      <DatePicker slotProps={{ textField: { fullWidth: true } }} label="To Date" value={new Date(formik.values.dateTo)} onChange={(date) => formik.setFieldValue('dateTo', date)} minDate={formik.values.dateFrom} maxDate={new Date(new Date(formik.values.dateFrom).setDate(formik.values.dateFrom.getDate() + 90))}/>
    </DemoContainer>
  </LocalizationProvider>
  {formik.touched.dateTo && formik.errors.dateTo && (
      <FormHelperText error>{typeof formik.errors.dateTo === 'string' ? formik.errors.dateTo : ''}</FormHelperText>
    )}
  </Grid>
  <Grid size={{lg:4,sm:6,xs:12,md:4}} sx={{ marginTop: '8px' }}>
  <FormControl fullWidth>
  <InputLabel id="reason-selection" sx={{color: 'grey'}}>Reason</InputLabel>
  <Select size="medium" fullWidth name="reason" labelId="reason-selection" value={formik.values.reason} label="Reason" onChange={handleSelectChange} error={formik.touched.reason && Boolean(formik.errors.reason)}>
    {["WorkShop","Conference","Seminars","Data Collection/Field Work/Experiment","State/National level Exams","InternShip/Professional Development"].map((reason,index)=>{
    return <MenuItem key={index} value={reason}>{reason}</MenuItem>})}
  </Select>
  </FormControl>
  {formik.touched.reason && formik.errors.reason && (
      <FormHelperText error>{formik.errors.reason}</FormHelperText>
    )}
  </Grid>
  <Grid size={{lg:4,sm:6,xs:12,md:4}} sx={{ paddingTop: '4px' }}>
    <Button size="large" fullWidth onClick={()=>{setOpenDialogForObjectives(true)}}>{objectives.filter((obejctive)=>{return obejctive.selected}).length>0?"Edit Objectives":"Select Objectives"}</Button>
    {formik.touched.objectives && formik.errors.objectives && (
      <FormHelperText error>{formik.errors.objectives}</FormHelperText>
    )}
    </Grid>
  <Grid size={{lg:4,sm:6,xs:12,md:4}}>
  <div><Button fullWidth variant="outlined" color={fileUploadButtonColor?"primary":"error"} component="label">Upload File<input hidden type="file" accept=".pdf,.zip,.rar,application/zip,application/x-rar-compressed" onChange={handleFile}/></Button>
        {formik.values.file && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{formik.values.file["name"]}</Typography>}
        <FormHelperText error>{formik.errors.file}</FormHelperText></div>
      </Grid>
      <Grid size={{lg:12,sm:12,xs:12,md:12}}>
<FormControlLabel control={<CustomCheckbox checked={formik.values.confirmation} onChange={(e)=>{formik.setFieldValue('confirmation',e.target.checked)}} name="confirmation" color="primary"/>} label="I assure that i have gone through rules and regulations before applying Duty Leave"/>
{formik.touched.confirmation && formik.errors.confirmation && (
      <FormHelperText error>{formik.errors.confirmation}</FormHelperText>
    )}
  </Grid>
    <Grid size={{lg:4,sm:6,xs:12,md:4}} sx={{ paddingTop: '4px' }}>
    <Button size="large" fullWidth onClick={checkValidation}>Submit</Button>
    </Grid>
      </Grid>
  </FormControl>
  <CustomWidthDialog icon={<IconListCheck width={25} height={25}/>} title="Objectives" open={openDialogForObjectives} maxWidth="lg" closeDialog={setOpenDialogForObjectives}>
    <TableForObjectivesForDutyLeave tileViewLimit={"500px"} handleSave={handleSelectedObjectives} data={objectives}/>
  </CustomWidthDialog>
    <CompletionPopUp maxWidth={"sm"} open={completion} >
    <div><IconCircleCheck size={200} color='green'/></div>
  </CompletionPopUp>
  <ConfirmationDialog open={confirmation} title="Confirmation" context={'Are you sure to submit Duty Leave From Date:'+formik.values.dateFrom.toDateString()+" To: "+formik.values.dateTo.toDateString()} decide={decide}/>
  </div>
  )
}
export default ApplyForm;