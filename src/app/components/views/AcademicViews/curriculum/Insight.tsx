"use client"
import CardContainer from "../Templates/CardContainer";
import Grid from "@mui/material/Grid";
import PieAndDonutChart from "../Templates/PieAndDonutChart";
import TableComponent from "../Templates/TableComponent";
import { AcademicTask, BloomLevelDistribution, Books, Course, CourseDetails, CourseOutcome, CourseWeightage } from "@/app/api/interfaces/academicaffair/curriculum/interfaces";
import { Avatar,Button,Chip,Stack,Tooltip,Typography,Zoom } from "@mui/material";
import Steppers from "../Templates/Steppers";
import NestedCollapsibleList from "../Templates/NestedCollapsibleList";
import { IconFileDownload,IconChartPie,IconChartBar,IconEdit,IconBook } from '@tabler/icons-react';
import { useEffect, useState } from "react";
import { getAcademicTasks, getBloomLevelDistribution, getBooks, getCourseDetails, getCourseOutcomes, GetDownloadSyllabusAction, getWeightage } from "@/app/actions/academicActions/Curriculum";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
interface Props{ course:Course; }
interface AcademicTaskProps{ unStructured:AcademicTask; }
const AcademicTaskObjectiveDetails:React.FC<AcademicTaskProps>=({unStructured})=>{
    return (<Stack direction="column" spacing={2}>
        <Typography variant="h6" mb={1}>Objective:</Typography>
        <Typography variant="subtitle1" color="textSecondary"sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.objective}
        </Typography>
        <Typography variant="h6" mb={1}>Details:</Typography>
        <Typography variant="subtitle1" color="textSecondary" sx={{textAlign:'left',width:'auto',flexGrow:1}}>
          {unStructured.aTDetails}
        </Typography>
        <Typography variant="h6" mb={1}>Course Outcomes:</Typography>
        <Typography variant="subtitle1" color="textSecondary" sx={{textAlign:'left',width:'auto',flexGrow:1}}>
        <Stack direction="row" spacing={1} alignItems="left" sx={{flexWrap:"wrap"}}>
          {unStructured.coMapping.split(",").map((item,index)=>{
            return <Chip size="small" key={item} variant="outlined" label={item} color="primary"/>
          })}
        </Stack></Typography>
    </Stack>
    )
}

const Insight:React.FC<Props>=({course})=>{
  const [weightage,setWeightage]=useState<CourseWeightage[]>([]);
  const [bloomLevelDistribution,setBloomLevelDistribution]=useState<BloomLevelDistribution[]>([]);
  const [courseDetails,setCourseDetails]=useState<CourseDetails>();
  const [outcomes,setOutcomes]=useState<CourseOutcome[]>([]);
  const [academicTasks,setAcademicTasks]=useState<AcademicTask[]>([]);
  const [books,setBooks]=useState<Books[]>([]);
  const [downloads,setDownloads]=useState<number>(0);
  const { data: session } = useSession();
  useEffect(()=>{
    const getWeightageData=async()=>{
    const formfields = {
                            routeKey:"academic.CourseWeightageGraph",
                            method:"Post",
                            body:{ CourseCode: course.courseCode,TermId:course.termId },
                            isFormData:false,
                            isQueryString:false
                        };
    let splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response = await getWeightage(Data);
    let apiData = response.ApiData;
    const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
    setWeightage(JSON.parse(decryptedData));
    }
    getWeightageData();
    const getBloomData=async()=>{
    const formfields = {
                            routeKey:"academic.BloomLevelDistribution",
                            method:"Post",
                            body:{ CourseCode: course.courseCode,TermId:course.termId },
                            isFormData:false,
                            isQueryString:false
                        };
    let splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response = await getBloomLevelDistribution(Data);
    let apiData = response.ApiData;
    const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
    setBloomLevelDistribution(JSON.parse(decryptedData));
    }
    getBloomData();
    const getCourseDetailsData=async()=>{
    const formfields = {
                            routeKey:"academic.GetCourseDetails",
                            method:"Post",
                            body:{ CourseCode: course.courseCode,TermId:course.termId },
                            isFormData:false,
                            isQueryString:false
                        };
    let splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response = await getCourseDetails(Data);
    let apiData = response.ApiData;
    const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
    setCourseDetails(JSON.parse(decryptedData)[0]);
    }
    getCourseDetailsData();
    const getCourseOutcomesData=async()=>{
    const formfields = {
                            routeKey:"academic.GetCourseOutcomes",
                            method:"Post",
                            body:{ CourseCode: course.courseCode,TermId:course.termId },
                            isFormData:false,
                            isQueryString:false
                        };
    let splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response = await getCourseOutcomes(Data);
    let apiData = response.ApiData;
    const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
    setOutcomes(JSON.parse(decryptedData));
    }
    getCourseOutcomesData();
    const getAcademicTasksData=async()=>{
    const formfields = {
                            routeKey:"academic.IPAcademicTask",
                            method:"Post",
                            body:{ CourseCode: course.courseCode,TermId:course.termId },
                            isFormData:false,
                            isQueryString:false
                        };
    let splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response = await getAcademicTasks(Data);
    let apiData = response.ApiData;
    const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
    setAcademicTasks(JSON.parse(decryptedData));
    }
    getAcademicTasksData();
    const getBooksData=async()=>{
    const formfields = {
                            routeKey:"academic.CourseAcademicBooks",
                            method:"Post",
                            body:{ CourseCode: course.courseCode,TermId:course.termId },
                            isFormData:false,
                            isQueryString:false
                        };
    let splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(formfields);
    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response = await getBooks(Data);
    let apiData = response.ApiData;
    const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
    setBooks(JSON.parse(decryptedData));
    }
    getBooksData();
  },[]);
  useEffect(()=>{
    if(courseDetails){
    setDownloads([courseDetails?.syllabus,courseDetails?.lessonPlan,courseDetails?.labManual].filter(Boolean).length);}
  },[courseDetails]);
  const downloadSyllabus=async()=>{
  try {
    const reportRequest = {
        format: "PDF",
        reportName: "ums/rdlCourseSyllabusNew",
        parameters: [
            { name: "TermId", value: "24251" },
            { name: "CourseCode", value: "CSE101" }
        ]
    };
    let splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const credentialsJson = JSON.stringify(reportRequest);
    const { Data } = encryptData(credentialsJson, splitValue[1]);
    const response = await GetDownloadSyllabusAction(Data);
    console.log(response)
    if (!response) {
        throw new Error("No response received from the server");
      }

      if (response.status !== "success" || !response.ApiData) {
        throw new Error(response.message || "Failed to generate PDF document");
      }
      // 5. Debug received data
      console.log("Received base64 data length:", response.ApiData.length);
      console.log("First 10 chars:", response.ApiData.substring(0, 10));
      // 6. Convert and validate PDF
      const binaryString = atob(response.ApiData);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      // Check PDF magic number (%PDF)
      if (bytes.length < 4 ||
        bytes[0] !== 0x25 || // %
        bytes[1] !== 0x50 || // P
        bytes[2] !== 0x44 || // D
        bytes[3] !== 0x46) { // F
        console.error("Invalid PDF header bytes:", bytes.slice(0, 4));
        throw new Error("Downloaded file is not a valid PDF document");
      }
      // 7. Create and trigger download
      const blob = new Blob([bytes], { type: "application/pdf" });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `${course.courseCode}_${new Date().toISOString().slice(0, 10)}.pdf`;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      // 8. Cleanup resources
      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(downloadUrl);
      }, 100);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to download certificate";
    }
  }
return(
    <Grid container spacing={3}>
    <Grid size={{xs:12,sm:12,md:5.3,lg:5.5}}>
    <CardContainer icon={<IconChartPie width={30}/>} title="Course Weightage">
    <PieAndDonutChart labels={weightage.map((item)=>{
      return item.component;
    })} data={weightage.map((item)=>{
      return item.weightage;
    })} width={"85%"} radius={150} labelled={false} legend={true}/>
    </CardContainer>
    </Grid>
    <Grid size={{xs:12,sm:12,md:1.4,lg:1}}>
    <CardContainer>
    <Stack direction={{ xs: 'row', sm: 'row', md: 'column', lg: "column" }} alignItems="center" justifyContent="space-between" spacing={{ xs: 2, sm: 2, md: 1.5, lg: 2 }}>
    <Tooltip slots={{ transition: Zoom }} title="Lecture" arrow placement="left"><Avatar sx={{bgcolor:"primary.main"}}>L:{courseDetails?.lecture}</Avatar></Tooltip>
    <Tooltip slots={{ transition: Zoom }} title="Tutorial" arrow placement="right"><Avatar sx={{bgcolor:"primary.main"}}>T:{courseDetails?.tutorial}</Avatar></Tooltip>
    <Tooltip slots={{ transition: Zoom }} title="Practical" arrow placement="left"><Avatar sx={{bgcolor:"primary.main"}}>P:{courseDetails?.practical}</Avatar></Tooltip>
    <Tooltip slots={{ transition: Zoom }} title="Credit" arrow placement="right"><Avatar sx={{bgcolor:"primary.main",fontSize:18}}>Cr:{courseDetails?.credits}</Avatar></Tooltip>
    </Stack>
    </CardContainer>
    </Grid>
    <Grid size={{xs:12,sm:12,md:5.3,lg:5.5}}>
    <CardContainer icon={<IconChartBar width={30}/>} title="Revised Bloom Level Distribution">
    <PieAndDonutChart labels={bloomLevelDistribution.map((item)=>{
      return item.bloomLevel;
    })} data={bloomLevelDistribution.map((item)=>{
      return item.percentage;
    })} width={"85%"} radius={150} labelled={false} legend={true}/>
    </CardContainer>
    </Grid>
    <Grid size={{xs:12,sm:12,md:5,lg:6}}>
    <Typography variant="h6">{courseDetails?.examCategory}</Typography>
    </Grid>
    <Grid size={{xs:12,sm:12,md:7,lg:6}}>
      <Grid container spacing={1} alignItems="center" justifyContent="space-between">
        {courseDetails?.syllabus && <Grid size={{xs:12,sm:12/(downloads),md:12/(downloads),lg:12/(downloads)}}><Button startIcon={<IconFileDownload width={18}/>} fullWidth variant="contained" onClick={downloadSyllabus}>Syllabus</Button></Grid>}
        {courseDetails?.lessonPlan && <Grid size={{xs:12,sm:12/(downloads),md:12/(downloads),lg:12/(downloads)}}><Button startIcon={<IconFileDownload width={18}/>} fullWidth variant="contained">Lesson Plan</Button></Grid>}
        {courseDetails?.labManual && <Grid size={{xs:12,sm:12/(downloads),md:12/(downloads),lg:12/(downloads)}}><Button startIcon={<IconFileDownload width={18}/>} fullWidth variant="contained">Lab Manual</Button></Grid>}
      </Grid>
    </Grid>
    <Grid size={{xs:12,sm:12,md:12,lg:12}}>
    <CardContainer>
    {outcomes.length > 0 && <TableComponent tileViewLimit={"700px"} columns={[{name:"courseOutcome",width:"74%"},{name:"unitMapping",width:"13%"},{name:"bloomLevelMapping",width:"13%",componentTitle:"Bloom Levels Taxonomy",component:<Steppers active={5} steps={["Remember","Understand","Apply","Analyze","Evaluate","Create"]} iconArray={[...Array(6)].map((_, i) => <h2>L{i + 1}</h2>)}/>}]} data={outcomes}/>}
    </CardContainer>
    </Grid>
    <Grid size={{xs:12,sm:12,md:12,lg:12}}>
    <CardContainer icon={<IconEdit width={30}/>} title={`List of Academic Tasks | CA Category : ${courseDetails?.caCategory}`}>
    {academicTasks.length > 0 && <TableComponent tileViewLimit={"1009px"} RowExpandComponent={AcademicTaskObjectiveDetails} columns={[{name:"academicTask",width:"30%"},{name:"nature",width:"10%"},{name:"weightage",width:"10%"},{name:"mode",width:"10%"},{name:"marks",width:"10%"},{name:"allotmentSubmission",width:"20%"},{name:"isCompulsory",width:"10%",contentType:"yes/no"}]} data={academicTasks}/>}
    </CardContainer>
    </Grid>
    <Grid size={{xs:12,sm:12,md:12,lg:12}}>
    <CardContainer icon={<IconBook width={30}/>} title="Academic Books">
    <NestedCollapsibleList listItems={books.map((book)=>{
      return {heading:book.bookType+" : "+book.bookDetails}
    })}/>
    </CardContainer>
    </Grid>
    </Grid>
)}
export default Insight;