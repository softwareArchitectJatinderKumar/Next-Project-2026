"use client";
import { Box, Grid, Tooltip, Typography } from "@mui/material";
import CardContainer from "../../Templates/CardContainer";
import { RecomandationStatusInterface, TeamMember } from "@/app/api/interfaces/academicaffair/studentRevenueIdea/interfaces";
import { getTeamberWithId } from "@/app/actions/academicActions/studentRevenueIdea";
import { decryptDataforResponse } from "@/app/api/services/auth/Encrptdecrpt";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
const StatusTable = ({ unStructured }: { unStructured: RecomandationStatusInterface }) => {
  const { data: session } = useSession();
    const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
      const fetchTeamMemberWithId = async (id: number) => {
      const response = await getTeamberWithId({ id });
      const splitValue = String(session?.user?.token).split("NEXT2121ANG");
      const decryptedData = decryptDataforResponse(response.ApiData, splitValue[1]);
      const parsedData: TeamMember[] = JSON.parse(decryptedData);
      setTeamMembers(parsedData);
  };
    useEffect(() => {
        if (unStructured.id) 
      fetchTeamMemberWithId(unStructured.id);
    },[unStructured.id , unStructured.teamMembers]);
    const [isHover , setHover]= useState(false);
  return (
    <CardContainer colour="primary.light" elevation={0}>
      <Grid container spacing={3}>
        <Grid size={{ lg:2, md:4, sm:6, xs:12}}>
          <Typography variant="h6" mb={1}>HOS Approval</Typography>
          <Typography variant="subtitle1" color="textSecondary">{unStructured.hosApproval}</Typography>
        </Grid>
         <Grid size={{ lg:2, md:4, sm:6, xs:12}}>
            <Typography variant="h6" mb={1}>HOS Remarks</Typography>
           <Typography variant="subtitle1" color="textSecondary">{unStructured?.hosRemarks ? unStructured.hosRemarks : "NA"}
       </Typography>
          </Grid>
        <Grid size={{ lg:4, md:4, sm:6, xs:12}}>
             <Tooltip title="Block 29 (Room no 404)">
          <Typography variant="h6" mb={1}>Academic Affairs Approval</Typography>
          </Tooltip>
          <Typography variant="subtitle1" color="textSecondary">{unStructured.cpdApproval}</Typography>
        </Grid>
          <Grid size={{lg:4, md:4, sm:6, xs:12 }}>
           <Tooltip title="Block 29 (Room no 404)">
  <Typography variant="h6" mb={1} sx={{ cursor: "pointer" }}>
    Academic Affairs Remarks
  </Typography>
</Tooltip>
            <Typography variant="subtitle1" color="textSecondary">{unStructured.cpdRemarks ? unStructured.cpdRemarks : "NA"}</Typography>
          </Grid>
           <CardContainer colour="primary.light" elevation={0}>
              <Grid container spacing={3}>
        <Grid size={{ lg: 4, md: 4, sm: 6, xs: 12 }}>
          <Typography variant="h6" mb={1}>Model Category</Typography>
          <Typography variant="subtitle1" color="textSecondary">
            {unStructured.natureOfIdea}
          </Typography>
        </Grid>
        <Grid size={{ lg: 4, md: 4, sm: 6, xs: 12 }}>
          <Typography variant="h6" mb={1}>Mode</Typography>
          <Typography variant="subtitle1" color="textSecondary">
            {unStructured.mode}
          </Typography>
        </Grid>
        <Grid size={{ lg: 4, md: 4, sm: 6, xs: 12 }}>
          <Typography variant="h6" mb={1}>Process</Typography>
          <Typography variant="subtitle1" color="textSecondary">
            {unStructured.process}
          </Typography>
        </Grid>
        {unStructured.mentorDetails && unStructured.mentorDetails.length > 0 && (
       <Grid size={{ lg: 4, md: 4, sm: 6, xs: 12 }}>
        <Typography variant="h6" mb={1}>Action</Typography>
        <Typography variant="subtitle1" color="textSecondary">
        {teamMembers && teamMembers.length > 0 ? "Partnership" : "Individual"}
        </Typography>
       </Grid>
    )}
        {unStructured.mentorDetails && unStructured.mentorDetails.length > 0 && (
          <Grid size={{ lg: 4, md: 4, sm: 6, xs: 12 }}>
            <Typography variant="h6" mb={1}>
              Mentor Detail
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              {unStructured.mentorDetails}
            </Typography>
          </Grid>
        )}
        {unStructured.externalAgency && unStructured.externalAgency.length > 0 && (
          <Grid size={{ lg: 4, md: 4, sm: 6, xs: 12 }}>
            <Typography variant="h6" mb={1}>
              Name Of External Agency
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              {unStructured.externalAgency}
            </Typography>
          </Grid>
        )}
        {unStructured.expectedRevenueMilestones && (
          <Grid size={{ lg: 4, md: 4, sm: 6, xs: 12 }}>
            <Typography variant="h6" mb={1}>
              Revenue
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              ₹{unStructured.expectedRevenueMilestones}
            </Typography>
          </Grid>
        )}
        {unStructured.attachment && (
          <Grid size={{ lg: 4, md: 4, sm: 6, xs: 12 }}>
            <Typography variant="h6" mb={1}>
              Attachment
            </Typography>
            <Typography variant="subtitle1" color="textSecondary">
              {unStructured.attachment}
            </Typography>
          </Grid>
        )}
        <Grid size={12}>
          {teamMembers.length > 0 ? (
            <Grid size={{ lg: 12, md: 12, sm: 12, xs: 12 }}>
              <Typography variant="h6" mb={1}>
                Team Members
              </Typography>
              <Box display="flex" flexWrap="wrap" gap={2}>
                {teamMembers.map((member, index) => (
                  <Box
                    key={index}
                    sx={{ p: 1, minWidth: "200px", flex: "1 1 auto" }}
                  >
                    <Typography variant="subtitle1" color="textPrimary">
                      {member.studentName} (VID: {member.team})
                    </Typography>
                    <Typography variant="subtitle2" color="textSecondary">
                      {member.memberWorking}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>
          ) : (
            <Typography variant="subtitle1" color="textSecondary">
              No team members available.
            </Typography>
          )}
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h6" mb={1}>
            Description
          </Typography>
          <Typography
            variant="subtitle1"
            color="textSecondary"
            sx={{ whiteSpace: "normal", wordBreak: "break-word" }}
          >
            {unStructured.ideaDetails}
          </Typography>
        </Grid>
      </Grid>
          </CardContainer>
      </Grid>
    </CardContainer>
  );
};
export default StatusTable;