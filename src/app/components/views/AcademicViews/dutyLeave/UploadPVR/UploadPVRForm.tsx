"use client"
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { Button, FormControl, FormHelperText, TextField, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import { useState } from 'react';
import ConfirmationDialog from '../../Templates/ConfirmationDialog';
import { useSession } from "next-auth/react";
import { decryptDataforResponse,encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { submitPVR } from '@/app/actions/academicActions/DutyLeave';
import CompletionPopUp from '../../Templates/CompletionPopUp';
import { IconCircleCheck } from '@tabler/icons-react';
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import { SanctionedDutyLeavesPVR } from '@/app/api/interfaces/academicaffair/dutyLeave/interfaces';
interface Props{
  leave:SanctionedDutyLeavesPVR;
  parentDialog:(decision: boolean) => void;
}
const UploadPVRForm:React.FC<Props> = ({leave,parentDialog}) => {
  const [description,setDescription]=useState<string>("");
  const [fileUploadButtonColor,setFileUploadButtonColor]=useState<boolean>(true);
  const [confirmation,setConfirmation]=useState<boolean>(false);
  const [completion,setCompletion]=useState<boolean>(false);
  const { data: session } = useSession();
  const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any,batchYear: number }[] };
  const UploadPVRSchema = Yup.object({
    file: Yup.mixed()
      .required('Test File is required')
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
      .required('Confirmation is required')});
  const initialValues = {file: null};
  const formik = useFormik({
  initialValues,
  validationSchema: UploadPVRSchema,
  onSubmit:()=>{},
  });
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
  const handleSubmitForm=async()=>{
    formik.handleSubmit();
    const errors = await formik.validateForm();
    if(errors.file){
      setFileUploadButtonColor(false);
    }
    else{
      setConfirmation(true);
    }
}
const decide=async(decision:boolean)=>{
  if(decision){
    if(formik.values.file){
    const formfields={
      PVRDescription: description,
      PVRAttachment: profilee.profileData[0]?.registerationNumber+"_DLPVR",
      Status:"1",
      Id:leave.id
    }
    const totalFileData = {
        routeKey:"academic.InsertPVRData",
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
    const response = await submitPVR(formData);
    let apiData = response.ApiData;
    const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
    setCompletion(true);
    setTimeout(() => {
      setCompletion(false);
      setConfirmation(false);
      parentDialog(false);
    }, 1500);
  }
  }
  else{setConfirmation(false);}
}
return(
<div>
<br/>
<FormControl fullWidth>
<Grid container spacing={3}>  
<Grid size={{lg:12,sm:12,xs:12,md:12}}>
  <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Description of Research work during the duty leave duration" fullWidth value={description} onChange={(e)=>{setDescription(e.target.value)}}/>
</Grid>
<Grid size={{lg:12,sm:12,xs:12,md:12}}>
<div><Button disabled={description?false:true} fullWidth variant="outlined" color={fileUploadButtonColor?"primary":"error"} component="label">Upload File<input hidden type="file" accept=".pdf,.zip,.rar,application/zip,application/x-rar-compressed" onChange={handleFile}/></Button>
{formik.values.file && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{formik.values.file["name"]}</Typography>}
<FormHelperText error>{formik.errors.file}</FormHelperText></div>
</Grid>
<Grid size={{lg:12,sm:12,xs:12,md:12}} sx={{ paddingTop: '4px' }}>
<Button disabled={formik.values.file?false:true} size="large" fullWidth onClick={handleSubmitForm}>Submit</Button>
</Grid>
</Grid>
</FormControl>
<ConfirmationDialog open={confirmation} title="Confirmation" context="Do Your want to Submit your PVR" decide={decide}/>
  <CompletionPopUp maxWidth={"sm"} open={completion} >
    <div><IconCircleCheck size={200} color='green'/></div>
  </CompletionPopUp>
</div>
)
}
export default UploadPVRForm;