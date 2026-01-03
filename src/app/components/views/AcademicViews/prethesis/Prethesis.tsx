"use client"
import { Box, Button, CardActionArea, Divider, Grid, Link, List, ListItem, Paper, Stack, Typography } from "@mui/material";
import CardContainer from "../Templates/CardContainer";
import { IconAlertTriangleFilled, IconCheck, IconCircleCheck, IconDownload, IconFile, IconHomeStar, IconLoader, IconSquareRoundedX, IconUsersGroup, IconUserStar } from "@tabler/icons-react";
import { ActivitiesDone, ApprovalStages, PrethesisCommonTemplateData } from "@/app/api/interfaces/academicaffair/prethesis/interfaces";
import { useEffect, useState } from "react";
import CustomWidthDialog from "../Templates/CustomWidthDialog";
import CandidacyLetter from "../candidacyLetter/CandidacyLetter";
import { useTheme } from '@mui/material/styles';
import Undertakings from "./Undertakings";
import PublicationsAndConferenceDetails from "./PublicationsAndConferenceDetails";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { finalSubmissionForPrethesis, getApprovalStages, getPrethesisActivities, getPrethesisCommonData } from "@/app/actions/academicActions/Prethesis";
import Groups3Icon from '@mui/icons-material/Groups3';
import Steppers from "../Templates/Steppers";
import BookAndIpr from "./BookAndIpr";
import AcademicAchievements from "./AcademicAchievements";
import LoadingForAcademicAffair from "../Templates/LoadingForAcademicAffair";
import ThesisAndPlagiarismReports from "./ThesisAndPlagiarismReports";
import TopCard from "./TopCard";
import ConfirmationDialog from "../Templates/ConfirmationDialog";
import CompletionPopUp from "../Templates/CompletionPopUp";
const Prethesis=()=>{
    const [data,setData]=useState<PrethesisCommonTemplateData>({} as PrethesisCommonTemplateData);
    const [activitiesDone,setActivitiesDone]=useState<ActivitiesDone>({}as ActivitiesDone);
    const [approvalStatus,setApprovalStatus]=useState<ApprovalStages>({} as ApprovalStages);
    const [openCandidacy,setOpenCandidacy]=useState<boolean>(false);
    const [whichComponent,setWhichComponent]=useState<string>("Undertakings");
    const [openDownloadable,setOpenDownloadable]=useState<boolean>(false);
    const [loading,setLoading]=useState<boolean>(true);
    const [confirmation,setConfirmation]=useState<boolean>(false);
    const [completion,setCompletion]=useState<boolean>(false);
    const { data: session } = useSession();
    const theme = useTheme();
    const success=theme.palette.success;
    const error=theme.palette.error;
    const getData=async()=>{
        if(session?.user.token){
        const response = await getPrethesisCommonData();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setData(parsedData[0]);
    }
        else{
            throw new Error("Token is undefined");
        }
    }
    const getActivities=async()=>{
        if(session?.user.token){
        try{
        const response = await getPrethesisActivities();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setActivitiesDone(parsedData[0]);
        // setActivitiesDone(
        //     {
        //         undertakings:false,
        //         publicationsAndConferenceDetails:false,
        //         bookAndIprDetails:false,
        //         thesisAndPlagiarismReports:false,
        //         academicAchievements:false,
        //         isFinalSubmit:true,
        //     }
        // )
        }
        catch(error){

        }
        finally{
            setLoading(false);
        }
    }
        else{
            throw new Error("Token is undefined");
        }
    }
    useEffect(()=>{
        if(session?.user.token){
        getData();
        getActivities();
        }
    },[session]);
    useEffect(()=>{
        if(!activitiesDone.isFinalSubmit){
            const getApprovalStagesData=async()=>{
            const response = await getApprovalStages();
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            setApprovalStatus(parsedData[0]);
        }
        getApprovalStagesData();
        }
    },[activitiesDone]);
    const handleDecision=async(decision:boolean)=>{
        if(decision){
            const response = await finalSubmissionForPrethesis();
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            setCompletion(true);
            setTimeout(()=>{
                setCompletion(false);
            },1500);
        }
        setConfirmation(false);
    }
    if(loading){
        return <LoadingForAcademicAffair/>
    }
    else{
    return(
        <CardContainer>
            <Grid container spacing={1}>
                <Grid size={{xs:12,sm:6,md:6,lg:4,xl:4}}>
                    <CardContainer minHeight="140px">
                        <Typography variant="h6">Supervisor</Typography>
                        <br/>
                        <Typography variant="subtitle1">{`${data.supervisor}::${data.supervisorName}`}</Typography>
                    </CardContainer>
                </Grid>
                <Grid size={{xs:12,sm:6,md:6,lg:4,xl:4}}>
                    <Stack spacing={2}>
                        <Button fullWidth size="large" color={data.feeStatus?"success":"error"} startIcon={data.feeStatus?<IconCheck/>:<IconSquareRoundedX/>} endIcon={data.feeStatus?<></>:<IconAlertTriangleFilled/>}>Fee Status</Button>
                        <Button fullWidth size="large" color={data.yearEligibility?"success":"error"} startIcon={data.yearEligibility?<IconCheck/>:<IconSquareRoundedX/>} endIcon={data.yearEligibility?<></>:<IconAlertTriangleFilled/>}>Year Eligibility</Button>                     
                        <Button fullWidth size="large" color={data.etpResultStatus?"success":"error"} startIcon={data.etpResultStatus?<IconCheck/>:<IconSquareRoundedX/>} endIcon={data.etpResultStatus?<></>:<IconAlertTriangleFilled/>}>ETP Result Status</Button>
                    </Stack>
                </Grid>
                <Grid size={{xs:12,sm:6,md:6,lg:4,xl:4}}>
                    <Stack spacing={6.6}>
                        <Button fullWidth size="large" variant="outlined" color="primary" startIcon={<IconDownload/>} onClick={()=>{setOpenDownloadable(true)}}>Downloadable</Button>
                        {data.feeStatus && data.yearEligibility && data.etpResultStatus && <Button fullWidth size="large" variant="outlined" color="primary" startIcon={<IconFile/>} onClick={()=>{setOpenCandidacy(true)}}>Candidacy Letter</Button>}
                    </Stack>
                </Grid>
            </Grid>
            <br/>
            {(activitiesDone.undertakings && activitiesDone.publicationsAndConferenceDetails && activitiesDone.bookAndIprDetails && activitiesDone.thesisAndPlagiarismReports && activitiesDone.academicAchievements && !activitiesDone.isFinalSubmit) 
            && <Stack alignItems="center"><Button onClick={()=>{setConfirmation(true)}}>Final Submit</Button></Stack>}
            <CompletionPopUp maxWidth={"sm"} open={completion}>
                <div><IconCircleCheck size={200} color='green'/></div>
            </CompletionPopUp>
            <ConfirmationDialog open={confirmation} title="Confirmation" context="Do you want to Final Submit" decide={handleDecision}/>
            <CustomWidthDialog maxWidth={"lg"} open={openCandidacy} title="Candidacy Letter" children={<CandidacyLetter/>} closeDialog={setOpenCandidacy}/>
            <CustomWidthDialog maxWidth={"md"} open={openDownloadable} icon={<IconDownload/>} title="Download Forms" closeDialog={setOpenDownloadable}>
                <Box>
                <List>
                    <ListItem>
                        <Link href="https://ums.lpu.in/lpuums/Offline/PhdPreThesis/RulesAndRegulationsPreThesis.pdf" target="_blank">
                            Click to Download Rules and Regulations File
                        </Link>
                    </ListItem>
                    <ListItem>
                        <Link href="https://ums.lpu.in/lpuums/Offline/PhdPreThesis/ThesisGuidelines.rar" target="_blank">
                            Click to Download Thesis Guidelines
                        </Link>
                    </ListItem>
                    <ListItem>
                        <Link href="https://ums.lpu.in/lpuums/Offline/PhdPreThesis/SamplePlagiarismReport.pdf" target="_blank">
                            Click to Download Sample Plagiarism Report
                        </Link>
                    </ListItem>
                    <ListItem>
                        <Link href="https://ums.lpu.in/lpuums/Offline/PhdPreThesis/PublicationCriteria.rar" target="_blank">
                            Click to Download Publication Criteria
                        </Link>
                    </ListItem>
                </List>
                </Box>
            </CustomWidthDialog>
            <br/>
            {activitiesDone.isFinalSubmit && <div><Typography variant="h6">PreThesis Application Status</Typography><br/><Steppers active={approvalStatus.crdpHead?4:approvalStatus.crdp?3:approvalStatus.hos?2:approvalStatus.supervisor?1:approvalStatus.documentSubmitted?0:-1} steps={['Document Submitted', 'Supervisor', 'Head Of School','CRDP Team','CRDP Head Team']} iconArray={[<IconFile/>,<IconUserStar/>,<IconHomeStar/>,<IconUsersGroup/>,<Groups3Icon/>] }/></div>}
            {data.yearEligibility && data.feeStatus && data.etpResultStatus && <div><br/>
            <Grid container spacing={1}>
                <Grid size={{xs:12,sm:6,md:4,lg:4,xl:3}} onClick={()=>{setWhichComponent("Undertakings")}}>
                    <CardActionArea>
                        <CardContainer margin="-25px" minElevation={10} maxElevation={24} colour={whichComponent==="Undertakings"?"primary.main":""}>
                            <TopCard title="UnderTaking" isDone={activitiesDone.undertakings}/>
                        </CardContainer>
                    </CardActionArea>
                </Grid>
                <Grid size={{xs:12,sm:6,md:4,lg:4,xl:3}} onClick={()=>{setWhichComponent("Publications and Conference Details")}}>
                    <CardActionArea>
                        <CardContainer margin="-25px" minElevation={10} maxElevation={24} colour={whichComponent==="Publications and Conference Details"?"primary.main":""}>
                            <TopCard title="Publications and Conference Details" isDone={activitiesDone.undertakings}/>
                        </CardContainer>
                    </CardActionArea>
                </Grid>
                <Grid size={{xs:12,sm:6,md:4,lg:4,xl:3}} onClick={()=>{setWhichComponent("Book and IPR Details")}}>
                    <CardActionArea>
                        <CardContainer margin="-25px" minElevation={10} maxElevation={24} colour={whichComponent==="Book and IPR Details"?"primary.main":""}>
                            <TopCard title="Book and IPR Details" isDone={activitiesDone.undertakings}/>
                        </CardContainer>
                    </CardActionArea>
                </Grid>
                <Grid size={{xs:12,sm:6,md:4,lg:4,xl:3}} onClick={()=>{setWhichComponent("Thesis and Plagiarism Reports")}}>
                    <CardActionArea>
                        <CardContainer margin="-25px" minElevation={10} maxElevation={24} colour={whichComponent==="Thesis and Plagiarism Reports"?"primary.main":""}>
                            <TopCard title="Thesis and Plagiarism Reports" isDone={activitiesDone.undertakings}/>
                        </CardContainer>
                    </CardActionArea>
                </Grid>
                <Grid size={{xs:12,sm:6,md:4,lg:4,xl:3}} onClick={()=>{setWhichComponent("Academic Achievements")}}>
                    <CardActionArea>
                        <CardContainer margin="-25px" minElevation={10} maxElevation={24} colour={whichComponent==="Academic Achievements"?"primary.main":""}>
                            <TopCard title="Academic Achievements" isDone={activitiesDone.undertakings}/>
                        </CardContainer>
                    </CardActionArea>
                </Grid>
            </Grid></div>}
            <br/>
            {whichComponent==="Undertakings" && <Undertakings finalSubmit={activitiesDone.isFinalSubmit} getActivities={getActivities}/>}
            {whichComponent==="Publications and Conference Details" && <PublicationsAndConferenceDetails finalSubmit={activitiesDone.isFinalSubmit} getActivities={getActivities}/>}
            {whichComponent==="Book and IPR Details" && <BookAndIpr finalSubmit={activitiesDone.isFinalSubmit} getActivities={getActivities}/>}
            {whichComponent==="Thesis and Plagiarism Reports" && <ThesisAndPlagiarismReports finalSubmit={activitiesDone.isFinalSubmit} getActivities={getActivities}/>}
            {whichComponent==="Academic Achievements" && <AcademicAchievements finalSubmit={activitiesDone.isFinalSubmit} getActivities={getActivities}/>}
            {(!data.yearEligibility || !data.feeStatus || !data.etpResultStatus) && <Paper elevation={2}>
                {!data.feeStatus &&<Box padding={2} borderBottom={1} borderColor="grey.300">
                    <Typography variant="subtitle1" fontWeight="bold" component="span">
                    Fee Status :{' '}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" component="span">
                    Please clear your pending dues, if you have cleared the fee dues and still facing issues or fee waiver/EMI not updated, please contact CRDP
                    </Typography>
                </Box>}
                {!data.yearEligibility &&<Box padding={2} borderBottom={1} borderColor="grey.300">
                    <Typography variant="subtitle1" fontWeight="bold" component="span">
                    Year Check :{' '}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" component="span">
                    As you have completed the maximum 6 years , please contact CRDP to have further extension of Ph.D. tenture.
                    </Typography>
                </Box>}
                {!data.etpResultStatus &&<Box padding={2} borderBottom={1} borderColor="grey.300">
                    <Typography variant="subtitle1" fontWeight="bold" component="span">
                    ETP Completion :{' '}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" component="span">
                    You should have atleast two ETP recommended including last ETP.
                    </Typography>
                </Box>}
                <Box padding={2}>
                    <Typography variant="subtitle1" fontWeight="bold" component="span">
                    Interface Closed :{' '}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" component="span">
                    Contact CRDP Team For any query.
                    </Typography>
                </Box>
            </Paper>}
        </CardContainer>
    )
}
}
export default Prethesis;