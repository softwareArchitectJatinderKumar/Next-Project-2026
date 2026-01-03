"use client"
import { Box, Button, Divider, FormControl, FormControlLabel, Grid, InputLabel, MenuItem, Radio, RadioGroup, Select, SelectChangeEvent, Stack, TextField, Tooltip, Typography, Zoom } from "@mui/material";
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { useEffect, useRef, useState } from "react";
import PopOver from "../Templates/PopOver";
import { IconCircleCheck, IconPencilX } from "@tabler/icons-react";
import CompletionPopUp from "../Templates/CompletionPopUp";
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getConferenceSubmissionsForPrethesis, saveSubmissionForConferenceOfPrethesis } from "@/app/actions/academicActions/Prethesis";
import { ConferenceForPrethesis } from "@/app/api/interfaces/academicaffair/prethesis/interfaces";
import TableForConferencePrethesis from "./TableForConferencePrethesis";
import ConfirmationDialog from "../Templates/ConfirmationDialog";
interface Props{
    getActivities:() => void;
    finalSubmit:boolean;
}
interface MyFormValues {
    conferenceName: string;
    conferenceType: string;
    indexing: string;
    presentationType: string;
    otherPresentationType: string;
    paperTitle: string;
    dateOfConference: Date;
    placeOfConference: string;
    listOfAuthors: string;
    isWorkOutcomeOfThesis: boolean;
    isLPUAffiliationMentioned: boolean;
    isBestPaperAwarded: boolean;
    proof: File | null;
}
const ConferencePresentationCertificate:React.FC<Props>=({finalSubmit,getActivities})=>{
    const [submissions,setSubmissions]=useState<ConferenceForPrethesis[]>([]);
    const fileButton=useRef<HTMLLabelElement | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [fileUploadButtonColor,setFileUploadButtonColor]=useState<boolean>(true);
    const errorRef = useRef<Element | null>(null);
    const [popUp,setPopUp]=useState<boolean>(false);
    const [errorMessage,setErrorMessage]=useState<string>('');
    const [completion,setCompletion]=useState<boolean>(false);
    const [update,setUpdate]=useState<boolean>(false);
    const [updateId,setUpdateId]=useState<number>(-1);
    const [existingFileNameForUpdate,setExistingFileNameForUpdate]=useState<string>("");
    const [confirmation,setConfirmation]=useState<boolean>(false);
    const { data: session } = useSession();
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any,batchYear: number }[] };
    const getSubmissions=async()=>{
        const response = await getConferenceSubmissionsForPrethesis();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setSubmissions(parsedData);
    }
    useEffect(()=>{
        getSubmissions();
    },[]);
    const ConferencePresentationCertificateSchema = Yup.object({
        conferenceName: Yup
            .string()
            .required('Conference name is required'),
            
        conferenceType: Yup
            .string()
            .oneOf(['National', 'International'], 'Please select conference type')
            .required('Conference type is required'),
            
        indexing: Yup
            .string()
            .oneOf(['Scopus','Web of Science','Both Scopus and Web of Science','UGC Care List'], 'Web of Science is the only option')
            .required('Indexing selection is required'),
            
        presentationType: Yup
            .string()
            .oneOf(['Oral/Paper/Poster Presentation','Others'], 'Presentation type is required')
            .required('Presentation type is required'),
            
        otherPresentationType: Yup
            .string()
            .when('presentationType', {
                is: 'Others',
                then: (schema) => schema.required('Please specify presentation type'),
                otherwise: (schema) => schema.nullable()
            }),
            
        paperTitle: Yup
            .string()
            .required('Paper title is required'),
            
        dateOfConference: Yup
            .date()
            .required('Conference date is required')
            .typeError('Please enter a valid date'),
            
        placeOfConference: Yup
            .string()
            .required('Conference place is required'),
            
        listOfAuthors: Yup
            .string()
            .required('List of authors is required'),
            
        isWorkOutcomeOfThesis: Yup
            .string()
            .oneOf(['Yes', 'No'], 'Please select if this work is outcome of Thesis')
            .required('Is Thesis Outcome is required'),
            
        isLPUAffiliationMentioned: Yup
            .string()
            .oneOf(['Yes', 'No'], 'Please select if this is LPU Affiliated')
            .required('Is LPU Affiliated is required'),
            
        isBestPaperAwarded: Yup
            .string()
            .oneOf(['Yes', 'No'], 'Please select if this is best paper awarded')
            .required('Is Best Paper Awarded is required'),

        presentationPosition: Yup
            .string()
            .when('isBestPaperAwarded', {
                is: 'Yes',
                then: (schema) => schema.required('Please specify Position type'),
                otherwise: (schema) => schema.nullable()
            })
            .oneOf(['First Position','Second Position','Third Position','Any Other'], 'Presentation Position is required'),

        otherPosition: Yup
            .string()
            .when('presentationPosition', {
                is: 'Any Other',
                then: (schema) => schema.required('Please specify Other Position'),
                otherwise: (schema) => schema.nullable()
            }),

        proof:  update?
                Yup.mixed().
                notRequired().
                test('fileType', 'Only ZIP or RAR files are allowed', (value) => {
                    if (!value) { return true; }
                    if (!value || !(value instanceof File)) {
                    return false;
                    }
                    
                    // Check file extension
                    const fileName = value.name.toLowerCase();
                    const validExtensions = ['.zip', '.rar'];
                    const hasValidExtension = validExtensions.some(ext => fileName.endsWith(ext));
                    
                    // Check MIME type if available
                    if (value.type) {
                    const allowedMimeTypes = [
                        'application/zip',
                        'application/x-zip-compressed',
                        'application/x-zip',
                        'application/octet-stream',
                        'application/x-rar-compressed',
                        'application/vnd.rar',
                        'application/x-rar'
                    ];
                    
                    const hasValidMimeType = allowedMimeTypes.includes(value.type);
                    return hasValidExtension || hasValidMimeType;
                    }
                    
                    // If no MIME type, rely on extension only
                    return hasValidExtension;
                })
                .test('fileSize', 'File size must not exceed 2 MB', (value) => {
                    if (!value) { return true; }
                    if (!value || !(value instanceof File)) {
                    return false;
                    }
                    const maxSize = 2 * 1024 * 1024; // 2 MB in bytes
                    return value.size <= maxSize;
                })
                :Yup.mixed()
                .required('Proof is required')
                .test('fileType', 'Only ZIP or RAR files are allowed', (value) => {
                    if (!value || !(value instanceof File)) {
                    return false;
                    }
                    
                    // Check file extension
                    const fileName = value.name.toLowerCase();
                    const validExtensions = ['.zip', '.rar'];
                    const hasValidExtension = validExtensions.some(ext => fileName.endsWith(ext));
                    
                    // Check MIME type if available
                    if (value.type) {
                    const allowedMimeTypes = [
                        'application/zip',
                        'application/x-zip-compressed',
                        'application/x-zip',
                        'application/octet-stream',
                        'application/x-rar-compressed',
                        'application/vnd.rar',
                        'application/x-rar'
                    ];
                    
                    const hasValidMimeType = allowedMimeTypes.includes(value.type);
                    return hasValidExtension || hasValidMimeType;
                    }
                    
                    // If no MIME type, rely on extension only
                    return hasValidExtension;
                })
                .test('fileSize', 'File size must not exceed 2 MB', (value) => {
                    if (!value || !(value instanceof File)) {
                    return false;
                    }
                    const maxSize = 2 * 1024 * 1024; // 2 MB in bytes
                    return value.size <= maxSize;
                })
        });
const SubmitAfterValidation=async()=>{
    if(!update){
        const formfields={
            IsUploaded:true,
            ConferenceName:formik.values.conferenceName,
            ConferenceType:formik.values.conferenceType,
            Indexing:formik.values.indexing,
            ParticipationType:formik.values.presentationType,
            ParticipationOther:formik.values.presentationType==="Others"?formik.values.otherPresentationType:null,
            TitleOfResearch:formik.values.paperTitle,
            ConferenceLocation:formik.values.placeOfConference,
            ConferenceDate:formik.values.dateOfConference,
            Authors:formik.values.listOfAuthors,
            IsThesisOutcome:formik.values.isWorkOutcomeOfThesis==="Yes"?true:false,
            IsLPUAffiliation:formik.values.isLPUAffiliationMentioned==="Yes"?true:false,
            IsPresentationPosition:formik.values.isBestPaperAwarded==="Yes"?true:false,
            PresentationPosition:formik.values.isBestPaperAwarded==="Yes"?formik.values.presentationPosition:null,
            PositionOther:formik.values.presentationPosition==="Any Other"?formik.values.otherPosition:null,
            FileName: profilee.profileData[0]?.registerationNumber+"_Prethesis_CON",
            IsActive:true,
            IndexingOther:null,
        }
        const totalNonFileData = {
            routeKey:"academic.SaveConferenceDetails",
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
            const response = await saveSubmissionForConferenceOfPrethesis(formData);
            afterSubmission();
            getActivities();
            return ;
        }
        else{
        const formfields={
            IsUploaded:formik.values.proof?true:false,
            Id:updateId,
            ConferenceName:formik.values.conferenceName,
            ConferenceType:formik.values.conferenceType,
            Indexing:formik.values.indexing,
            ParticipationType:formik.values.presentationType,
            ParticipationOther:formik.values.presentationType==="Others"?formik.values.otherPresentationType:null,
            TitleOfResearch:formik.values.paperTitle,
            ConferenceLocation:formik.values.placeOfConference,
            ConferenceDate:formik.values.dateOfConference,
            Authors:formik.values.listOfAuthors,
            IsThesisOutcome:formik.values.isWorkOutcomeOfThesis==="Yes"?true:false,
            IsLPUAffiliation:formik.values.isLPUAffiliationMentioned==="Yes"?true:false,
            IsPresentationPosition:formik.values.isBestPaperAwarded==="Yes"?true:false,
            PresentationPosition:formik.values.isBestPaperAwarded==="Yes"?formik.values.presentationPosition:null,
            PositionOther:formik.values.presentationPosition==="Any Other"?formik.values.otherPosition:null,
            FileName: formik.values.proof?profilee.profileData[0]?.registerationNumber+"_Prethesis_CON":existingFileNameForUpdate,
            IsActive:true,
            IndexingOther:null,
        }
        const totalNonFileData = {
            routeKey:"academic.SaveConferenceDetails",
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
                const zipContent = new Uint8Array([
                    0x50, 0x4B, 0x03, 0x04, 0x0A, 0x00, 0x00, 0x00,  // ZIP header
                    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
                    0x00, 0x00, 0x00, 0x00, 0x0D, 0x00, 0x00, 0x00,
                    0x64, 0x75, 0x6D, 0x6D, 0x79, 0x2E, 0x74, 0x78,  // "dummy.txt" filename
                    0x74, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
                    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
                    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
                    0x50, 0x4B, 0x01, 0x02, 0x1F, 0x00, 0x0A, 0x00,  // Central directory
                    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
                    0x00, 0x00, 0x00, 0x00, 0x0D, 0x00, 0x00, 0x00,
                    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
                    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x64, 0x75,  // "dummy.txt"
                    0x6D, 0x6D, 0x79, 0x2E, 0x74, 0x78, 0x74, 0x00,
                    0x50, 0x4B, 0x05, 0x06, 0x00, 0x00, 0x00, 0x00,  // End of central directory
                    0x01, 0x00, 0x01, 0x00, 0x5A, 0x00, 0x00, 0x00,
                    0x2E, 0x00, 0x00, 0x00, 0x00, 0x00
                ]);
                const blob = new Blob([zipContent], { type: 'application/zip' });
                const dummyFile = new File([blob], 'dummy.zip', { 
                    type: 'application/zip',
                    lastModified: Date.now()
                });
            formData.append("file",dummyFile);
            }
            const response = await saveSubmissionForConferenceOfPrethesis(formData);
            afterSubmission();
            return ;
        }
    }
    const initialValues={conferenceName:"",conferenceType:"",indexing:"",presentationType:"",otherPresentationType:"",paperTitle:"",dateOfConference:new Date(),
        placeOfConference:"",listOfAuthors:"",isWorkOutcomeOfThesis:"",isLPUAffiliationMentioned:"",isBestPaperAwarded:"",presentationPosition:"",otherPosition:"",proof:null}
    const formik = useFormik({
    initialValues,
    validationSchema: ConferencePresentationCertificateSchema,
    onSubmit:()=>{}
    })
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        formik.setFieldValue(event.target.name,event.target.value);
        if(event.target.name==="isBestPaperAwarded" && event.target.value==="No"){
            formik.setFieldValue("presentationPosition","");
            formik.setFieldValue("otherPosition","");
        }
    }
    const handleSelectChange = (event: SelectChangeEvent<string>) => {
          formik.setFieldValue(event.target.name, event.target.value);
          if(event.target.name==="presentationType" && event.target.value!=="Others"){
            formik.setFieldValue("otherPresentationType","");
          }
          if(event.target.name==="presentationPosition" && event.target.value!=="Any Other"){
            formik.setFieldValue("otherPosition","");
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
            const firstErrorKey = errorKeys[0] as keyof MyFormValues;
            const firstError = errors[firstErrorKey];
            let errorMessage = "";
            if (typeof firstError === 'string') {
                errorMessage = firstError;
            } else if (Array.isArray(firstError)) {
                errorMessage = firstError.join(', ');
            } else if (firstError && typeof firstError === 'object') {
                errorMessage = Object.values(firstError).join(', ');
            } else if (firstError !== undefined && firstError !== null) {
                errorMessage = String(firstError);
            }
            if(firstErrorKey==="proof"){
                errorRef.current=fileButton.current;
                setPopUp(true);
                setErrorMessage(errorMessage);
                setTimeout(() => { setPopUp(false); }, 1500);
                return;
            }
            else{
                const fieldElement = document.querySelector(`[name="${firstErrorKey}"]`);
                if (fieldElement) {
                    errorRef.current = fieldElement;
                }
                setPopUp(true);
                setErrorMessage(errorMessage);
                setTimeout(() => { setPopUp(false); }, 1500);
                return;}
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
    const handleEdit=(data:ConferenceForPrethesis)=>{
        setUpdate(true);
        setUpdateId(data.id);
        setExistingFileNameForUpdate(data.fileName);
        formik.setFieldValue("conferenceName",data.conferenceName);
        formik.setFieldValue("conferenceType",data.conferenceType);
        formik.setFieldValue("indexing",data.indexing);
        formik.setFieldValue("presentationType",data.participationType);
        formik.setFieldValue("otherPresentationType",data.participationOther);
        formik.setFieldValue("paperTitle",data.titleOfResearch);
        formik.setFieldValue("dateOfConference",data.conferenceDate);
        formik.setFieldValue("placeOfConference",data.conferenceLocation);
        formik.setFieldValue("listOfAuthors",data.authors);
        formik.setFieldValue("isWorkOutcomeOfThesis",data.isThesisOutcome==="YES"?"Yes":"No");
        formik.setFieldValue("isLPUAffiliationMentioned",data.isLPUAffliation==="YES"?"Yes":"No");
        formik.setFieldValue("isBestPaperAwarded",data.isPresentationPosition==="YES"?"Yes":"No");
        formik.setFieldValue("presentationPosition",data.presentationPosition);
        formik.setFieldValue("otherPosition",data.positionOther);
        formik.setFieldValue("proof",null);
    }
    const decide=(decision:boolean)=>{
        if(decision){
            SubmitAfterValidation();
        }
        setConfirmation(false);
    }
return(finalSubmit?
<div>{
    submissions.length>0 && <div><h2>Previous Submissions</h2><TableForConferencePrethesis data={submissions} handleFormEdit={handleEdit} finalSubmit={finalSubmit}/></div>
    }</div>
:<div>
    <Grid container spacing={3}>
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Conference Name" fullWidth name="conferenceName" error={formik.touched.conferenceName && Boolean(formik.errors.conferenceName)} value={formik.values.conferenceName} onChange={handleChange}/>
        </Grid>
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <Typography variant="h6" fontWeight="bold" component="span">Conference Type : </Typography>&nbsp;
            <RadioGroup name="conferenceType" row value={formik.values.conferenceType} onChange={handleChange}>
            <FormControlLabel value="National" control={<Radio />} label="National"/>
            <FormControlLabel value="International" control={<Radio />} label="International"/>
            </RadioGroup>
        </Grid>
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <FormControl fullWidth>
            <InputLabel id="Indexing-selection" sx={{color: 'grey'}}>Select Indexing</InputLabel>
            <Select size="medium" fullWidth labelId="Indexing-selection" name="indexing" error={formik.touched.indexing && Boolean(formik.errors.indexing)} value={formik.values.indexing} label="Select Indexing" onChange={handleSelectChange}>
            {['Scopus','Web of Science','Both Scopus and Web of Science','UGC Care List'].map((indexing,index)=>{
            return <MenuItem key={index} value={indexing}>{indexing}</MenuItem>})}
            </Select>
            </FormControl>
        </Grid>
        
        <Grid size={{xs:12,sm:12,md:formik.values.presentationType==="Others"?2:4,lg:formik.values.presentationType==="Others"?2:4}}>
            <FormControl fullWidth>
            <InputLabel id="presentationType-selection" sx={{color: 'grey'}}>Presentation Type</InputLabel>
            <Select size="medium" fullWidth labelId="presentationType-selection" name="presentationType" error={formik.touched.presentationType && Boolean(formik.errors.presentationType)} value={formik.values.presentationType} label="Presentation Type" onChange={handleSelectChange}>
            {['Oral/Paper/Poster Presentation','Others'].map((type,index)=>{
            return <MenuItem key={index} value={type}>{type}</MenuItem>})}
            </Select>
            </FormControl>
        </Grid>
        {formik.values.presentationType==="Others" && <Grid size={{xs:12,sm:12,md:3,lg:2}}>
            <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Others (Specify)" fullWidth name="otherPresentationType" error={formik.touched.otherPresentationType && Boolean(formik.errors.otherPresentationType)} value={formik.values.otherPresentationType} onChange={handleChange}/>
        </Grid>}
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Paper Title" fullWidth name="paperTitle" error={formik.touched.paperTitle && Boolean(formik.errors.paperTitle)} value={formik.values.paperTitle} onChange={handleChange}/>
        </Grid>
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DemoContainer components={['DatePicker']}>
                <DatePicker slotProps={{ textField: { fullWidth: true,name:"dateOfConference"} }} label="Date of Conference" value={new Date(formik.values.dateOfConference)} onChange={(date) => formik.setFieldValue('dateOfConference', date)}/>
            </DemoContainer>
            </LocalizationProvider>
        </Grid>
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Place of Conference" fullWidth name="placeOfConference" error={formik.touched.placeOfConference && Boolean(formik.errors.placeOfConference)} value={formik.values.placeOfConference} onChange={handleChange}/>
        </Grid>
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="List of Authors (comma-separated)" fullWidth name="listOfAuthors" error={formik.touched.listOfAuthors && Boolean(formik.errors.listOfAuthors)} value={formik.values.listOfAuthors} onChange={handleChange}/>
        </Grid>
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <Typography variant="h6" fontWeight="bold" component="span">Is reported work outcome of the Thesis : </Typography>&nbsp;
            <RadioGroup name="isWorkOutcomeOfThesis" row value={formik.values.isWorkOutcomeOfThesis} onChange={handleChange}>
            <FormControlLabel value="Yes" control={<Radio />} label="Yes"/>
            <FormControlLabel value="No" control={<Radio />} label="No"/>
            </RadioGroup>
        </Grid>
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <Typography variant="h6" fontWeight="bold" component="span">Is LPU affiliation mentioned on certificate : </Typography>&nbsp;
            <RadioGroup name="isLPUAffiliationMentioned" row value={formik.values.isLPUAffiliationMentioned} onChange={handleChange}>
            <FormControlLabel value="Yes" control={<Radio />} label="Yes"/>
            <FormControlLabel value="No" control={<Radio />} label="No"/>
            </RadioGroup>
        </Grid>
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <Typography variant="h6" fontWeight="bold" component="span">Were you awarded with the best paper presentation : </Typography>&nbsp;
            <RadioGroup name="isBestPaperAwarded" row value={formik.values.isBestPaperAwarded} onChange={handleChange}>
            <FormControlLabel value="Yes" control={<Radio />} label="Yes"/>
            <FormControlLabel value="No" control={<Radio />} label="No"/>
            </RadioGroup>
        </Grid>
        {formik.values.isBestPaperAwarded==="Yes" && <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <FormControl fullWidth>
            <InputLabel id="Position-selection" sx={{color: 'grey'}}>Select Position</InputLabel>
            <Select size="medium" fullWidth labelId="Position-selection" name="presentationPosition" error={formik.touched.presentationPosition && Boolean(formik.errors.presentationPosition)} value={formik.values.presentationPosition} label="Select Position" onChange={handleSelectChange}>
            {['First Position','Second Position','Third Position','Any Other'].map((position,index)=>{
            return <MenuItem key={index} value={position}>{position}</MenuItem>})}
            </Select>
            </FormControl>
        </Grid>}
        {formik.values.presentationPosition==="Any Other" && <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <TextField slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Others (Specify)" fullWidth name="otherPosition" error={formik.touched.otherPosition && Boolean(formik.errors.otherPosition)} value={formik.values.otherPosition} onChange={handleChange}/>
        </Grid>}
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            <div><Tooltip slots={{ transition: Zoom }} title="Certificate" arrow placement="bottom">
            <Button size="small" ref={fileButton} fullWidth variant="outlined" color={fileUploadButtonColor?"primary":"error"} component="label">Upload Proof<input ref={fileInputRef} hidden type="file" accept=".zip,.rar,application/zip,application/x-rar-compressed" onChange={handleFile}/><Box height={35}></Box></Button>
            </Tooltip>
            {formik.values.proof && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{formik.values.proof['name']}</Typography>}
            {existingFileNameForUpdate && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{existingFileNameForUpdate}</Typography>}
            </div>
        </Grid>
        <Grid size={{xs:12,sm:12,md:6,lg:4}}>
            {update?
            <Stack direction="row">
            <Button size="large" variant="outlined" fullWidth onClick={handleSubmitForm}>Update</Button>
            <Button size="large" variant="outlined" fullWidth onClick={handleClear}>Clear</Button>
            </Stack>:
            <Button size="large" variant="outlined" fullWidth onClick={handleSubmitForm}>Submit</Button>}
        </Grid>
    </Grid>
    {errorRef.current && popUp && <PopOver icon={<IconPencilX width={20}/>} title="Invalid Entry" message={errorMessage} anchor={errorRef.current}/>}
    <ConfirmationDialog open={confirmation} title="Confirmation" context="Do you want to Submit the form" decide={decide}/>
    <CompletionPopUp maxWidth={'sm'} open={completion}>
    <div><IconCircleCheck size={200} color='green'/></div>
    </CompletionPopUp>
    <br/>
    <Divider/>
    {
    submissions.length>0 && <div><h2>Previous Submissions</h2><TableForConferencePrethesis data={submissions} handleFormEdit={handleEdit} finalSubmit={finalSubmit}/></div>
    }
</div>
)
}
export default ConferencePresentationCertificate;