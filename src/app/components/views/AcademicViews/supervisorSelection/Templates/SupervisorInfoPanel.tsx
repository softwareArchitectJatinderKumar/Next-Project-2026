'use client'
import { BooksDetails, ChapterDetails, ConferenceDetails, CopyRightDetails, FundedProjectDetails, PatentDetails, ResearchPaperDetails, Supervisor, SupervisorBioStatement, SupervisorInfo, SupervisorQualification } from "@/app/api/interfaces/academicaffair/supervisorSelection/interfaces";
import { useEffect, useState } from "react";
import { Avatar, Box, Button, Grid, Typography } from "@mui/material";
import CardContainer from "../../Templates/CardContainer";
import TableComponent from "../../Templates/TableComponent";
import { Column } from "@/app/api/interfaces/academicaffair/interfaces";
import CollapsibleComponent from "../../Templates/CollapsibleComponent";
import { IconCertificate, IconPencilSearch,IconBooks, IconBookmark, IconFileCertificate, IconUsersGroup, IconCopyright, IconMicroscope } from "@tabler/icons-react";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getSupervisorBioStatement, getSupervisorBooks, getSupervisorChapters, getSupervisorConference, getSupervisorCopyRights, getSupervisorFundedProjects, getSupervisorInfo, getSupervisorPatents, getSupervisorQualifications, getSupervisorResearchPapers } from "@/app/actions/academicActions/SupervisorSelection";
interface Props{
    supervisor:Supervisor;
    openBookSlotDialog:(decision:boolean)=>void; handleSelectedSupervisor:(supervisor:Supervisor)=>void;
}
const SupervisorInfoPanel:React.FC<Props>=({supervisor,openBookSlotDialog,handleSelectedSupervisor})=>{
    const [supervisorInfo,setSupervisorInfo]=useState<SupervisorInfo>();
    const [qualifications,setQualifications]=useState<SupervisorQualification[]>([]);
    const [supervisorBio,setSupervisorBio]=useState<SupervisorBioStatement>();
    const [supervisorResearchPapers,setSupervisorResearchPapers]=useState<ResearchPaperDetails[]>([]);
    const [supervisorConference,setSupervisorConfefrence]=useState<ConferenceDetails[]>([]);
    const [supervisorBooks,setSupervisorBooks]=useState<BooksDetails[]>([]);
    const [supervisorChapters,setSupervisorChapters]=useState<ChapterDetails[]>([]);
    const [supervisorPatents,setSupervisorPatents]=useState<PatentDetails[]>([]);
    const [supervisorCopyRights,setSupervisorCopyRights]=useState<CopyRightDetails[]>([]);
    const [supervisorFundedProjects,setSupervisorFundedProjects]=useState<FundedProjectDetails[]>([]);
    const { data: session } = useSession();
    useEffect(()=>{
        const getSupervisorData=async()=>{
                const formfields = { Emp:supervisor.UId };
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSupervisorInfo(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setSupervisorInfo(parsedData[0]);
            }
        getSupervisorData();
        const getQualifications=async()=>{
                const formfields = { Emp:supervisor.UId };
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSupervisorQualifications(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setQualifications(parsedData);
            }
        getQualifications();
        const getBioStatement=async()=>{
                const formfields = { Emp:supervisor.UId };
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSupervisorBioStatement(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setSupervisorBio(parsedData[0]);
            }
        getBioStatement();
        const getResearchPapers=async()=>{
                const formfields = { Emp:supervisor.UId };
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSupervisorResearchPapers(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setSupervisorResearchPapers(parsedData);
            }
        getResearchPapers();
        const getConference=async()=>{
                const formfields = { Emp:supervisor.UId };
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSupervisorConference(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setSupervisorConfefrence(parsedData);
            }
        getConference();
        const getBooks=async()=>{
                const formfields = { Emp:supervisor.UId };
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSupervisorBooks(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setSupervisorBooks(parsedData);
            }
        getBooks();
        const getChapters=async()=>{
                const formfields = { Emp:supervisor.UId };
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSupervisorChapters(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setSupervisorChapters(parsedData);
            }
        getChapters();
        const getPatents=async()=>{
                const formfields = { Emp:supervisor.UId };
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSupervisorPatents(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setSupervisorPatents(parsedData);
            }
        getPatents();
        const getCopyRights=async()=>{
                const formfields = { Emp:supervisor.UId };
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSupervisorCopyRights(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setSupervisorCopyRights(parsedData);
            }
        getCopyRights();
        const getFundedProjects=async()=>{
                const formfields = { Emp:supervisor.UId };
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSupervisorFundedProjects(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setSupervisorFundedProjects(parsedData);
            }
        getFundedProjects();
    },[]);
    const columnsForQualification:Column[]=[{name:"Degree",width:"20%"},{name:"CollegeName",width:"40%"},{name:"UniversityName",width:"40%"}];
    const columnsForResearch:Column[]=[{name:"PaperTitle",width:"20%"},{name:"NameofJournal",width:"20%"},{name:"Indexedin",width:"10%"},{name:"Role",width:"10%"},{name:"SjrFactor",width:"10%"},{name:"ImpactFactor",width:"10%"},{name:"VolumeNo",width:"10%"},{name:"PageNo",width:"10%"},{name:"Year",width:"10%"}];
    const columnsForConference:Column[]=[{name:"Id",width:"10%"},{name:"PaperTitle",width:"20%"},{name:"ConferenceNameJournalName",width:"20%"},{name:"Role",width:"20%"},{name:"VolumeNo",width:"10%"},{name:"PageNo",width:"10%"},{name:"Year",width:"10%"}];
    const columnsForBooks:Column[]=[{name:"BookTitle",width:"30%"},{name:"LevelOfPublication",width:"20%"},{name:"PublisherName",width:"20%"},{name:"Role",width:"20%"},{name:"Year",width:"10%"}];
    const columnsForChapters:Column[]=[{name:"BookTitle",width:"20%"},{name:"NameofChapter",width:"20%"},{name:"LevelofPublication",width:"20%"},{name:"PublisherName",width:"20%"},{name:"Role",width:"10%"},{name:"Year",width:"10%"}];
    const columnsForPatents:Column[]=[{name:"PatentTitle",width:"30%"},{name:"PatentApplicationNumber",width:"20%"},{name:"PatentLevel",width:"20%"},{name:"Year",width:"10%"},{name:"NameOfInventors",width:"20%"}];
    const columnsForCopyRights:Column[]=[{name:"Title",width:"40%"},{name:"ApplicationNo",width:"50%"},{name:"Year",width:"10%"}];
    const columnsForFundedProjects:Column[]=[{name:"Title_of_Research_Project",width:"20%"},{name:"Name_Of_Funding_Agency",width:"20%"},{name:"ProjectAmount",width:"30%"},{name:"No_of_Investors",width:"5%"},{name:"Role",width:"15%"},{name:"Year",width:"10%"}];    
return(<Grid container>
        <Grid size={{xs:12,sm:12,md:12,lg:12}}>
        <CardContainer title={supervisor.EmployeeName}>
            <Grid container spacing={3} alignItems="center" justifyContent="space-between">
            <Grid size={{xs:12,sm:6,md:2,lg:2}}>
                <img src={`data:image/jpeg;base64,${supervisor.Picture}`} style={{height: 80, width: 80, display: "flex",margin: "auto",borderRadius:"50%",justifyContent:"center",alignItems:"center"}}/>
                {/* <Avatar src={`data:image/jpeg;base64,${supervisor.Picture}`} sx={{ height: 80, width: 80 }}></Avatar> */}
            </Grid>
            <Grid size={{xs:12,sm:6,md:4,lg:4}}>
                <Typography variant="subtitle1" color="textSecondary" display="flex" alignItems="center" gap="3px">Sitting Place :{supervisorInfo?.SittingPlace}</Typography>                              
                <Typography variant="subtitle1" color="textSecondary" display="flex" alignItems="center" gap="3px">Domain : {supervisor.Discipline}</Typography> 
            </Grid> 
            <Grid size={{xs:12,sm:6,md:3,lg:3}}>   
                {supervisor.Check==="0"?<Button fullWidth variant="outlined" color="primary" onClick={()=>{handleSelectedSupervisor(supervisor); openBookSlotDialog(true);}}>Book Slot</Button>:<h5>{supervisor.SlotDate}</h5>}
            </Grid> 
            <Grid size={{xs:12,sm:6,md:3,lg:3}}>   
                <Button fullWidth variant="outlined" color="primary" onClick={()=>{window.open(supervisorBio?.ScopusProfileUrl,'_blank');}}>Scopus Preview</Button>
            </Grid>
            <Grid size={{xs:12,sm:12,md:12,lg:12}}>  
            <Typography textAlign="justify">
                <Box component="span" fontWeight="bold" fontSize="1rem">
                    Specialization:&nbsp;
                </Box>
                {supervisorInfo?.AreaOfSpecialization}
            </Typography>            
            </Grid>                
            </Grid>
        </CardContainer>
        </Grid>
        <Grid size={12}>
        <br/>
        {supervisorBio?.BioStatement &&<CardContainer title="Bio Statement">
        <Typography textAlign="justify">
            {supervisorBio.BioStatement}
        </Typography>
        </CardContainer>}
        <br/>
        {qualifications.length>0 &&<CollapsibleComponent Name="Qualifications" icon={<IconCertificate width={25} height={25}/>}>
            <TableComponent columns={columnsForQualification} data={qualifications} tileViewLimit="750px"/>
        </CollapsibleComponent>}
        {supervisorResearchPapers.length>0 &&<CollapsibleComponent Name="Research Papers' Details" icon={<IconPencilSearch width={25} height={25}/>}>
            <TableComponent columns={columnsForResearch} data={supervisorResearchPapers} tileViewLimit="1250px"/>
        </CollapsibleComponent>}
        {supervisorConference.length>0 &&<CollapsibleComponent Name="Conference Details" icon={<IconUsersGroup width={25} height={25}/>}>
            <TableComponent columns={columnsForConference} data={supervisorConference} tileViewLimit="1250px"/>
        </CollapsibleComponent>}
        {supervisorBooks.length>0 &&<CollapsibleComponent Name="Books' Details" icon={<IconBooks width={25} height={25}/>}>
            <TableComponent columns={columnsForBooks} data={supervisorBooks} tileViewLimit="1250px"/>
        </CollapsibleComponent>}
        {supervisorChapters.length>0 &&<CollapsibleComponent Name="Chapters' Details" icon={<IconBookmark width={25} height={25}/>}>
            <TableComponent columns={columnsForChapters} data={supervisorChapters} tileViewLimit="1250px"/>
        </CollapsibleComponent>}
        {supervisorPatents.length>0 &&<CollapsibleComponent Name="Patents' Details" icon={<IconFileCertificate width={25} height={25}/>}>
            <TableComponent columns={columnsForPatents} data={supervisorPatents} tileViewLimit="1250px"/>
        </CollapsibleComponent>}
        {supervisorCopyRights.length>0 &&<CollapsibleComponent Name="Copy Rights' Details" icon={<IconCopyright width={25} height={25}/>}>
            <TableComponent columns={columnsForCopyRights} data={supervisorCopyRights} tileViewLimit="1250px"/>
        </CollapsibleComponent>}
        {supervisorFundedProjects.length>0 &&<CollapsibleComponent Name="Funded Projects' Details" icon={<IconMicroscope width={25} height={25}/>}>
            <TableComponent columns={columnsForFundedProjects} data={supervisorFundedProjects} tileViewLimit="1250px"/>
        </CollapsibleComponent>}
        </Grid>
        </Grid>
    )
}
export default SupervisorInfoPanel;