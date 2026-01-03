"use client"
import { IconCircleCheck, IconPencil, IconUpload } from "@tabler/icons-react";
import CardContainer from "../Templates/CardContainer";
import Notes from "../Templates/Notes";
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { Button, FormHelperText, Grid, TextField, Tooltip, Typography, Zoom } from "@mui/material";
import { getCertificateFileNameForPrethesis, getPlagiarismFileNameForPrethesis, getThesisFileNameForPrethesis, uploadPlagiarismCertificateForPrethesis, uploadPlagiarismReportForPrethesis, uploadThesisForPrethesis } from "@/app/actions/academicActions/Prethesis";
import ConfirmationDialog from "../Templates/ConfirmationDialog";
import CompletionPopUp from "../Templates/CompletionPopUp";
interface Props{
    getActivities:() => void;
    finalSubmit:boolean;
}
const ThesisAndPlagiarismReports:React.FC<Props>=({finalSubmit,getActivities})=>{
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any,batchYear: number }[] };
    const { data: session } = useSession();
    const [confirmationThesis,setConfirmationThesis]=useState<boolean>(false);
    const [confirmationPlagiarismReport,setConfirmationPlagiarismReport]=useState<boolean>(false);
    const [confirmationPlagiarismCertificate,setConfirmationPlagiarismCertificate]=useState<boolean>(false);
    const [completion,setCompletion]=useState<boolean>(false);
    const [thesis,setThesis]=useState<string>("");//Thesis file name
    const [plagiarism,setPlagiarism]=useState<string>("");
    const [certificate,setCertificate]=useState<string>("");
    const [similarityIndex,setSimilarityIndex]=useState<string>("");
    const getThesis=async()=>{//Get thesis file name
        const formfields = {routeKey:"academic.GetFileNameForPreThesisSubmission",
                            method:"Post",
                            body:{Category:"Thesis"},
                            isFormData:false,
                            isQueryString:false
                        };
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getThesisFileNameForPrethesis(Data);
        let apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        setThesis(JSON.parse(decryptedData)[0].fileName);
    }
    const getPlagiarism=async()=>{
        const formfields = {routeKey:"academic.GetFileNameForPreThesisSubmission",
                            method:"Post",
                            body:{Category:"PlagiarismReport"},
                            isFormData:false,
                            isQueryString:false
                        };
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getPlagiarismFileNameForPrethesis(Data);
        let apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        setPlagiarism(JSON.parse(decryptedData)[0].fileName);
    }
    const getCertificate=async()=>{
        const formfields = {routeKey:"academic.GetFileNameForPreThesisSubmissionWithSI",
                            method:"Post",
                            body:{Category:"PlagiarismCertificate"},
                            isFormData:false,
                            isQueryString:false
                        };
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getCertificateFileNameForPrethesis(Data);
        let apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        setCertificate(JSON.parse(decryptedData)[0].fileName);
        setSimilarityIndex(JSON.parse(decryptedData)[0].similarityIndex);
    }
    useEffect(()=>{
        getThesis();
        getPlagiarism();
        getCertificate();
    },[]);

    const ThesisSchema = Yup.object({// thesis validation schema
        file: Yup.mixed()
            .required('Thesis is required')
            .test('fileType', 'Only PDF files are allowed', (value) => {
                if (!value) return false;
                return (value as File).type === 'application/pdf';
            })
            .test('fileSize', 'File size must not exceed 10 MB', (value) => {
                if (!value) return false;
                const maxSize = 10 * 1024 * 1024; // 10 MB in bytes
                return (value as File).size <= maxSize;
            })
    });
    const initialValuesForThesis={file:null};
    const formikThesis = useFormik({// thesis formik instance
        initialValues:initialValuesForThesis,
        validationSchema: ThesisSchema,
        onSubmit:()=>{}
    })

    const PlagiarismSchema = Yup.object({
        file: Yup.mixed()
            .required('Plagiarism Report is required')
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
    const initialValuesForPlagiarismReport={file:null};
    const formikPlagiarism = useFormik({
        initialValues:initialValuesForPlagiarismReport,
        validationSchema: PlagiarismSchema,
        onSubmit:()=>{}
    })

    const PlagiarismCertificateSchema = Yup.object({
        file: Yup.mixed()
            .required('Plagiarism Certificate is required')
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
    const initialValuesForCertificate={file:null};
    const formikCertificate = useFormik({
        initialValues:initialValuesForCertificate,
        validationSchema: PlagiarismCertificateSchema,
        onSubmit:()=>{}
    })

    const handleThesisFile = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.currentTarget.files?.[0];
      if (file) {
        const maxSize = 10 * 1024 * 1024;
        formikThesis.setFieldValue('file', file);
        if (file.size > maxSize) {
            //nothing to do user will just see the error message
        }
        else{
            setConfirmationThesis(true);
        }
      } else {
        formikThesis.setFieldValue('file', null);
      }
    }
    const handlePlagiarismFile = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.currentTarget.files?.[0];
      if (file) {
        const maxSize = 2 * 1024 * 1024;
        formikPlagiarism.setFieldValue('file', file);
        if (file.size > maxSize) {
            //nothing to do user will just see the error message
        }
        else{
            setConfirmationPlagiarismReport(true);
        }
      } else {
        formikPlagiarism.setFieldValue('file', null);
      }
    }
    const handleCertificateFile = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.currentTarget.files?.[0];
      if (file) {
        const maxSize = 2 * 1024 * 1024;
        formikCertificate.setFieldValue('file', file);
        if (file.size > maxSize) {
            //nothing to do user will just see the error message
        }
        else{
            setConfirmationPlagiarismCertificate(true);
        }
      } else {
        formikCertificate.setFieldValue('file', null);
      }
    }

    const uploadThesisFile=async(decision:boolean)=>{
        if(decision){
            const formfields={
                Category: "Thesis",
                FileName: profilee.profileData[0]?.registerationNumber+"_PreThesis_Thesis"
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
            let splitValue = session.user.token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(totalNonFileData);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const formData=new FormData();
            formData.append("data",Data);
            if(formikThesis.values.file){
            formData.append("file",formikThesis.values.file);}
            const response = await uploadThesisForPrethesis(formData);
            let apiData = response.ApiData;
            const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
            setCompletion(true);
            setTimeout(()=>{
                setCompletion(false);
            },1500);
            getThesis();
            getActivities();
        }
        formikThesis.setFieldValue('file',null);
        setConfirmationThesis(false);
    }
    const uploadPlagiarismFile=async(decision:boolean)=>{
        if(decision){
            const formfields={
                Category: "PlagiarismReport",
                FileName: profilee.profileData[0]?.registerationNumber+"_PreThesis_PlagReport"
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
            let splitValue = session.user.token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(totalNonFileData);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const formData=new FormData();
            formData.append("data",Data);
            if(formikPlagiarism.values.file){
            formData.append("file",formikPlagiarism.values.file);}
            const response = await uploadPlagiarismReportForPrethesis(formData);
            let apiData = response.ApiData;
            const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
            setCompletion(true);
            setTimeout(()=>{
                setCompletion(false);
            },1500);
            getPlagiarism();
            getActivities();
        }
        formikPlagiarism.setFieldValue('file',null);
        setConfirmationPlagiarismReport(false);
    }
    const uploadCertificateFile=async(decision:boolean)=>{
        if(decision){
            const formfields={
                Category: "PlagiarismCertificate",
                FileName: profilee.profileData[0]?.registerationNumber+"_PreThesis_PlagCertificate",
                SimilarityIndex:similarityIndex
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
            let splitValue = session.user.token.split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(totalNonFileData);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const formData=new FormData();
            formData.append("data",Data);
            if(formikCertificate.values.file){
            formData.append("file",formikCertificate.values.file);}
            const response = await uploadPlagiarismCertificateForPrethesis(formData);
            let apiData = response.ApiData;
            const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
            setCompletion(true);
            setTimeout(()=>{
                setCompletion(false);
            },1500);
            getCertificate();
            getActivities();
        }
        formikCertificate.setFieldValue('file',null);
        setConfirmationPlagiarismCertificate(false);
    }
    const downloadThesis=(fileName:string)=>{
        window.open(`http://172.19.2.52/umsweb/webftp/PHD/PhdScholarPreSubmissionDocument/${fileName}`, '_blank', 'noopener,noreferrer');
    }
    const downloadPlagiarism=(fileName:string)=>{
        window.open(`http://172.19.2.52/umsweb/webftp/PHD/PhdScholarPreSubmissionDocument/${fileName}`, '_blank', 'noopener,noreferrer');
    }
    const downloadCertificate=(fileName:string)=>{
        window.open(`http://172.19.2.52/umsweb/webftp/PHD/PhdScholarPreSubmissionDocument/${fileName}`, '_blank', 'noopener,noreferrer');
    }
    return(
        <CardContainer title="Thesis and Plagiarism Reports">
        <Notes icon={<IconPencil/>} list={[
        "Scholars are advised to ensure the formatting of the Declaration and Certificate Pages as per following format:",
        "Size of paper A4.",
        "Margins= Top: 1.5 Inch, Left: 1.5 Inch, Right: 1 Inch and Bootom: 1 Inch.",
        "Text should be Justified."
        ]} listVariant="subtitle1"/>
        <br/>
        <Grid container spacing={1}>
            {!thesis && <Grid size={{xs:12,sm:12,md:6,lg:6}}>
            <div><Tooltip slots={{ transition: Zoom }} title="Upload in .pdf format with max size 10MB" arrow placement="bottom"><Button size="large" fullWidth color="primary" component="label" startIcon={<IconUpload/>}>Upload Thesis<input hidden type="file" accept=".pdf" onChange={handleThesisFile}/></Button></Tooltip>
            {formikThesis.values.file && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{formikThesis.values.file["name"]}</Typography>}
            <FormHelperText error>{formikThesis.errors.file}</FormHelperText></div>
        </Grid>}
        {thesis && <Grid size={{xs:12,sm:12,md:6,lg:6}}>
            <Button fullWidth onClick={()=>{downloadThesis(thesis)}}>View Uploaded Thesis</Button>
        </Grid>}
            {!plagiarism && <Grid size={{xs:12,sm:12,md:6,lg:6}}>
            <div><Tooltip slots={{ transition: Zoom }} title="Upload in .pdf format with max size 2MB" arrow placement="bottom"><Button size="large" fullWidth color="primary" component="label" startIcon={<IconUpload/>}>Upload Plagiarism Report<input hidden type="file" accept=".pdf" onChange={handlePlagiarismFile}/></Button></Tooltip>
            {formikPlagiarism.values.file && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{formikPlagiarism.values.file["name"]}</Typography>}
            <FormHelperText error>{formikPlagiarism.errors.file}</FormHelperText></div>
        </Grid>}
        {plagiarism && <Grid size={{xs:12,sm:12,md:6,lg:6}}>
            <Button fullWidth onClick={()=>{downloadPlagiarism(plagiarism)}}>View Uploaded Plagiarism Report</Button>
        </Grid>}
        {!certificate && <Grid size={{xs:12,sm:12,md:6,lg:6}}>
            <TextField type="number" slotProps={{inputLabel:{sx:{color: 'grey'}}}} size="medium" label="Similarity Index" fullWidth value={similarityIndex} onChange={(e)=>{setSimilarityIndex(e.target.value)}}/>
        </Grid>}
        {similarityIndex!=="" && certificate!=="" && <Grid size={{xs:12,sm:12,md:6,lg:6}}>
            <Typography>Similarity Index : {similarityIndex}</Typography>
        </Grid>}
            {!certificate && <Grid size={{xs:12,sm:12,md:6,lg:6}}>
            <div><Tooltip slots={{ transition: Zoom }} title="Upload in .pdf format with max size 2MB" arrow placement="bottom"><Button size="large" fullWidth color="primary" component="label" startIcon={<IconUpload/>} disabled={similarityIndex?false:true}>Upload Plagiarism Certificate<input hidden type="file" accept=".pdf" onChange={handleCertificateFile}/></Button></Tooltip>
            {formikCertificate.values.file && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{formikCertificate.values.file["name"]}</Typography>}
            <FormHelperText error>{formikCertificate.errors.file}</FormHelperText></div>
        </Grid>}
        {certificate && <Grid size={{xs:12,sm:12,md:6,lg:6}}>
            <Button fullWidth onClick={()=>{downloadCertificate(certificate)}}>View Uploaded Plagiarism Certificate</Button>
        </Grid>}
        </Grid>
    <ConfirmationDialog open={confirmationThesis} title="Confirmation" context="Confirm whether you want to upload the choosen file or not" decide={uploadThesisFile}/>
    <ConfirmationDialog open={confirmationPlagiarismReport} title="Confirmation" context="Confirm whether you want to upload the choosen file or not" decide={uploadPlagiarismFile}/>
    <ConfirmationDialog open={confirmationPlagiarismCertificate} title="Confirmation" context="Confirm whether you want to upload the choosen file or not" decide={uploadCertificateFile}/>
    <CompletionPopUp maxWidth={"sm"} open={completion}>
        <div><IconCircleCheck size={200} color='green'/></div>
    </CompletionPopUp>
        </CardContainer>
    )
}
export default ThesisAndPlagiarismReports;