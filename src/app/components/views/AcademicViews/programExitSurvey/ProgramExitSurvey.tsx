"use client"
import { ColumnForFeedbackTable } from "@/app/api/interfaces/academicaffair/interfaces";
import CardContainer from "../Templates/CardContainer"
import FeedbackTable from "../Templates/FeedbackTable";
import { POS, ProgramOutcome, StatusForProgramExitSurvey } from "@/app/api/interfaces/academicaffair/programExitSurvey/interfaces";
import { useEffect, useState } from "react";
import { Button, Stack, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { decryptDataforResponse,encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getProgramExit, getStatusForProgramExitSurvey, saveProgramExitSurvey } from "@/app/actions/academicActions/programExitSurvey";
import Notes from "../Templates/Notes";
import { IconCircleCheck, IconPencil } from "@tabler/icons-react";
import LoadingForAcademicAffair from "../Templates/LoadingForAcademicAffair";
import CompletionPopUp from "../Templates/CompletionPopUp";
const ProgramExitSurvey = () => {
    const router = useRouter();
    const [status,setStatus]=useState<StatusForProgramExitSurvey[]>([]);
    const [outcomes,setOutcomes]=useState<ProgramOutcome[]>([]);
    const [completion,setCompletion]=useState<boolean>(false);
    const { data: session } = useSession();

    const getStatus=async()=>{
    const response = await getStatusForProgramExitSurvey();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    setStatus(parsedData);
    }
    useEffect(()=>{
        getStatus();
    },[]);

    const getData=async()=>{
        const response = await getProgramExit();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setOutcomes(parsedData.sort((a:POS, b:POS) => a.displayOrder - b.displayOrder)
        .map((pos:POS, index:number) => ({
            srNo: index + 1,
            outcomeId: pos.outcomeId,
            outcome: pos.outcome,
            pCode:pos.pCode,
            batchYear: pos.batchYear,
            displayOrder: pos.displayOrder,
            fullyAttained: false,
            somewhatAttained: false,
            cantSay: false,
            lowAttainment: false,
            noAttainment: false
        })));
    }
    useEffect(()=>{    
    if(status.length>0 && status[0].isEligible===2){
    getData();
    }
    },[status]);

    const saveFeedback=async(data:ProgramOutcome[])=>{
        // const body = data.map((item,index)=>{
        //     return {
        //         CourseCode:item.CourseCode,
        //         TermId:item.TermId,
        //         OutcomeId:item.Id,
        //         ResponseRating:item.StronglyDisagree?1:item.Disagree?2:item.ModeratelyAgree?3:item.Agree?4:5,
        //         ResponseRemarks:item.StronglyDisagree?"StronglyDisagree":item.Disagree?"Disagree":item.ModeratelyAgree?"ModeratelyAgree":item.Agree?"Agree":"StronglyAgree"
        //     }
        // })
        try{
        data.forEach(async(item:ProgramOutcome)=>{
        const formfields={routeKey:"academic.SaveExitSurveyFeedback",
                                method:"Post",
                                body:{  SurveyId: status[0].surveyID,
                                        ProgramCode:item.pCode ,
                                        BatchYear: item.batchYear,
                                        OutcomeId: item.outcomeId ,
                                        Response: item.fullyAttained?"Fully Attained":item.somewhatAttained?"Some What Attained":item.cantSay?"Cant Say":item.lowAttainment?"Low Attainment":"No Attainment"
                                    },
                                isFormData:false,
                                isQueryString:false
                            };
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await saveProgramExitSurvey(Data);
        // let apiData = response.ApiData;
        // const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        })
    }
    catch(error){
        
    }
    finally{
        setCompletion(true);
        setTimeout(()=>{
            setCompletion(false);
        },1500);
        router.push("/dashboard");
    }
    };
    const columns:ColumnForFeedbackTable[]=[{name:"srNo",width:"5%"},{name:"outcome",width:"45%"},{name:"fullyAttained",isRadio:true,width:"10%"},{name:"somewhatAttained",isRadio:true,width:"10%"},{name:"cantSay",isRadio:true,width:"10%"},{name:"lowAttainment",isRadio:true,width:"10%"},{name:"noAttainment",isRadio:true,width:"10%"}];
    if(status.length===0){
        <LoadingForAcademicAffair/>
    }
    else{
    return(
        <div>
        {status[0].isEligible===2?
        <CardContainer>
        <Notes icon={<IconPencil/>} title="Important Points" list={["This survey is conducted into two parts, i.e. Part-A: Program Outcomes Attainment & Part-B: Exit Survey Details",
            "Please ensure complete survey is filled in one go as both parts need to be completed together",
            "In case program outcomes are not found, student has to fill Part-B: Exit Survey Details"
        ]} listVariant="subtitle1"/>
        <br/>
        <Typography variant="h6" mb={1}>Part-A: Program Outcomes Attainment</Typography>
        <Typography variant="subtitle1" color="textSecondary" display="flex" alignItems="center" gap="3px">
        Your degree program have following Program Outcomes wherein please mark your responses if you feel you were able to achieve these outcomes 
        </Typography>
        <br/>
        <FeedbackTable tileViewLimit="1065px" columns={columns} data={outcomes} saveFeedback={saveFeedback} radioLabel='Response'/>
        </CardContainer>
        :
        status[0].isEligible===1?
        <div>
        <Notes icon={<IconPencil/>} title="Important Points" list={["This survey is conducted into two parts, i.e. Part-A: Program Outcomes Attainment & Part-B: Exit Survey Details",
            "Please ensure complete survey is filled in one go as both parts need to be completed together",
            "In case program outcomes are not found, student has to fill Part-B: Exit Survey Details"
        ]} listVariant="subtitle1"/>
        <br/>
        <Stack justifyContent="center" direction="row">
            <Button onClick={()=>{}}>Continue to Part B</Button>
        </Stack>
        </div>
        :
        <h5>You are not Eligible</h5>}
        <CompletionPopUp maxWidth={'sm'} open={completion}>
            <div><IconCircleCheck size={200} color='green'/></div>
        </CompletionPopUp>
        </div>
    )
}
}
export default ProgramExitSurvey;