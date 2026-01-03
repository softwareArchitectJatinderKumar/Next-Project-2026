"use client"
import { BookChapterForPreThesis } from "@/app/api/interfaces/academicaffair/prethesis/interfaces";
import TableForBookChapterForPreThesis from "./TableForBookChapterForPreThesis";
import CompletionPopUp from "../Templates/CompletionPopUp";
import { IconCircleCheck } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { getBookChaptersForPrethesis, saveBookChaptersForPrethesis } from "@/app/actions/academicActions/Prethesis";
interface Props{
    getActivities:() => void;
    finalSubmit:boolean;
}
const BookChapters:React.FC<Props>=({finalSubmit,getActivities})=>{
    const [completionPopUp,setCompletionPopUp]=useState<boolean>(false);
    const [rows,setRows]=useState<BookChapterForPreThesis[]>([]);
    const { data: session } = useSession();
    const getRows=async()=>{
        const response = await getBookChaptersForPrethesis();
        const splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
        const parsedData = JSON.parse(decryptedData);
        setRows(parsedData.filter((item:BookChapterForPreThesis)=>{
            if(item.bookStatus==="1"){
                return item;
            }
            else if(!finalSubmit){
                return item;
            }
        }));
    }
    useEffect(()=>{
        getRows();
    },[finalSubmit]);
    const handleSave=async(items:BookChapterForPreThesis[])=>{
        let xmlString:string="<NewDataSet>";
        for (let i = 0; i < items.length; i++) {
        if(items[i].bookStatus==="1"){
        xmlString+="<Table1><Id>"+items[i].id+"</Id><Type>"+items[i].dType+"</Type></Table1>";}
        }
        if(xmlString.length===12){
            xmlString="";
        }else{
        xmlString+="</NewDataSet>";
        }
        const formfields={routeKey:"academic.SaveBookDetails",
                                method:"Post",
                                body:
                                {
                                    Category:"Book",
                                    XMLExcel:xmlString
                                },
                                isFormData:false,
                                isQueryString:false
                            };
        let splitValue = String(session?.user?.token).split("NEXT2121ANG");
        const credentialsJson = JSON.stringify(formfields);
        const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await saveBookChaptersForPrethesis(Data);
        getActivities();
        setCompletionPopUp(true);
        setTimeout(() => {
            getRows();
            setCompletionPopUp(false);
        },1500);
    }
    return(
        <div>
            {rows.length>0 && <TableForBookChapterForPreThesis tileViewLimit="1005px" isFinalSubmit={finalSubmit} data={rows} handleSave={handleSave}/>}
            <CompletionPopUp maxWidth={"sm"} open={completionPopUp}>
                <div><IconCircleCheck size={200} color='green'/></div>
            </CompletionPopUp>
        </div>
    )
}
export default BookChapters;