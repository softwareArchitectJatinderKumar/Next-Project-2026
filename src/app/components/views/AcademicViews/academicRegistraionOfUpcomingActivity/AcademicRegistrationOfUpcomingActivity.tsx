"use client";

import { IconNotes } from "@tabler/icons-react";
import CardContainer from "../Templates/CardContainer";
import CollapsibleList from "../Templates/CollapsibleList";
import { EligibleInterface, PhdScholarActivityDetailsInterface ,UpcomingActivityInterface } from "@/app/api/interfaces/academicaffair/academicRegistraionOfUpcomingActivity/interface";
import { useEffect, useState } from "react";
import { EligibleData, PhdScholarActivityDetailsdata, UpcomingActivityData } from "./demoData";
import { Avatar, Box, Button, Card, CardContent, Checkbox, FormHelperText, MenuItem, Select, Stack, Tooltip, Typography, Zoom } from "@mui/material";
import SupervisorDetail from "./SupervisorDetail";
import CustomWidthDialog from "../Templates/CustomWidthDialog";
import React from "react";
interface Props{
  showSupervisorDetails?:boolean;
}
const AcademicRegistrationOfUpcomingActivity:React.FC<Props> = ({showSupervisorDetails=true})=>{
  const [student, setStudent] = useState<PhdScholarActivityDetailsInterface>();
  const [activity, setActivity] = useState<UpcomingActivityInterface>();
  const [eligible, setEligible] = useState<EligibleInterface[]>([]);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>('');
  const [fileUploadButtonColor, setFileUploadButtonColor] = useState<boolean>(false);

  useEffect(() => { setStudent(PhdScholarActivityDetailsdata[0]); }, []);
  useEffect(() => { setActivity(UpcomingActivityData[0]); }, []);
  useEffect(() => { setEligible(EligibleData); }, []);
  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (file) {
      setFileUploadButtonColor(true);
      setFileName(file.name);
    } else {
      setFileUploadButtonColor(false);
      setFileName('');
    }
  };
  const handleSubmit = () => {
  setFileName(""); 
};
  return (
    <CardContainer>
      <CollapsibleList timeout={8000} showIndex listItems={[{
        heading: "Note :", headingIcon: <IconNotes />,
        text: [
          " The Term Registration is mandatory for all Phd Scholars.",
          " Every Scholar has to register for the Term Registration interface, at the start of Term.",
          " Without Term registration scholar wouldn't be able to do any of the due activity ( SAS, ETP, Annual, Pre Submission,Final Submission )",
        ]
      }]} />
      {showSupervisorDetails && <Card sx={{ mt: 3, p: 3, borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" fontWeight="bold" textAlign="center" mt={1} mb={4}>Phd Scholar Activity Details</Typography>
          <Stack direction={{ xs: "column", md: "row" }} spacing={4} alignItems={{ xs: "center", md: "flex-start" }}>
            <Box display="flex" flexDirection="column" alignItems="center" minWidth={150} mb={{ xs: 2, md: 0 }}>
              <Avatar src={student?.studentProfile} alt="Student Profile" sx={{ width: 100, height: 100 }} />
              <Typography sx={{ mt: 2, fontWeight: "bold", fontSize: "1.2rem", textAlign: "center" }}>{student?.name}</Typography>
            </Box>
            <Box flex={1} width="100%">
              <Stack spacing={1}>
                <Box display="flex" flexWrap="wrap">
                  <Box flex={1} minWidth={200} display="flex"><Typography fontWeight="bold" mr={1}>VID :</Typography><Typography>{student?.VID}</Typography></Box>
                  <Box flex={1} minWidth={200} display="flex"><Typography fontWeight="bold" mr={1}>Status :</Typography><Typography>{student?.status}</Typography></Box>
                </Box>
                <Box display="flex" flexWrap="wrap">
                  <Box flex={1} minWidth={200} display="flex" flexWrap="wrap"><Typography fontWeight="bold" mr={1}>Program Name :</Typography><Typography sx={{ wordBreak: "break-word" }}>{student?.programName}</Typography></Box>
                  <Box flex={1} minWidth={200} display="flex"><Typography fontWeight="bold" mr={1}>Batch Year :</Typography><Typography>{student?.batchYear}</Typography></Box>
                </Box>
                <Box display="flex" flexWrap="wrap">
                  <Box flex={1} minWidth={200} display="flex"><Typography fontWeight="bold" mr={1}>Contact No :</Typography><Typography>{student?.contactNo}</Typography></Box>
                  <Box flex={1} minWidth={200} display="flex" flexWrap="wrap"><Typography fontWeight="bold" mr={1}>Email :</Typography><Typography sx={{ wordBreak: "break-word" }}>{student?.email}</Typography></Box>
                </Box>
                <Box display="flex" mt={1}>
                  <Typography fontWeight="bold" mr={1}>Address :</Typography>
                  <Typography>{student?.address}</Typography>
                </Box>
              </Stack>
            </Box>
          </Stack>
          <CustomWidthDialog open={openDialog} maxWidth={"lg"} title={"Supervisor Details"} children={<SupervisorDetail />} closeDialog={setOpenDialog} />
        </CardContent>
        <Box display="flex" justifyContent={{ xs: "center", sm: "center", md: "right" }} mt={2}>
          <Button variant="contained" onClick={() => setOpenDialog(true)}>Supervisor Details</Button>
        </Box>
      </Card>}
      <Stack mt={5}>
        <CardContainer>
          <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems="center" spacing={4}>
            <Stack flex={1} spacing={2}>
              <Typography variant="h5" fontWeight="bold" textAlign="center" mt={1} mb={2}>Registration is open</Typography>
              {eligible?.map((item, index) => (
                <Button key={index} variant="contained"
                  color={item.eligibleButton ? "success" : "error"}
                  sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", minWidth: { xs: "100%", sm: 200 }, px: 2 }}
                >
                  {item.eligblename}
                  <Checkbox checked={item.eligibleButton} sx={{ color: "white", "&.Mui-checked": { color: "white" }, p: 0 }} />
                </Button>
              ))}
            </Stack>
            <Stack flex={1} spacing={2}>
              <Typography variant="h5" fontWeight="bold" textAlign="center" mt={1} mb={2}>Ph.D Term Registration</Typography>
           {activity?.registrationdate == null ? (
           <Box display="flex" justifyContent="center" width="100%">
           <Typography fontWeight="bold" textAlign="center" color="error.main"> Registration is close</Typography>
          </Box>) : (
         <Stack direction="row" spacing={2} alignItems="center">
          <Typography >Registration Last Date:</Typography>
          <Typography>{activity?.registrationdate}</Typography>
         </Stack>
          )}
              <Typography>Upcoming Activity:</Typography>
              <Select size="small" value={activity?.UpcomingActivity ?? ""} onChange={(e) => setActivity({ UpcomingActivity: e.target.value })}
                sx={{ minWidth: { xs: "100%", sm: 200 } }}
              >
                <MenuItem value={activity?.UpcomingActivity}>{activity?.UpcomingActivity}</MenuItem>
              </Select>
              <Stack direction={{ xs: "column", sm: "column" }} spacing={2} alignItems="center" mt={2}>
               {activity?.registrationdate && <Tooltip slots={{ transition: Zoom }} title="Upload File" arrow placement="bottom">
                  <Button fullWidth sx={{ width: 150 }} variant="outlined" color={fileUploadButtonColor ? "primary" : "primary"} component="label">
                    Browse <input hidden type="file" accept=".pdf" onChange={handleFile} />
                  </Button>
                </Tooltip>}
                {fileName && <Typography variant="subtitle1" color="grey" display="flex" alignItems="center" gap="3px">{fileName}</Typography>}
               {fileName && <Button variant="contained" sx={{ width: 150 }} onClick={handleSubmit}>Submit</Button>}
              </Stack>
            </Stack>
          </Stack>
        </CardContainer>
      </Stack>
    </CardContainer>
  );
};
export default AcademicRegistrationOfUpcomingActivity;
