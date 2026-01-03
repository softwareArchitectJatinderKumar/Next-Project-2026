"use client"
import { IconCircleCheck, IconDownload, IconFileDownload, IconPencil, IconUpload } from "@tabler/icons-react";
import CardContainer from "../Templates/CardContainer";
import Notes from "../Templates/Notes";
import { Button, FormHelperText, Grid, Tooltip, Typography, Zoom } from "@mui/material";
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { useEffect, useState } from "react";
import ConfirmationDialog from "../Templates/ConfirmationDialog";
import CompletionPopUp from "../Templates/CompletionPopUp";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getFileName, uploadUndertaking } from "@/app/actions/academicActions/Prethesis";
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
interface Props{
    getActivities:() => void; 
    finalSubmit:boolean;
}
const Undertakings:React.FC<Props>=({finalSubmit,getActivities})=>{
    const [confirmation,setConfirmation]=useState<boolean>(false);
    const [completion,setCompletion]=useState<boolean>(false);
    const [uploadedFileName,setUploadedFileName]=useState<string>("");
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any,batchYear: number }[] };
    const { data: session } = useSession();
    const onLoad=async()=>{
        const formfields = {routeKey:"academic.GetFileNameForPreThesisSubmission",
                            method:"Post",
                            body:{Category:"Undertaking-1"},
                            isFormData:false,
                            isQueryString:false
                        };
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getFileName(Data);
        let apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        setUploadedFileName(JSON.parse(decryptedData)[0].fileName);
    }
    useEffect(()=>{
        onLoad();
    },[]);
    const UndertakingSchema = Yup.object({
        file: Yup.mixed()
            .required('Undertaking is required')
            .test('fileType', 'Only PDF files are allowed', (value) => {
                if (!value) return false;
                return (value as File).type === 'application/pdf';
            })
            .test('fileSize', 'File size must not exceed 2 MB', (value) => {
                if (!value) return false;
                const maxSize = 2 * 1024 * 1024; // 2 MB in bytes
                return (value as File).size <= maxSize;
            })
    });
    const initialValues={file:null};
    const formik = useFormik({
        initialValues,
        validationSchema: UndertakingSchema,
        onSubmit:()=>{},
        validateOnMount:true
    })
    
    const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.currentTarget.files?.[0];
      if (file) {
        const maxSize = 2 * 1024 * 1024;
        formik.setFieldValue('file', file);
        if (file.size > maxSize) {
            //nothing to do user will just see the error message
        }
        else{
            setConfirmation(true);
        }
      } else {
        formik.setFieldValue('file', null);
      }
    }
    const uploadFile=async(decision:boolean)=>{
        if(decision){
            const formfields={
                Category: "Undertaking-1",
                FileName: profilee.profileData[0]?.registerationNumber+"_PreThesis_UT"
            }
            const totalNonFileData = {
                routeKey:"academic.SaveFileForPreThesisSubmission",
                method:"Post",
                body:formfields,
                isFormData:true,
                isQueryString:false
            };
            if (!session || !session.user || !session.user.token) {
            throw new Error("Session or token is missing");
            }
            let splitValue = session.user.token.split(" ");
            const credentialsJson = JSON.stringify(totalNonFileData);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const formData=new FormData();
            formData.append("data",Data);
            if(formik.values.file){
            formData.append("file",formik.values.file);}
            const response = await uploadUndertaking(formData);
            let apiData = response.ApiData;
            const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
            setCompletion(true);
            setTimeout(()=>{
                setCompletion(false);
            },1500);
            onLoad();
        }
        formik.setFieldValue('file',null);
        setConfirmation(false);
        getActivities();
    }
    const handleDownload=()=>{
        window.open(`http://172.19.2.52/umsweb/webftp/PHD/PhdScholarPreSubmissionDocument/${uploadedFileName}`, '_blank', 'noopener,noreferrer');
    }
return (
    <CardContainer title="Undertakings">
        {finalSubmit?<Button fullWidth size="large" color="primary" startIcon={<IconFileDownload/>} onClick={handleDownload}>View uploaded Undertaking</Button>:<div>
        <Notes icon={<IconPencil/>} list={[
        "Please download the undertaking form from the given link",
        "Duly signed (scholar, supervisor and co-supervisor (if applicable)) it",
        "Please upload a cleaned and readable scanned copy of the undertaking",
        "Scholars are advised to ensure the formatting of the Undertaking Page as per following format:",
        "Size of paper A4",
        "Margins= Top: 1.5 Inch, Left: 1.5 Inch, Right: 1 Inch and Bottom: 1 Inch",
        "Text should be Justified",
        "Upload in .pdf format with max size 2MB"
        ]} listVariant="subtitle1"/>
    <br/>
    <Grid container spacing={1}>
        <Grid size={{xs:12,sm:6,md:6,lg:6}}>
            <Button fullWidth size="large" color="primary" startIcon={<IconDownload/>}>Download Undertaking Forms</Button>{/*/UMS/rptUnderTakingPreThesis */}
        </Grid>
        {!uploadedFileName && <Grid size={{xs:12,sm:6,md:6,lg:6}}>
            <div><Tooltip slots={{ transition: Zoom }} title="Upload in .pdf format with max size 2MB" arrow placement="bottom"><Button size="large" fullWidth color="primary" component="label" startIcon={<IconUpload/>}>Upload Undertaking<input hidden type="file" accept=".pdf" onChange={handleFile}/></Button></Tooltip>
            {formik.values.file && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{formik.values.file["name"]}</Typography>}
            <FormHelperText error>{formik.errors.file}</FormHelperText></div>
        </Grid>}
        {uploadedFileName && <Grid size={{xs:12,sm:6,md:6,lg:6}}>
            <Button fullWidth size="large" color="primary" startIcon={<IconFileDownload/>} onClick={handleDownload}>View uploaded Undertaking</Button>
        </Grid>}
    </Grid>
    <ConfirmationDialog open={confirmation} title="Confirmation" context="Confirm whether you want to upload the choosen file or not" decide={uploadFile}/>
    <CompletionPopUp maxWidth={"sm"} open={completion}>
        <div><IconCircleCheck size={200} color='green'/></div>
    </CompletionPopUp></div>}
    </CardContainer>)
}
export default Undertakings;