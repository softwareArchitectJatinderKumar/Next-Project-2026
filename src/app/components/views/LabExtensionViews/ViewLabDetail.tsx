"use client";
import {
  Box,
  Button,

  Grid,
  Stack,
  Tooltip,
  Typography,

  useTheme,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { useFormik } from "formik";
import { useSession } from "next-auth/react";
import {
  decryptDataforResponse,
  encryptData,
} from "@/app/api/services/auth/Encrptdecrpt";
import {
  ViewLabDetails,
} from "@/app/api/interfaces/academic/studentCohort/interface";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { getViewDetailsAction } from "@/app/actions/labextensionAction/GetHolidaysAction";
import { ProfileState } from "@/store/store";
import { useSelector } from "react-redux";
import DashboardCard from "../../shared/DashboardCard";
interface ViewLabProps {
    onClose: () => void;
    labAllotmentStatus: any;
  }
const ViewLabDetail: React.FC<ViewLabProps> = ({
    labAllotmentStatus,
    onClose,
  }) => {
  const [error, setError] = useState<string | null>(null);
  const { data: session } = useSession(); 
  const theme = useTheme();
  const isDataFetched = useRef(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [ViewDetails, setViewDetails] = useState<ViewLabDetails[]>([]);
  const profilee = useSelector((state: ProfileState) => state.profile) as {
    profileData: { registerationNumber: number }[];
  };
  useEffect(() => {
    if (labAllotmentStatus === undefined || labAllotmentStatus === null) return;
    isDataFetched.current = false; // Reset when selectedCohortId changes
    const fetchData = async () => {
      if (isDataFetched.current) return; // Prevent duplicate calls
      try {
        setLoading(true);
        const formfields = {
            RefNo:  labAllotmentStatus[0].Id ||  "",
          };
          const credentialsJson = JSON.stringify(formfields);
          if (!session || !session.user || !session.user.token) {
            throw new Error("Session or token is missing");
          }
          let splitValue = session.user.token.split("NEXT2121ANG");
          const { Data } = encryptData(credentialsJson, splitValue[1]);
        const response = await getViewDetailsAction(Data); 
        if (response.status === "success") {
          let apiData = response.ApiData;
          let splitValue = String(session?.user?.token).split("NEXT2121ANG");
          const decryptedData = decryptDataforResponse(apiData, splitValue[1]);
          const parsedData = JSON.parse(decryptedData);
          setViewDetails(parsedData.Result);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      } finally {
        setLoading(false);
        isDataFetched.current = true;
      }
    };

    fetchData();
  }, [session, labAllotmentStatus]); // Added selectedCohortId as a dependency
  const LabDetailItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <Stack direction="row" spacing={2}>
      <Box>
        <Typography variant="h6" mb="4px">
          {label}:
        </Typography>
      </Box>
      <Typography variant="subtitle2" color="textSecondary">
        {value}
      </Typography>
    </Stack>
  );
  return (
      <Grid container spacing={2} mt={3}>
           {ViewDetails &&
             ViewDetails.length > 0 && (
               // Check if holidays is not null and has items       
                 <DashboardCard title=""   subtitle=''>
                  
  <>
  <Typography  variant="h4"
                 sx={{
                   wordBreak: "break-word",
                   overflowWrap: "break-word",
                   whiteSpace: "normal",
                   color: "primary.main",
                 }} > Lab Request History</Typography>
  <Stack spacing={3} mt={5}>
  {Array.isArray(ViewDetails) && ViewDetails[0]?.LabDetails.map((status, index) => (
    <Stack
      direction="column"
      spacing={3}
      justifyContent="space-between"
      alignItems="flex-start"
      key={index}
    >
      <LabDetailItem label="Name" value={status.Name} />
      <LabDetailItem label="Division Name" value={status.DivisionName} />
      <LabDetailItem label="Lab Preference" value={status.LabPreference} />
      <LabDetailItem label="Student Purpose" value={status.StudentPurpose} />
      <LabDetailItem label="School Name" value={status.SchoolName || "-"} />
      <LabDetailItem label="Section" value={status.Section || "-"} />
      <Stack direction="row" spacing={2}>
        <Box>
          <Typography variant="h6" mb="4px">
            WorkDetail:
          </Typography>
        </Box>
        <Tooltip title={status.WorkDetail} arrow>
          <Typography variant="subtitle2" color="textSecondary"
            style={{ maxWidth: '500px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {status.WorkDetail}
          </Typography>
        </Tooltip>
      </Stack>
      <LabDetailItem label="ARC Action" value={status.ARCAction || "-"} />
      <Stack direction="row" spacing={2}>
        <Box>
          <Typography variant="h6" mb="4px">
          ARC Remarks:
          </Typography>
        </Box>
        <Tooltip title={status.ARCRemarks} arrow>
          <Typography variant="subtitle2" color="textSecondary"
            style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {status.ARCRemarks || "-"}
          </Typography>
        </Tooltip>
      </Stack>
            <LabDetailItem label="HOD Action" value={status.HODAction || "-"} />
            <Stack direction="row" spacing={2}>
        <Box>
          <Typography variant="h6" mb="4px">
          ARC Remarks:
          </Typography>
        </Box>
        <Tooltip title={status.ARCRemarks} arrow>
          <Typography variant="subtitle2" color="textSecondary"
            style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {status.ARCRemarks || "-"}
          </Typography>
        </Tooltip>
      </Stack>
      <LabDetailItem label="HOL Action" value={status.HOLAction || "-"} />
      <Stack direction="row" spacing={2}>
        <Box>
          <Typography variant="h6" mb="4px">
          HOL Remarks:
          </Typography>
        </Box>
        <Tooltip title={status.HOLRemarks} arrow>
          <Typography variant="subtitle2" color="textSecondary"
            style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {status.HOLRemarks || "-"}
          </Typography>
        </Tooltip>
      </Stack>
          </Stack>
  ))}
</Stack>

{/* Equipment */}

<Stack spacing={3} mt={5}>
  
  <Typography variant="h5">Equipment List  (Lab No { ViewDetails[0]?.Equipments[0].LabNo}) </Typography>
  {Array.isArray(ViewDetails) && ViewDetails[0]?.Equipments.map((Equipment, index) => (
    <Stack
      direction="column"
      spacing={3}
      justifyContent="space-between"
      alignItems="flex-start"
      key={index}
    >

<LabDetailItem label={`${index + 1}`} value={Equipment.Equipment} />
</Stack>
  ))}
</Stack>

{/* accompany vid */}

<Stack spacing={3} mt={5}>
  
  <Typography variant="h5">Accompany VID List</Typography>
  {Array.isArray(ViewDetails) && ViewDetails[0]?.Students.length > 0 ? (
    ViewDetails[0]?.Students.map((student, index) => (
      <Stack
      direction="column"
      spacing={3}
      justifyContent="space-between"
      alignItems="flex-start"
      key={index}
    >
      <LabDetailItem label="Verification Id " value={student.RegisterationNumber || "-"} />
      <LabDetailItem label="Name" value={student.Name} />
          </Stack>
  ))
) : (
  <Typography variant="subtitle2" color="textSecondary">
    No VID found in this
  </Typography>
)}
</Stack>

<Button autoFocus onClick={onClose} sx={{mt: 3}}>
            Close
          </Button>
  </>


</DashboardCard>
            
             )}
         </Grid>
  );
};
export default ViewLabDetail;
