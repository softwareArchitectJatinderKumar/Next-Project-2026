'use client'
import { useEffect, useState } from "react";
import CardContainer from "../Templates/CardContainer";
import { useSession } from "next-auth/react";
import { decryptDataforResponse,encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getAlumniStatus, getProgramOutcomesForAlumni, getSavedAlumniFeedback, saveAlumniFeedback } from "@/app/actions/academicActions/AlumniFeedback";
import { AlumniFeedbackData, AlumniResponse, AlumniStatus } from "@/app/api/interfaces/academicaffair/alumniFeedback/interfaces";
import FeedbackTableForAlumniFeedback from "./Templates/FeedbackTableForAlumniFeedback";
import { Typography } from "@mui/material";
import TableForAlumniFeedback from "./Templates/TableForAlumniFeedback";
import CompletionPopUp from "../Templates/CompletionPopUp";
import { IconCircleCheck } from "@tabler/icons-react";
const AlumniFeedback = () => {
    const [status,setStatus]=useState<AlumniStatus>({} as AlumniStatus);
    const [outcomes,setOutcomes]=useState<AlumniFeedbackData[]>([]);
    const [completion,setCompletion]=useState<boolean>(false);
    const [saved,setSaved]=useState<AlumniResponse[]>([]);
    const { data: session } = useSession();
    const getStatus=async()=>{
    if(!session?.user.token)
      {
        throw new Error("Token is undefined");
      }
      else{
    const response = await getAlumniStatus();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    setStatus(parsedData[0]);
      }
    }
    
    useEffect(()=>{
        if(session?.user.token){
            getStatus();
        }
    },[session]);
    useEffect(()=>{
        if(status.studentStatus===1){
            const getPo=async()=>{
            const response = await getProgramOutcomesForAlumni();
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            setOutcomes(
                parsedData.map((item:AlumniFeedbackData,index:number)=>{
                    return {
                        srNo:index+1,
                        poNumber:item.poNumber,
                        heading:item.heading,
                        pOutcome:item.pOutcome,
                        outcomeId:item.outcomeId,
                        officialCode:item.officialCode,
                        batchYear:item.batchYear,
                        StronglyDisagree:false,
                        Disagree:false,
                        ModeratelyAgree:false,
                        Agree:false,
                        StronglyAgree:false,
                    }
                })
            )
            }
            getPo();
        }
        else if(status.studentStatus===2){
            const getSaved=async()=>{
            const response = await getSavedAlumniFeedback();
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
            const parsedData = JSON.parse(decryptedData);
            setSaved(parsedData);
            }
            getSaved();
        }
    },[status]);
    const saveFeedback=async(items:AlumniFeedbackData[])=>{
        const body = items.map((item,index)=>{
            return {
                OfficialCode:item.officialCode,
                PBatch:item.batchYear,
                OutcomeId:item.outcomeId,
                ResponseRating:item.StronglyDisagree?1:item.Disagree?2:item.ModeratelyAgree?3:item.Agree?4:5,
                ResponseRemarks:item.StronglyDisagree?"Strongly Disagree":item.Disagree?"Disagree":item.ModeratelyAgree?"Moderately Agree":item.Agree?"Agree":"Strongly Agree",
                RegNo:"11804850"
            }
        })
        const formfields={routeKey:"academic.SaveAlumniFeedback",
                                method:"Post",
                                body:body,
                                isFormData:false,
                                isQueryString:false
                            };
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await saveAlumniFeedback(Data);
        let apiData = response.ApiData;
        const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
        setCompletion(true);
        setTimeout(()=>{
            setCompletion(false);
        },1500);
    }
return (
    <CardContainer>
        {status.studentStatus===0 && <Typography color="primary">You are not eligible to fill this feedback as your program has not been completed yet.</Typography>}
        {status.studentStatus===1 && <div><h4>This feedback form is intended to collect information relating to your satisfaction towards the achievement of Program Outcomes and Program Specific Outcomes. The information provided by you will be kept confidential and will be used as important feedback for quality improvement of the programme.</h4>
        <br/>
        <FeedbackTableForAlumniFeedback tileViewLimit={"600px"} data={outcomes} saveFeedback={saveFeedback}/></div>} 
        {status.studentStatus===2 && <TableForAlumniFeedback data={saved}/>}   
        <CompletionPopUp maxWidth={'sm'} open={completion}>
            <div><IconCircleCheck size={200} color='green'/></div>
        </CompletionPopUp>
    </CardContainer>
)
}
export default AlumniFeedback;
