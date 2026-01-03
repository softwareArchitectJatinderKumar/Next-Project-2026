"use client"
import CardContainer from "../Templates/CardContainer";
import { Button, FormControl,Grid,InputLabel,MenuItem,Select } from '@mui/material';
import { useEffect,useState } from 'react';
import FeedbackTable from '../Templates/FeedbackTable';
import { ColumnForFeedbackTable } from '@/app/api/interfaces/academicaffair/interfaces';
import { CourseForCourseOutcomeFeedback, CourseOutcomeFeedbackData, CourseOutcomes, CourseOutcomeSavedFeedback, SurveyStatus } from "@/app/api/interfaces/academicaffair/courseOutcomeFeedback/interfaces";
import { getCourseOutcomes, getCoursesForCourseOutcomeFeedback, getSavedFeedback, getSurveyStatus, saveFeedback } from '@/app/actions/academicActions/CourseOutcomeFeedback';
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import TableComponent from "../Templates/TableComponent";
import { IconCircleNumber1, IconCircleNumber2, IconCircleNumber3, IconCircleNumber4, IconCircleNumber5 } from "@tabler/icons-react";
const CourseOutcomeFeedback = () => {
    const [courses,setCourses]=useState<CourseForCourseOutcomeFeedback[]>([]);
    const [selectedCourse,setSelectedCourse]=useState<CourseForCourseOutcomeFeedback>({} as CourseForCourseOutcomeFeedback);
    const [courseOutcomes,setCourseOutcomes]=useState<CourseOutcomeFeedbackData[]>([]);
    const [savedFeedback,setSavedFeedback]=useState<CourseOutcomeSavedFeedback[]>([]);
    const [surveyStatus,setSurveyStatus]=useState<SurveyStatus[]>([]);
    const { data: session } = useSession();
    useEffect(()=>{
        const getData=async()=>{
            if(session?.user.token){
                const response = await getCoursesForCourseOutcomeFeedback();
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setCourses(parsedData);
            }
            else{
                throw new Error("Token is undefined");
            }
        }
        const surveyStatus=async()=>{
            if(session?.user.token){
                const response = await getSurveyStatus();
                const splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
                const parsedData = JSON.parse(decryptedData);
                setSurveyStatus(parsedData);
            }
            else{
                throw new Error("Token is undefined");
            }
        }
        if(session?.user.token){
            getData();
            surveyStatus();
        }
    },[session]);
    useEffect(()=>{
        if(courses.length>0){
        setSelectedCourse(courses[0]);
        }
    },[courses]);
    useEffect(()=>{
        const getSavedFeedbackData=async()=>{
            try{
                const formfields = {routeKey:"academic.BindSavedFeedback",
                                    method:"Post",
                                    body:{ CourseCode: selectedCourse.courseCode,TermID:selectedCourse.term},
                                    isFormData:false,
                                    isQueryString:false
                                };
                let splitValue = String(session?.user?.token).split("NEXT2121ANG");
                const credentialsJson = JSON.stringify(formfields);
                const { Data } = encryptData(credentialsJson, splitValue[1]);
                const response = await getSavedFeedback(Data);
                let apiData = response.ApiData;
                const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
                setSavedFeedback(JSON.parse(decryptedData));}
            catch(error:unknown){
                setSavedFeedback([]);
            }
        }
    if(courses.length>0){
        getSavedFeedbackData();
    } 
    },[selectedCourse]);
useEffect(()=>{
    const getCourseOutcomesData=async()=>{
            const formfields = {routeKey:"academic.BindCourseOutcomes",
                                method:"Post",
                                body:{ CourseCode: selectedCourse.courseCode,TermID:selectedCourse.term},
                                isFormData:false,
                                isQueryString:false
                            };
            let splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const credentialsJson = JSON.stringify(formfields);
            const { Data } = encryptData(credentialsJson, splitValue[1]);
            const response = await getCourseOutcomes(Data);
            let apiData = response.ApiData;
            const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
            setCourseOutcomes(JSON.parse(decryptedData).map((item:CourseOutcomes,index: number)=>{
                return {
                    id:item.id,
                    courseCode:item.courseCode,
                    courseOutcome:item.courseOutcome,
                    courseOutcomeDetail:item.courseOutcomeDetail,
                    termId:item.termId,
                    stronglyDisagree:false,
                    disagree:false,
                    moderatelyAgree:false,
                    agree:false,
                    stronglyAgree:false,
                }
            }));}
    if(savedFeedback.length===0 && courses.length>0){
    getCourseOutcomesData();  } 
},[savedFeedback]);
    const columns:ColumnForFeedbackTable[]=[{name:"courseOutcome",width:"10%"},{name:"courseOutcomeDetail",width:"40%"},{name:"stronglyDisagree",isRadio:true,width:"10%"},{name:"disagree",isRadio:true},{name:"moderatelyAgree",isRadio:true,width:"10%"},{name:"agree",isRadio:true},{name:"stronglyAgree",isRadio:true,width:"10%"}];
    const handleSaveFeedback=async (data:CourseOutcomeFeedbackData[])=>{
        const body = data.map((item,index)=>{
            return {
                CourseCode:item.courseCode,
                TermId:item.termId,
                OutcomeId:item.id,
                ResponseRating:item.stronglyDisagree?1:item.disagree?2:item.moderatelyAgree?3:item.agree?4:5,
                ResponseRemarks:item.stronglyDisagree?"Strongly Disagree":item.disagree?"Disagree":item.moderatelyAgree?"Moderately Agree":item.agree?"Agree":"Strongly Agree"
            }
        })
        const formfields={routeKey:"academic.SaveFeedback",
                                method:"Post",
                                body:body,
                                isFormData:false,
                                isQueryString:false
                            };
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await saveFeedback(Data);
        let apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        alert("Feedback Saved Successfully");
        window.location.reload();
    };
    const handleSurveyStatus=()=>{

    }
    return (
        <CardContainer>
        {surveyStatus.length>0 && surveyStatus[0].registeredCount===surveyStatus[0].feedbackCount && <div><Button fullWidth variant="contained" onClick={handleSurveyStatus}>
            Button Name
        </Button>
        </div>}<br/>
        <Grid container spacing={1}>
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
            <IconCircleNumber1 color="red" />
            <span style={{ marginLeft: '8px' }}>Strongly Disagree</span>
            </div>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
            <IconCircleNumber2 color="darkred" />
            <span style={{ marginLeft: '8px' }}>Disagree</span>
            </div>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
            <IconCircleNumber3 color="orange" />
            <span style={{ marginLeft: '8px' }}>Moderately Agree</span>
            </div>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
            <IconCircleNumber4 color="lightgreen" />
            <span style={{ marginLeft: '8px' }}>Agree</span>
            </div>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 2.4 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
            <IconCircleNumber5 color="darkgreen" />
            <span style={{ marginLeft: '8px' }}>Strongly Agree</span>
            </div>
        </Grid>
        </Grid>
        <br/>
        <FormControl fullWidth>
        <InputLabel id="course-selection" sx={{color: 'grey'}}>Course</InputLabel>
        {selectedCourse.course && <Select size="medium" fullWidth name="course" labelId="course-selection" value={JSON.stringify(selectedCourse)} label="Course" onChange={(e)=>{setSelectedCourse(JSON.parse(e.target.value));}}>
        {courses.map((course,index)=>{
        return <MenuItem key={index} value={JSON.stringify(course)}>{`${course.course}`}</MenuItem>})}
        </Select>}
        </FormControl>
        {savedFeedback.length>0 && <div><br/><TableComponent columns={[{name:"courseOutcome",width:"10%"},{name:"courseOutcomeDetail",width:"40%"},{name:"responseRating",width:"10%"},{name:"responseRemarks",width:"40%",}]} data={savedFeedback}/></div>}
        {savedFeedback.length===0 && courseOutcomes.length>0 &&<div><br/><FeedbackTable tileViewLimit='1030px' columns={columns} data={courseOutcomes} saveFeedback={handleSaveFeedback} radioLabel='Level of Statisfaction on Course Outcome Achievement'/></div>}
        </CardContainer>
    )
}
export default CourseOutcomeFeedback;