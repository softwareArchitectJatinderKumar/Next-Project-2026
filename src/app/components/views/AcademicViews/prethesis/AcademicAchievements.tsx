"use client"
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import { useSession } from "next-auth/react";
import { Box, Button, FormControlLabel, FormHelperText, Grid, Radio, RadioGroup, Stack, TextField, Tooltip, Typography, Zoom } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import CompletionPopUp from '../Templates/CompletionPopUp';
import { IconCircleCheck } from '@tabler/icons-react';
import { getAcademicAchievmentsSubmissionsForPrethesis, saveSubmissionForAcademicAchievementOfPrethesis } from '@/app/actions/academicActions/Prethesis';
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { AcademicAchievementForPrethesis } from '@/app/api/interfaces/academicaffair/prethesis/interfaces';
import TableForAcademicAchievementsPrethesis from './TableForAcademicAchievements';
import ConfirmationDialog from '../Templates/ConfirmationDialog';
import CardContainer from '../Templates/CardContainer';
interface Props{
    getActivities:() => void;
    finalSubmit:boolean;
}
const AcademicAchievements:React.FC<Props>=({finalSubmit,getActivities})=>{
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [fileUploadButtonColor,setFileUploadButtonColor]=useState<boolean>(true);
    const [existingFileNameForUpdate,setExistingFileNameForUpdate]=useState<string>("");
    const [update,setUpdate]=useState<boolean>(false);
    const [completion,setCompletion]=useState<boolean>(false);
    const [confirmation,setConfirmation]=useState<boolean>(false);
    const [submissions,setSubmissions]=useState<AcademicAchievementForPrethesis[]>([]);
    const [deleteRow,setDeleteRow]=useState<AcademicAchievementForPrethesis>({} as AcademicAchievementForPrethesis);
    const [updateId,setUpdateId]=useState<number>(-1);
    const [confirmationForDelete,setConfirmationForDelete]=useState<boolean>(false);
    const { data: session } = useSession();
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any,batchYear: number }[] };
    const getSubmissions=async()=>{
        const response = await getAcademicAchievmentsSubmissionsForPrethesis();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setSubmissions(parsedData);
    }
    useEffect(()=>{
        getSubmissions();
        },[]);
    const AcademicAchievementsSchema = Yup.object({
        isTravelGrant: Yup
            .string()
            .oneOf(['Yes', 'No'], 'Please select if Travel Grant Received type')
            .required('Travel Grant is required'),

        travelType: Yup
            .string()
            .oneOf(['National', 'International'], 'Please select Travel Type')
            .when('isTravelGrant', {
                is: 'Yes',
                then: (schema) => schema.required('Please specify Travel type'),
                otherwise: (schema) => schema.nullable()
            }),
            
        otherAward: Yup
            .string()
            .required('Award is required'),
            
        proof: Yup.mixed()
                .nullable()
                .test("fileType", "Only PDF files are allowed", (value) => {
                    if (!value) return true; // optional field → allow empty
                    if (!(value instanceof File)) return false;

                    const isPdfByExtension = value.name.toLowerCase().endsWith(".pdf");
                    const isPdfByMime = value.type === "application/pdf";

                    return isPdfByExtension || isPdfByMime;
                })
                .test("fileSize", "File size must not exceed 2 MB", (value) => {
                    if (!value) return true; // optional → allow empty
                    if (!(value instanceof File)) return false;

                    return value.size <= 2 * 1024 * 1024; // 2MB
                })
    });
    const initialValues={isTravelGrant:"",travelType:"",otherAward:"",proof:null}
    const formik = useFormik({
        initialValues,
        validationSchema: AcademicAchievementsSchema,
        onSubmit:()=>{}
    })
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        formik.setFieldValue(event.target.name,event.target.value);
        if(event.target.name==="isTravelGrant" && event.target.value==="No"){
            formik.setFieldValue("travelType","");
        }
    }
    const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.currentTarget.files?.[0];
        if (file) {
            const maxSize = 2 * 1024 * 1024;
            if (file.size > maxSize) {
            setFileUploadButtonColor(false);
            formik.setFieldValue('proof', file);
            }
            else {
                setFileUploadButtonColor(true);
                formik.setFieldValue('proof', file);
            }
        } else {
            setFileUploadButtonColor(false);
            formik.setFieldValue('proof', null);
        }
    }
    const handleSubmitForm = async () => {
        formik.handleSubmit();
        const errors = await formik.validateForm();
        const errorKeys = Object.keys(errors);
        if (errorKeys.length > 0) {
            return ;
        }
        else{
            setConfirmation(true); 
        }
    }
    const afterSubmission=()=>{
        setCompletion(true);
        setTimeout(()=>{
            setCompletion(false);
        },1500);
        handleClear();
        getSubmissions();
    }
    const handleClear=()=>{
        setUpdate(false);
        formik.resetForm();
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        setFileUploadButtonColor(true);
        setExistingFileNameForUpdate("");
    }
    const handleEdit=(data:AcademicAchievementForPrethesis)=>{
        setUpdate(true);
        setUpdateId(data.id);
        setExistingFileNameForUpdate(data.supportingDocument);
        formik.setFieldValue("isTravelGrant",data.isTravelGrantRecieved);
        formik.setFieldValue("travelType",data.travelGrantType);
        formik.setFieldValue("otherAward",data.otherRewards);
        formik.setFieldValue("proof",null);
    }
    const SubmitAfterValidation=async()=>{
        if(!update){
            const formfields={
                IsUploaded:formik.values.proof?true:false,
                IsTravelGrantRecieved:formik.values.isTravelGrant==="Yes"?true:false,
                TravelGrantType:formik.values.isTravelGrant==="Yes"?formik.values.travelType:null,
                OtherRewards:formik.values.otherAward,
                IsActive:true,
                SupportingDocument: formik.values.proof?profilee.profileData[0]?.registerationNumber+"_Prethesis_AA":"",
            }
            const totalNonFileData = {
                routeKey:"academic.SaveAcademicAchievement",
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
                if(formik.values.proof!==null){
                formData.append("file",formik.values.proof);}
                else{
                    const dummyContent = "This is a dummy PDF file for testing purposes.";
                    const blob = new Blob([dummyContent], { type: 'application/pdf' });
                    const dummyFile = new File([blob], 'dummy_file.pdf', { 
                        type: 'application/pdf',
                        lastModified: new Date().getTime()
                    });
                    formData.append("file",dummyFile);
                }
                const response = await saveSubmissionForAcademicAchievementOfPrethesis(formData);
                afterSubmission();
                getActivities();
                return ;
            }
            else{
            const formfields={
                IsUploaded:formik.values.proof?true:false,
                Id:updateId,
                IsTravelGrantRecieved:formik.values.isTravelGrant==="Yes"?true:false,
                TravelGrantType:formik.values.isTravelGrant==="Yes"?formik.values.travelType:null,
                OtherRewards:formik.values.otherAward,
                SupportingDocument: formik.values.proof?profilee.profileData[0]?.registerationNumber+"_Prethesis_AA":existingFileNameForUpdate,
                IsActive:true,
            }
            const totalNonFileData = {
                routeKey:"academic.SaveAcademicAchievement",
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
                if(formik.values.proof!==null){
                formData.append("file",formik.values.proof);}
                else{
                    const dummyContent = "This is a dummy PDF file for testing purposes.";
                    const blob = new Blob([dummyContent], { type: 'application/pdf' });
                    const dummyFile = new File([blob], 'dummy_file.pdf', { 
                        type: 'application/pdf',
                        lastModified: new Date().getTime()
                    });
                    formData.append("file",dummyFile);
                }
                const response = await saveSubmissionForAcademicAchievementOfPrethesis(formData);
                afterSubmission();
                return ;
            }
        }
    const decide=(decision:boolean)=>{
        if(decision){
            SubmitAfterValidation();
        }
        setConfirmation(false);
    }
    const handleDelete=(data:AcademicAchievementForPrethesis)=>{
        setDeleteRow(data);
        setConfirmationForDelete(true);
    }
    const handleDeleteConfirmation=async(decision:boolean)=>{
        if(decision){
            const formfields={
                id:deleteRow.id,
                IsUploaded:false,
                IsTravelGrantRecieved:deleteRow.isTravelGrantRecieved==="Yes"?true:false,
                TravelGrantType:deleteRow.isTravelGrantRecieved==="Yes"?deleteRow.travelGrantType:"",
                OtherRewards:deleteRow.otherRewards,
                IsActive:true,
                SupportingDocument: deleteRow.supportingDocument,
                Mode:"Delete"
            }
            const totalNonFileData = {
                routeKey:"academic.SaveAcademicAchievement",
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
                const dummyContent = "This is a dummy PDF file for testing purposes.";
                const blob = new Blob([dummyContent], { type: 'application/pdf' });
                const dummyFile = new File([blob], 'dummy_file.pdf', { 
                    type: 'application/pdf',
                    lastModified: new Date().getTime()
                });
                formData.append("file",dummyFile);
                const response = await saveSubmissionForAcademicAchievementOfPrethesis(formData);
                afterSubmission();
        }
        setConfirmationForDelete(false);
        setDeleteRow({} as AcademicAchievementForPrethesis);
    }
return (
    finalSubmit?
    <CardContainer title='Academic Achievements'>
        {submissions.length>0 && <div><br/><h2>Previous Submissions</h2><TableForAcademicAchievementsPrethesis data={submissions} handleFormEdit={handleEdit} handleDelete={handleDelete} finalSubmit={finalSubmit}/></div>}
    </CardContainer>
    :<CardContainer title='Academic Achievements'>
    <CardContainer>
        <Grid container spacing={3}>
            <Grid size={{xs:12,sm:12,md:6,lg:4}}>
                <Typography variant="h6" fontWeight="bold" component="span">Have you received Travel Grant? </Typography>&nbsp;
                <RadioGroup name="isTravelGrant" row value={formik.values.isTravelGrant} onChange={handleChange}>
                <FormControlLabel value="Yes" control={<Radio />} label="Yes"/>
                <FormControlLabel value="No" control={<Radio />} label="No"/>
                </RadioGroup>
                {formik.touched.isTravelGrant && formik.errors.isTravelGrant && (
                <FormHelperText error>{formik.errors.isTravelGrant}</FormHelperText>
                )}
            </Grid>
            {formik.values.isTravelGrant==="Yes" && <Grid size={{xs:12,sm:12,md:6,lg:4}}>
                <Typography variant="h6" fontWeight="bold" component="span">Travel Type: </Typography>&nbsp;
                <RadioGroup name="travelType" row value={formik.values.travelType} onChange={handleChange}>
                <FormControlLabel value="National" control={<Radio />} label="National"/>
                <FormControlLabel value="International" control={<Radio />} label="International"/>
                </RadioGroup>
                {formik.touched.travelType && formik.errors.travelType && (
                <FormHelperText error>{formik.errors.travelType}</FormHelperText>
                )}
            </Grid>}
            <Grid size={{xs:12,sm:12,md:6,lg:4}}>
                <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Any Other award received based on their work" fullWidth name="otherAward" error={formik.touched.otherAward && Boolean(formik.errors.otherAward)} value={formik.values.otherAward} onChange={handleChange}/>
                {formik.touched.otherAward && Boolean(formik.errors.otherAward) && <FormHelperText error>{formik.errors.otherAward}</FormHelperText>}
            </Grid>
            <Grid size={{xs:12,sm:12,md:6,lg:4}}>
                <div><Tooltip slots={{ transition: Zoom }} title="Proof" arrow placement="bottom">
                <Button size="small" fullWidth variant="outlined" color={fileUploadButtonColor?"primary":"error"} component="label">Upload Relevant Document (if any)<input ref={fileInputRef} hidden type="file" accept=".pdf" onChange={handleFile}/><Box height={35}></Box></Button>
                </Tooltip>
                {formik.values.proof && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{formik.values.proof['name']}</Typography>}
                {formik.touched.otherAward && Boolean(formik.errors.otherAward) && <FormHelperText error>{formik.errors.proof}</FormHelperText>}
                {existingFileNameForUpdate && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{existingFileNameForUpdate}</Typography>}</div>
            </Grid>
            <Grid size={{xs:12,sm:12,md:12,lg:12}}></Grid>
            <Grid size={{xs:0,sm:0,md:0,lg:4}}></Grid>
            <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            {update?
                <Stack direction="row">
                <Button size="large" variant="outlined" fullWidth onClick={handleSubmitForm}>Update</Button>
                <Button size="large" variant="outlined" fullWidth onClick={handleClear}>Clear</Button>
                </Stack>:
                <Button size="large" variant="outlined" fullWidth onClick={handleSubmitForm}>Submit</Button>}
            </Grid>
        </Grid>
    </CardContainer>
    <ConfirmationDialog open={confirmation} title="Confirmation" context="Do you want to Submit the form" decide={decide}/>
    <ConfirmationDialog open={confirmationForDelete} title="Confirmation" context="Do you want to Delete the Record" decide={handleDeleteConfirmation}/>
    <CompletionPopUp maxWidth={'sm'} open={completion}>
        <div><IconCircleCheck size={200} color='green'/></div>
    </CompletionPopUp>
    {submissions.length>0 && <div><br/><h3>Previous Submissions</h3><TableForAcademicAchievementsPrethesis data={submissions} handleFormEdit={handleEdit} handleDelete={handleDelete} finalSubmit={finalSubmit}/></div>}
    </CardContainer>
)
}
export default AcademicAchievements;