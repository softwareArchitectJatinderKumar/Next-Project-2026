"use client"
import { Avatar, Button, Divider, Grid, Stack, Typography } from "@mui/material";
import CardContainer from "../Templates/CardContainer";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useEffect, useState } from "react";
import { getActivityDetailsForScholarDashboard, getCourseWorkActivityDetailsForScholarDashboard, getGraphActivities, getSupervisorDetailsForScholarDashboard } from "@/app/actions/academicActions/ScholarDashboard";
import { ActivityDetails, CourseWorkDetails, GraphForActivities, SupervisorDetailsForScholarDashboard } from "@/app/api/interfaces/academicaffair/scholarDashboard/interfaces";
import CustomWidthDialog from "../Templates/CustomWidthDialog";
import Guidelines from "./Guidelines";
import GraphForActivitiesComparison from "./GraphForActivitiesComparison";
import TopCard from "./TopCard";
import { useTheme } from "@mui/material/styles";
import { IconChartDots2, IconCheck, IconDoorExit, IconFilePencil, IconFileText, IconLoader, IconProtocol, IconTrendingUp, IconUserStar } from "@tabler/icons-react";
import AcademicRegistrationOfUpcomingActivity from "../academicRegistraionOfUpcomingActivity/AcademicRegistrationOfUpcomingActivity";
import CourseWorkTopCard from "./CourseWorkTopCard";
import CandidacyLetter from "../candidacyLetter/CandidacyLetter";
import MainPage from "../dutyLeave/MainPage";
const ScholarDashboard = () => {
    const [supervisorDetails,setSupervisorDetails]=useState<SupervisorDetailsForScholarDashboard[]>([]);
    const [activityDetails,setActivityDetails]=useState<ActivityDetails[]>([]);
    const [openForCandidacy,setOpenForCandidacy]=useState<boolean>(false);
    const [openForDutyLeave,setOpenForDutyLeave]=useState<boolean>(false);
    const [openForRegisteration,setOpenForRegisteration]=useState<boolean>(false);
    const [openForGuidelines,setOpenForGuidelines]=useState<boolean>(false);
    const [courseWork,setCourseWork]=useState<CourseWorkDetails>({} as CourseWorkDetails);
    const [graph,setGraph]=useState<GraphForActivities>({ActivityName:[],IdealTime:[],ActualTime:[]});
    const { data: session } = useSession();
    const theme = useTheme();
    const error = theme.palette.error.main;
    const errorlight = theme.palette.error.light;
    const info = theme.palette.info.main;
    const infolight = theme.palette.info.light;
    const warning = theme.palette.warning.main;
    const warninglight = theme.palette.warning.light;
    useEffect(()=>{
    const getSupervisorDetails=async()=>{
    // const response = await getSupervisorDetailsForScholarDashboard();
    // const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    // const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    // const parsedData = JSON.parse(decryptedData);
    const response = await getSupervisorDetailsForScholarDashboard();
    if (response.ApiData && response.ApiData.length > 0) {
        setSupervisorDetails(response.ApiData);
    }
    }
    getSupervisorDetails();
    const getActivityDetails=async()=>{
    // const response = await getActivityDetailsForScholarDashboard();
    // const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    // const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    // const parsedData = JSON.parse(decryptedData);
    const response = await getActivityDetailsForScholarDashboard();
    if (response.ApiData && response.ApiData.length > 0) {
        setActivityDetails(response.ApiData);
    }
    }
    getActivityDetails();
    const getCourseWorkActivityDetails=async()=>{
    // const response = await getCourseWorkActivityDetailsForScholarDashboard();
    // const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    // const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    // const parsedData = JSON.parse(decryptedData);
    const response = await getCourseWorkActivityDetailsForScholarDashboard();
    if (response.ApiData && response.ApiData.length > 0) {
        setCourseWork(response.ApiData[0]);
    }
    }
    getCourseWorkActivityDetails();
    const getGraph=async()=>{
    // const response = await getGraphActivities();
    // const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    // const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    // const parsedData = JSON.parse(decryptedData);
    const response = await getGraphActivities();
    if (response.ApiData && response.ApiData.length > 0) {
        setGraph(response.ApiData[0]);
    }
    }
    getGraph();
    },[]);
    return (
        <CardContainer>{supervisorDetails.length>0 && <div>
        <Grid container spacing={3}>
        <Grid size={{xs:12,sm:6,md:3+(supervisorDetails[0].isDutyLeave?0:1),lg:3+(supervisorDetails[0].isDutyLeave?0:1)}}>
            <Button fullWidth variant="contained" color="primary" onClick={() => setOpenForCandidacy(true)}>Candidacy Letter</Button>
        </Grid>
        {supervisorDetails[0].isDutyLeave && <Grid size={{xs:12,sm:6,md:3,lg:3}}>
            <Button fullWidth variant="contained" color="primary" onClick={() => setOpenForDutyLeave(true)}>Duty Leave</Button>
        </Grid>}
        <Grid size={{xs:12,sm:6,md:4,lg:4}}>
            <Button fullWidth variant="contained" color="primary" onClick={() => setOpenForRegisteration(true)}>Register Upcoming Activity</Button>
        </Grid>
        <Grid size={{xs:12,sm:6,md:2+(supervisorDetails[0].isDutyLeave?0:2),lg:2+(supervisorDetails[0].isDutyLeave?0:2)}}>
            <Button fullWidth variant="contained" color="primary" onClick={() => setOpenForGuidelines(true)}>Guidelines</Button>
        </Grid>
        <Grid size={{xs:12,sm:12,md:8,lg:8}}>
        <CardContainer icon={<IconChartDots2 height={25} width={25}/>} margin="-35px" elevation={24} title="Research Scholar progress versus maximum duration of Ph.D. Programme">
          {graph.IdealTime.length>0 && <GraphForActivitiesComparison data={graph}/>}
        </CardContainer>
        </Grid>
        <Grid size={{xs:12,sm:12,md:4,lg:4}}>
        <CardContainer elevation={24} icon={<IconUserStar height={25} width={25}/>} title="Supervisor Details">
            <Stack alignItems="center" spacing={-0.03}>
            <Avatar src="/images/profile/user-1.jpg" sx={{ height: 80, width: 80 }}></Avatar>
            {supervisorDetails[0].SupervisorName && <div>Supervisor Name</div>}
            {supervisorDetails[0].SupervisorName && <h3>{supervisorDetails[0].SupervisorName}</h3>}
            <br/>
            {supervisorDetails[0].SupervisorName && <div>Supervisor Email</div>}
            {supervisorDetails[0].SupervisorEmail && <h3>{supervisorDetails[0].SupervisorEmail}</h3>}
            <br/>
            {supervisorDetails[0].SupervisorName && <div>Supervisor Contact</div>}
            {supervisorDetails[0].SupervisorContact && <h3>{supervisorDetails[0].SupervisorContact}</h3>}
            <br/>
            <Divider style={{ width: '100%' }} />
            <br/>
            {supervisorDetails[0].CoSupervisorName && <div>CoSupervisor Name</div>}
            {supervisorDetails[0].CoSupervisorName && <h3>{supervisorDetails[0].CoSupervisorName}</h3>}
            <br/>
            {supervisorDetails[0].CoSupervisorName && <div>CoSupervisor Email</div>}
            {supervisorDetails[0].CoSupervisorEmail && <h3>{supervisorDetails[0].CoSupervisorEmail}</h3>}
            <br/>
            {supervisorDetails[0].CoSupervisorName && <div>CoSupervisor Contact</div>}
            {supervisorDetails[0].CoSupervisorContact && <h3>{supervisorDetails[0].CoSupervisorContact}</h3>}
            </Stack>
        </CardContainer>
        </Grid>
        <Grid container size={{xs:12,sm:12,md:6,lg:6}}>
            <Typography variant="h3" fontWeight="bold">Activity Details</Typography>    
        </Grid>
        <Grid container size={{xs:12,sm:12,md:6,lg:6}}>
            <Grid size={{xs:12,sm:4,md:4,lg:4}} display="flex" alignItems="center">
            <Avatar sx={{ bgcolor: info,color: infolight,width: 35, height: 35 }} variant="square"><IconCheck size={30}/></Avatar>&nbsp;<span>Completed Activity</span>
            </Grid>
            <Grid size={{xs:12,sm:4,md:4,lg:4}} display="flex" alignItems="center">
            <Avatar sx={{ bgcolor: warning,color: warninglight,width: 35, height: 35 }} variant="square"><IconLoader size={30}/></Avatar>&nbsp;<span>Upcoming Activity</span>
            </Grid>
            <Grid size={{xs:12,sm:4,md:4,lg:4}} display="flex" alignItems="center">
            <Avatar sx={{ bgcolor: error,color: errorlight,width: 35, height: 35 }} variant="square"><IconTrendingUp size={30}/></Avatar>&nbsp;<span>Future Activity</span>
            </Grid>
        </Grid>
        <Grid container spacing={3} size={{xs:12,sm:12,md:12,lg:12}}>
            <Grid size={{xs:12,sm:6,md:4,lg:3}}><CourseWorkTopCard activity={courseWork} openRegisterationDialog={setOpenForRegisteration}/></Grid>
            {
            activityDetails.length>0 && activityDetails.map((activity,index)=>(
                <Grid key={index} size={{xs:12,sm:6,md:4,lg:3}}><TopCard activity={activity} openRegisterationDialog={setOpenForRegisteration}/></Grid>
            ))
            }
        </Grid>
        </Grid></div>}
        <CustomWidthDialog icon={<IconProtocol height={27} width={27}/>} maxWidth={"lg"} open={openForRegisteration} title={"Registeration for Upcoming Activity"} children={<AcademicRegistrationOfUpcomingActivity showSupervisorDetails={false}/>} closeDialog={setOpenForRegisteration}/>
        <CustomWidthDialog icon={<IconFilePencil height={27} width={27}/>} maxWidth={"lg"} open={openForGuidelines} title={"Guidelines"} children={<Guidelines/>} closeDialog={setOpenForGuidelines}/>
        <CustomWidthDialog icon={<IconFileText width={27} height={27} />} maxWidth={"lg"} open={openForCandidacy} title={"Candidacy Letter"} children={<CandidacyLetter/>} closeDialog={setOpenForCandidacy}/>
        <CustomWidthDialog icon={<IconDoorExit width={27} height={27} />} maxWidth={"lg"} open={openForDutyLeave} title={"Duty Leave"} children={<MainPage showSupervisor={false}/>} closeDialog={setOpenForDutyLeave}/>
        </CardContainer>
    )
}
export default ScholarDashboard;