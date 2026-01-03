'use client'
import { BookedSlot } from "@/app/api/interfaces/academicaffair/supervisorSelection/interfaces";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getBookedSlots, uploadMeeting } from "@/app/actions/academicActions/SupervisorSelection";
import TableForBookedSlot from "./TableForBookedSlots";
import CustomWidthDialog from "../Templates/CustomWidthDialog";
import ConfirmationDialog from "../Templates/ConfirmationDialog";
import { useSelector } from "@/store/hooks";
import { ProfileState } from "@/store/store";
import CompletionPopUp from "../Templates/CompletionPopUp";
import { IconCircleCheck } from "@tabler/icons-react";
interface Props{}
const BookedSlots:React.FC<Props>=({})=>{
    const [bookedSlots,setBookedSlots]=useState<BookedSlot[]>([]);
    const [dialog,setDialog]=useState<boolean>(false);
    const [error,setError]=useState<string>("");
    const [confirmation,setConfirmation]=useState<boolean>(false);
    const [fileUpload,setFileUpload]=useState<File | null>(null);
    const [selectedSlot,setSelectedSlot]=useState<BookedSlot>({} as BookedSlot);
    const [completion,setCompletion]=useState<boolean>(false);
    const { data: session } = useSession();
    const profilee = useSelector((state: ProfileState) => state.profile) as { profileData: { registerationNumber: number, programName: string, studentSection: string, snap: string, name: string, studentEmail: any,batchYear: number }[] };
    const getDisciplinesData=async()=>{
        const response = await getBookedSlots();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setBookedSlots(parsedData);
        }
    useEffect(()=>{
        getDisciplinesData();  
    },[]);
    const handleUpload=(row:BookedSlot)=>{
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = '.pdf,application/pdf';
        
        fileInput.onchange = (event) => {
            const target = event.target as HTMLInputElement;
            const file = target.files?.[0];

            if (!file) {
            return;
            }

            if (file.type !== 'application/pdf') {
                setDialog(true);
                setError('Please select a PDF file only.');
                return;
            }

            const maxSize = 2 * 1024 * 1024;
            if (file.size > maxSize) {
                setDialog(true);
                setError('File size must be less than 2MB.');
                return; 
            }
            setSelectedSlot(row);
            setFileUpload(file);
            setConfirmation(true);
        };
        fileInput.click();
    }
    const uploadFile=async(decision:boolean)=>{
        if(decision){
            const formfields={
                Id: selectedSlot.Id,
                FileName: profilee.profileData[0]?.registerationNumber+"_DutyLeave"
            }
            const totalNonFileData = {
                routeKey:"academic.MeetAttachment",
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
            if(fileUpload){
            formData.append("file",fileUpload);}
            const response = await uploadMeeting(formData);
            let apiData = response.ApiData;
            const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
            setCompletion(true);
            setTimeout(()=>{
                setCompletion(false);
            },1500);
            getDisciplinesData();
        }
        setFileUpload(null);
        setConfirmation(false);
    }
    const handleDownload=(uploadedFileName:string|null)=>{
        window.open(`http://172.19.2.52/umsweb/webftp/PhdScholarSupervisorMeetSchedule/${uploadedFileName}`, '_blank', 'noopener,noreferrer');
    }
    //const columns:Column[]=[{name:"Uid",width:"10%"},{name:"Supervisor",width:"10%"},{name:"Discipline",width:"10%"},{name:"SlotDate",width:"10%"},{name:"SlotTime",width:"10%"},{name:"Venue",width:"10%"},{name:"Category",width:"10%"},{name:"fileUpload",width:"10%",contentType:"button",ButtonForRow:{label:"Upload",onClick:handleUpload}},{name:"attachment",width:"10%",contentType:"button",ButtonForRow:{label:"Download",onClick:()=>{}}}];
    return(
        <div>
            {/*bookedSlots.length>0 && <TableComponent data={bookedSlots} columns={columns} tileViewLimit="1040px"/>*/}
            {bookedSlots.length>0 && <TableForBookedSlot data={bookedSlots} tileViewLimit="1040px" handleUpload={handleUpload} handleDownload={handleDownload}/>}
            <CustomWidthDialog maxWidth={"sm"} open={dialog} title="File Error" closeDialog={setDialog}>
                <h3>{error}</h3>
            </CustomWidthDialog>
            <ConfirmationDialog open={confirmation} title="Confirmation" context="Do you want to Upload the choosen file" decide={uploadFile}/>
            <CompletionPopUp maxWidth={"sm"} open={completion}>
                <div><IconCircleCheck size={200} color='green'/></div>
            </CompletionPopUp>
        </div>
    )
}
export default BookedSlots;