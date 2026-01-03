"use client";
import {
  Box,
  Button,
  MenuItem,
  Select,
  Typography,
  Stack,
} from "@mui/material";
import React, { useEffect, useState, useRef } from "react";
import CardContainer from "../Templates/CardContainer";

import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import CollapsibleList from "../Templates/CollapsibleList";
import ConfirmationDialog from "../Templates/ConfirmationDialog";
import { IconClipboardCheck, IconDownload } from "@tabler/icons-react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { DownloadCertificate, getDetailsWithSession, getSessionData } from "@/app/actions/academicActions/valueAdded";
import { useSession } from "next-auth/react";
import { values } from "lodash";
import { ValueAddedStudentinterface, ValueAddedStudentSessionInterface } from "@/app/api/interfaces/academicaffair/valueAddedStudent/interfaces";


export default function ValueAddedStudent() {
  const { data: session } = useSession();
  const [selectedSession, setSelectedSession] = useState<string>("");
  const [getsession, setSession] = useState<ValueAddedStudentSessionInterface[]>([]);
  const [showInfo, setShowInfo] = useState<ValueAddedStudentinterface>();
  const [confirmation, setConfirmation] = React.useState<boolean>(false);
  const printRef = useRef<HTMLDivElement>(null);

  const getData = async () => {
    const response = await getSessionData();
    const splitValue = String(session?.user?.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    setSession(parsedData);
  };
  
  useEffect(() => {
    if (session) getData();
  }, [session]);

 
  const getdeatils = async () => {
    if (!selectedSession) return; 
    const response = await getDetailsWithSession({ sessionyear: selectedSession });
    const splitValue = String(session?.user.token).split("NEXT2121ANG");
    const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
    const parsedData = JSON.parse(decryptedData);
    if (Array.isArray(parsedData) && parsedData.length > 0) {
      const transformedData: ValueAddedStudentinterface = {
        certificateNo: parsedData[0].certificateNo || "",
        name: parsedData[0].name?.trim() || "",
        regNum: parsedData[0].regNum || "",
        course: parsedData.map(item => item.course),
        session: parsedData[0].session || "",
        startdate: parsedData[0].startdate || "",
        enddate: parsedData[0].enddate || "",
        rdlcReport: parsedData[0].rdlcReport || ""
      };
      setShowInfo(transformedData);
    } else {
      setShowInfo(undefined);
    }
  };
  
  useEffect(() => {
    if (session && selectedSession) {
      getdeatils();
    }
  }, [session, selectedSession]); 

 const handleDownloadPDF = async () => {
      if (!printRef.current) return;
    const canvas = await html2canvas(printRef.current, {
      scale: 2,
      useCORS: true,
    });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "pt", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("value_added_student_certificate.pdf");
};

  return (
    <CardContainer>
      <Box borderRadius={0}>
        <CollapsibleList 
          timeout={20000} 
          listItems={[{
            heading: "Note*", 
            text: [
              "A Value Added course imparts transferable and life skills such as language, personality development, sports, cultural or intellectual and software skills for holistic development and enhancing employability of students and better employability. This interface shows a student record of value added courses he or she has successfully completed till date.",
            ]
          }]}
        />

        <Box sx={{ p: 2, mt: 2 }}>
          <Stack  direction={{ xs: "column", sm: "row" }}justifyContent={{ sm: "space-between" }} alignItems={{ sm: "center" }}  spacing={2}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}  alignItems={{ xs: "flex-start", sm: "center" }}>
              <Typography>Academic Session:</Typography>
              <Select  size="small" value={selectedSession}  onChange={(e) => setSelectedSession(e.target.value)}  sx={{ minWidth: 150 }}>
                {getsession.map((item, index) => (
                  <MenuItem key={index} value={item.session}>
                    {item.session}
                  </MenuItem>
                ))}
              </Select>
            </Stack>
            <Stack  direction={{ xs: "column", sm: "row" }} spacing={2}  alignItems={{ xs: "stretch", sm: "center" }}>
              <Button variant="contained" color="primary" startIcon={<IconDownload size={18} /> }onClick={() => setConfirmation(true)}disabled={!showInfo} > Download </Button>
            </Stack>
          </Stack>
        </Box>
      </Box>
      
         {selectedSession && showInfo ? (
         <Box sx={{ width: "100%", overflowX: "auto" }}>
           <Box ref={printRef}sx={{ width: "920px",  minHeight: "1123px",bgcolor: "white", m: "auto", p: "50px", borderRadius: 0, }}>
             <Typography color="black"
               sx={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 300, fontSize: "20px", mb: "40px", }}>
               Certificate No:- {showInfo?.certificateNo}
             </Typography>
             <br />
             <br />
             <Stack direction="row" justifyContent="center" alignItems="center">
               <img src="/images/academics/lpulogo.png" alt="Logo" style={{ width: "280px", height: "auto" }}
               />
             </Stack>
             <br />
             <br />
             <br />
             <br />
             <Typography color="black" sx={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: "bold", fontSize: "26px", mb: "40px", textAlign: "center", }}>
               CERTIFICATE FOR VALUE ADDED COURSES
             </Typography>
             <br />
             <br />
             <Typography align="justify" color="black" sx={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 300, fontSize: "20px", mb: "40px", lineHeight: 1.5,}}>
               This is to certify that {showInfo.name} bearing Registration No.{" "}
               {showInfo.regNum} had participated in the&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
               values added course(s)
             </Typography>
             <Box sx={{ mt: 3, pl: 4 }}>
               {showInfo.course?.map((course, idx) => (
                 <Typography key={idx} color="black" sx={{  fontFamily: '"Times New Roman", Times, serif', fontWeight: 300, fontSize: "20px", mb: "25px", lineHeight: 1, }}>
                   •&nbsp;&nbsp;&nbsp;{course}
                 </Typography>
               ))}
             </Box>
             <br />
             <Typography align="justify" color="black"sx={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 300,  fontSize: "20px", mb: "64px", lineHeight: 1.5, }}>
               in the duration from {showInfo.startdate} to {showInfo.enddate}
             </Typography>
           </Box>
         </Box>
       ) : (
         <Box sx={{ p: 2, textAlign: "center" }}>
           <Typography>
                Please select an academic session to view certificate details
           </Typography>
         </Box>
       )}

      
      <ConfirmationDialog 
        icon={<IconClipboardCheck width={30}/>} 
        open={confirmation} 
        title="Selection Confirmation" 
        context={"Are You Sure You Wanted To Download This Certificate"}  
        decide={(confirmed) => {
          if (confirmed) {
            handleDownloadPDF();
          }
          setConfirmation(false);
        }}
      />
    </CardContainer>
  );
}