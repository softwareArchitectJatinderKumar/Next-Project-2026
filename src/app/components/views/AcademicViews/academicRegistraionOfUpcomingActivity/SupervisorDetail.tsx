"use client"
import { Card, CardContent, Typography, Stack, Box, Avatar } from "@mui/material";
import { useState, useEffect } from "react";
import { PhdScholarActivityDetailsdata } from "./demoData";
import { CoSupervisorDetailsInterface, SupervisorDetailsInterface } from "@/app/api/interfaces/academicaffair/academicRegistraionOfUpcomingActivity/interface";
const SupervisorDetail = ()=>{
    const [supervisor, setSupervisor] = useState<SupervisorDetailsInterface>();
    const [cosupervisor, setCoSupervisor] = useState<CoSupervisorDetailsInterface>();
  useEffect(() => {
    setSupervisor(PhdScholarActivityDetailsdata[0].supervisor);
    setCoSupervisor(PhdScholarActivityDetailsdata[0].coSupervisor);
  }, []);
    return (
      <>
       <Card sx={{ p: 3, boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h5" fontWeight="bold"  textAlign="center" mt={1} mb={4} mr={1}>Supervisor Details</Typography>
        <Stack  direction={{ xs: "column", md: "row" }}  spacing={4}  alignItems={{ xs: "center", md: "flex-start" }}>
          {/* Profile Section */}
          <Box display="flex" flexDirection="column" alignItems="center" minWidth={150} mb={{ xs: 2, md: 0 }}>
            <Avatar src={supervisor?.supervisorProfile} alt="supervisor Profile" sx={{ width: 100, height: 100 }}/>
          </Box>

          {/* Details Section */}
          <Box flex={1} width="100%">
            <Box display="flex" flexWrap="wrap" mt={1} >
           <Box flex={1} minWidth={200} display="flex" flexWrap="wrap" >
              <Typography fontWeight="bold" mr={1}>Supervisor Name :</Typography>
              <Typography sx={{ wordBreak: "break-word"}}>{supervisor?.supervisorName}</Typography>
            </Box>
           <Box flex={1} minWidth={200} display="flex" flexWrap="wrap" >
              <Typography fontWeight="bold" mr={1}>University :</Typography>
              <Typography sx={{ wordBreak: "break-word"}}>{supervisor?.university}</Typography>
            </Box>
            </Box>
            <Box display="flex" flexWrap="wrap" mt={1} >
              <Box flex={1} minWidth={200} display="flex" flexWrap="wrap" >
                <Typography fontWeight="bold" mr={1}>Supervisor Mobile :</Typography>
                <Typography sx={{ wordBreak: "break-word"}}>{supervisor?.supervisorMobile}</Typography>
              </Box>
             <Box flex={1} minWidth={200} display="flex" flexWrap="wrap" >
                <Typography fontWeight="bold" mr={1}>Supervisor Email :</Typography>
                <Typography sx={{ wordBreak: "break-word"}}>{supervisor?.supervisorEmail}</Typography>
              </Box>
            </Box>
          </Box>
        </Stack>
      </CardContent>
    </Card>
    <Card sx={{ p: 3, boxShadow: 3, mt:3 }}>
      <CardContent>
        <Typography variant="h5" fontWeight="bold"  textAlign="center" mt={1} mb={4} mr={1}>Co-Supervisor Details</Typography>
        <Stack  direction={{ xs: "column", md: "row" }}  spacing={4}  alignItems={{ xs: "center", md: "flex-start" }}>
          {/* Profile Section */}
          <Box display="flex" flexDirection="column" alignItems="center" minWidth={150} mb={{ xs: 2, md: 0 }}>
            <Avatar src={cosupervisor?.coSupervisorProfile} alt="supervisor Profile" sx={{ width: 100, height: 100 }}/>
          </Box>
          {/* Details Section */}
          <Box flex={1} width="100%">
            <Box display="flex" flexWrap="wrap" mt={1} >
           <Box flex={1} minWidth={200} display="flex" flexWrap="wrap" >
              <Typography fontWeight="bold" mr={1}>Co-Supervisor Name :</Typography>
              <Typography sx={{ wordBreak: "break-word"}}>{cosupervisor?.coSupervisorName}</Typography>
            </Box>
           <Box flex={1} minWidth={200} display="flex" flexWrap="wrap" >
              <Typography fontWeight="bold" mr={1}>University :</Typography>
              <Typography sx={{ wordBreak: "break-word"}}>{cosupervisor?.coSupervisorUniversity}</Typography>
            </Box>
            </Box>
            <Box display="flex" flexWrap="wrap" mt={1} >
              <Box flex={1} minWidth={200} display="flex" flexWrap="wrap" >
                <Typography fontWeight="bold" mr={1}>Co-Supervisor Mobile :</Typography>
                <Typography sx={{ wordBreak: "break-word"}}>{cosupervisor?.coSupervisorMobile}</Typography>
              </Box>
             <Box flex={1} minWidth={200} display="flex" flexWrap="wrap" >
                <Typography fontWeight="bold" mr={1}>Co-Supervisor Email :</Typography>
                <Typography sx={{ wordBreak: "break-word"}}>{cosupervisor?.coSupervisorEmail}</Typography>
              </Box>
            </Box>
          </Box>
        </Stack>
      </CardContent>
    </Card>
    </>
    )
}
export default SupervisorDetail;