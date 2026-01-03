"use client"
import { SanctionedDutyLeavesPVR } from "@/app/api/interfaces/academicaffair/dutyLeave/interfaces";
import CustomWidthDialog from "../../Templates/CustomWidthDialog";
import React, { useEffect, useState } from "react";
import { IconFile } from "@tabler/icons-react";
import UploadPVRForm from "./UploadPVRForm";
import TableForUploadPVR from "./TableForUploadPVR";
import { useSession } from "next-auth/react";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { getSanctionedDutyLeavesForDutyLeavePVR } from "@/app/actions/academicActions/DutyLeave";
import { Link, Stack, Typography } from "@mui/material";
interface Props{ }
const UploadPVR:React.FC<Props>=({})=>{
  const [sanctionedLeaves,setSanctionedLeaves]=useState<SanctionedDutyLeavesPVR[]>([]);
  const [selectedLeave,setSelectedLeave]=useState<SanctionedDutyLeavesPVR>({} as SanctionedDutyLeavesPVR);
  const [uploadDialog,setUploadDialog]=useState<boolean>(false);
  const [attachmentsDialog,setAttachmentsDialog]=useState<boolean>(false);
  const [fileNames,setFileNames]=useState<string>("");
  const { data: session } = useSession();
  const getSanctionedLeaves=async()=>{
    const response = await getSanctionedDutyLeavesForDutyLeavePVR();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    setSanctionedLeaves(parsedData);
  }
  useEffect(()=>{
    getSanctionedLeaves();
  },[]);
  const handleUpload=(row:SanctionedDutyLeavesPVR)=>{
    setSelectedLeave(row);
    setUploadDialog(true);
  }
  const handleAttachments=(row:SanctionedDutyLeavesPVR)=>{
    if(row.attachment!==""&&row.attachment!==null){
      setFileNames(row.attachment);
    }
    setAttachmentsDialog(true);
  }
  const handleFileDownload=(fileName:string)=>{
    window.open(`https://files.lpu.in/umsweb/PhdScholarDutyLeave/${fileName}`, '_blank', 'noopener,noreferrer');
  }
return(
    <div>
      {sanctionedLeaves.length>0 && <TableForUploadPVR tileViewLimit={"970px"} data={sanctionedLeaves} uploadPVR={handleUpload} handleDocument={handleAttachments}/>}
      <CustomWidthDialog maxWidth={"sm"} open={uploadDialog} icon={<IconFile width={25} height={25}/>} title="Upload PVR Report" closeDialog={setUploadDialog}>
        <UploadPVRForm leave={selectedLeave} parentDialog={setUploadDialog}/>
      </CustomWidthDialog>
      <CustomWidthDialog maxWidth={"sm"} open={attachmentsDialog} icon={<IconFile width={25} height={25}/>} title="Supporting Documents" closeDialog={setAttachmentsDialog}>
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
export default UploadPVR;