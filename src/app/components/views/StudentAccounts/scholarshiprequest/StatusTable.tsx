import { Download, Downloading } from "@mui/icons-material";
import { Box, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress } from "@mui/material";
import { useState, useRef } from "react";
import { useSession } from "next-auth/react";
import { CommonGetAPIs } from "@/app/actions/StudentAccounts/studentrequest/commonGetAPIs";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import Loading from "@/app/loading";
import { ScholarshipRecord } from "./RequestStatus";

const StatusTable = ({ allStatus, registrationNumber }: { allStatus: ScholarshipRecord[] , registrationNumber: number }) => {
  const { data: session } = useSession();
  const [loadingRowIndex, setLoadingRowIndex] = useState<number | null>(null);
  const alreadyfetchFileDownloadStringRef = useRef(false);
  

  const fetchFileDownloadString = async ()=> {
    if (alreadyfetchFileDownloadStringRef.current) return;

    const formData = { VId: registrationNumber };

    try {
      if (!session?.user?.token) throw new Error("Session token is missing");
      const response = await CommonGetAPIs(formData, "GetScholarshipMidWayDocuments");
      const splitValue = String(session.user.token)?.split("NEXT2121ANG");
      if (!splitValue[1]) throw new Error("Invalid token format");
      const decryptedData = decryptDataforResponse(response?.ApiData, splitValue[1]);
      const parsedData = JSON.parse(decryptedData);
      alreadyfetchFileDownloadStringRef.current = true;
      return parsedData[0]?.PropertyValue;
    } catch (error) {
      console.error(error);
    }
  };

  const handleDownload = async (status: ScholarshipRecord, index: number) => {
    setLoadingRowIndex(index);
    try {
      const fileDocument = await fetchFileDownloadString();
      if (!fileDocument) throw new Error("File not found");

      const fileUrl = `https://files.lpu.in/${encodeURI(fileDocument)}/${encodeURIComponent(status.Certificate)}`;
      const response = await fetch(fileUrl);
      if (!response.ok) throw new Error("Failed to download file");

      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = status.Certificate;
      link.click();
      URL.revokeObjectURL(link.href);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingRowIndex(null);
    }
  };

  if (!allStatus) return <Loading />;

  return (
    <TableContainer component={Paper} sx={{ m:0,mt: 3 }}>
      <Table>
        <TableHead sx={{bgcolor:"primary.light"}}>
          <TableRow>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Ref No</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Game / Activity Name</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Event Name</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Event Organiser</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Event Venue</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Event Date</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Scholarship Type</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Availing External Scholarship ?</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Achievement Certificates</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Level 0 Action</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Expert Recommendation</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Recommendation By HOw</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Verification By Admissions</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Audit Action</TableCell>
            <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:.5}}>Approval Action</TableCell>
            <TableCell sx={{p:.5}}>Processing Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {allStatus.map((status, index) => (
            <TableRow key={index}>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.RequestId}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.EventGameName}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.EventName}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.EventOrganiser}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.EventVenue}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.EventDate}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.ScholarshipType}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.ScholarshipAppliedtoOtherAgency}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5,textAlign:"center"}}>
                <Chip
                  component="button"
                  // label={loadingRowIndex === index ? "Downloading..." : "Download"}
                  onClick={() => handleDownload(status, index)}
                  icon={loadingRowIndex === index ? <Downloading /> : <Download />}
                  color="success"
                  size="small"
                />
              </TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.RecommendationAction}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.ExpertStatus}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.FinalStatus}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.AdmnVerificationAction}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.ExtAuditVerificationAction}</TableCell>
              <TableCell sx={{borderRight:.5,borderColor:"grey.300",p:1,lineHeight:1.5}}>{status.HigherAuthorityAction}</TableCell>
              <TableCell sx={{p:1}}>{status.ProcessedStatus}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default StatusTable;
