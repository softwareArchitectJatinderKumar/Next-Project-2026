"use client"
import { AppliedDutyLeave } from "@/app/api/interfaces/academicaffair/dutyLeave/interfaces";
import CustomWidthDialog from "../../Templates/CustomWidthDialog";
import React, { useEffect, useState } from "react";
import { IconTargetArrow,IconFile } from "@tabler/icons-react";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { downloadAppliedDutyLeave, getAppliedDutyLeavesForDutyLeave } from "@/app/actions/academicActions/DutyLeave";
import TableForAppliedDutyLeaves from "./TableForAppliedDutyLeaves";
import { Link, Stack, Typography } from "@mui/material";
interface Props{ handleAllowApply:(allowance: string) => void;reloadSaved:boolean;}
const Application:React.FC<Props>=({handleAllowApply,reloadSaved})=>{
  const [appliedDutyLeaves,setAppliedDutyLeaves]=useState<AppliedDutyLeave[]>([]);
  const [openDialogForObjectives,setOpenDialogForObjectives]=useState<boolean>(false);
  const [openDialogForDocuments,setOpenDialogForDocuments]=useState<boolean>(false);
  const [objectives,setObjectives]=useState<string>("");
  const [fileNames,setFileNames]=useState<string>("");
  const [loading,setLoading]=useState<boolean>(true);
  const { data: session } = useSession();

  const getAppliedDutyLeaves=async()=>{
    const response = await getAppliedDutyLeavesForDutyLeave();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    setAppliedDutyLeaves(parsedData);
  }
  useEffect(()=>{
    try{
    getAppliedDutyLeaves();}
    catch(error){}
    finally{
      setLoading(false);
    }
  },[reloadSaved]);
  useEffect(()=>{
    if(appliedDutyLeaves.length>0 && appliedDutyLeaves[appliedDutyLeaves.length-1].approvalStatus==="Pending"){
      handleAllowApply("dontallow");
    }
    else if(!loading){
      handleAllowApply("allow");
    }
  },[appliedDutyLeaves]);
  const handleObjectives=(row:AppliedDutyLeave)=>{
    if(row.objectives!==""&&row.objectives!==null)
    {setObjectives(row.objectives);}
    setOpenDialogForObjectives(true);
  }
  const handleAttachments=(row:AppliedDutyLeave)=>{
    if(row.attachment!==""&&row.attachment!==null){
      setFileNames(row.attachment);
    }
    setOpenDialogForDocuments(true);
  }
  const handleFileDownload=async(fileName:string)=>{
    window.open(`https://files.lpu.in/umsweb/PhdScholarDutyLeave/${fileName}`, '_blank', 'noopener,noreferrer');
  }
  return(
    <div>
      {appliedDutyLeaves.length>0 && <TableForAppliedDutyLeaves tileViewLimit={"1330px"} data={appliedDutyLeaves} handleObjectives={handleObjectives} handleDocument={handleAttachments}/>}
      <CustomWidthDialog icon={<IconTargetArrow width={25} height={25}/>} open={openDialogForObjectives} title="Research Objectives that are intended to accomplish during Duty Leave Duration" maxWidth="lg" closeDialog={setOpenDialogForObjectives}>
        <Stack spacing={1}>
          {objectives!==""?objectives.split(",").map((item,index)=>{
            return <div key={index}>
              <Typography variant="h6">{index+1})&nbsp;{item}</Typography>
            </div>
          }):
          <Typography variant="h6">Objectives are not available</Typography>
          }
        </Stack>
      </CustomWidthDialog>
      <CustomWidthDialog icon={<IconFile width={25} height={25}/>} open={openDialogForDocuments} title="Supporting Documents" maxWidth="lg" closeDialog={setOpenDialogForDocuments}>
        <Stack>
          {fileNames!==""?fileNames.split(",").map((item,index)=>{
              return <div key={index}>
                <Link component="button" onClick={(e) => {handleFileDownload(item)}}>{item}</Link>
              </div>
            }):
            <Typography variant="h6">files are not available</Typography>
          }
        </Stack>
      </CustomWidthDialog>
    </div>
  )
}
export default Application;