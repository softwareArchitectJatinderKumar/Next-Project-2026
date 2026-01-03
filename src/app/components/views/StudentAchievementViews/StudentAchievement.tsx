import React, { useEffect, useState } from 'react';
import {
    Card, CardContent, Typography, Button, Grid, Box, Stack, Divider,
    useTheme
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import SportsKabaddiIcon from '@mui/icons-material/SportsKabaddi';
import EventIcon from '@mui/icons-material/Event';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import BusinessIcon from '@mui/icons-material/Business';
import VerifiedIcon from '@mui/icons-material/Verified';
import { useSession } from "next-auth/react";
import { decryptDataforResponse, encryptData } from "@/app/api/services/auth/Encrptdecrpt";
import { StudentParticipations } from '@/app/actions/StudentParticipationAction/StudentParticipationActions';
 
interface AchievementsInterface {
        scholarshipTypeParent: string;
        eventGameName: string;
        eventName: string;
        eventOrganiser: string;
        registrationNumber: string;
        studentName: string;
        eventVenue: string;
        eventDate: string;
        position: string;
        eventAffiliation: string;
        certificates: string;
        folder: string;
        pathh: string;
}
const AchievementCards = () => {
 const { data: session } = useSession();
 const theme = useTheme();
 const [achievements, setAchievements] = useState<AchievementsInterface[]>([]);

    const encryptedFetch = async (routeKey: string, method: string = "Post", body: any = {}) => {
        if (!session?.user?.token) {
            throw new Error("Token is undefined");
        }

        debugger;
        let splitValue = session.user.token.split("NEXT2121ANG");
        debugger;

        const payload = {
            routeKey,
            method,
            body,
            IsFormData: false,
            IsQueryString:false
        };
        const credentialsJson = JSON.stringify(payload);
    //    console.log('Payload is',JSON.stringify(payload));

        const { Data } = encryptData(credentialsJson, splitValue[1]); // encrypt


        const response = await StudentParticipations(Data);  
        if (response.status === "success") {
            const splitValue = String(session?.user?.token).split("NEXT2121ANG");
            const decryptedData = decryptDataforResponse(
                response.ApiData,
                splitValue[1]
            );
            const parsedData = JSON.parse(decryptedData);
                console.log("Participation Response", parsedData);
            return parsedData
        }
        else {
            return null;
        }

    };

      useEffect(() => {
         
            const fetchAllData = async () => {
                setAchievements(await encryptedFetch("academic.GetStudentParticipationResult", 'Post', {}));
            };
            if (session?.user?.token) {
            fetchAllData();
            }
        }, [session]);
        
    const downloadFileDirectly = (basePath: string, folder: string, filename: string) => {
        // Remove 'webftp/' from folder if needed
        const cleanedFolder = folder.replace(/^webftp\//, '');
        const fileUrl = `${basePath}${cleanedFolder}/${filename}`;

        const anchor = document.createElement('a');
        anchor.href = fileUrl;
        anchor.download = filename;
         anchor.target="_blank";
        anchor.style.display = 'none';
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
    };

    return (
        <Box p={3}>
            {/* <Typography variant="h5" gutterBottom>
                🏆 Student Achievements
            </Typography> */}

            <Grid container spacing={3}>
                {achievements && achievements.length > 0 ? (
                achievements?.map((item, index) => (
                    <Grid size={{ xs: 12, md: 6 }} key={index}>
                        <Card
                            sx={{
                                height: '100%',
                                borderRadius: 3,
                                boxShadow: 4,
                                transition: '0.3s',
                                '&:hover': { boxShadow: 6, transform: 'translateY(-3px)' },
                            }}
                        >
                            <CardContent>
                                <Typography variant="h6" fontWeight={600} gutterBottom>
                                    <EmojiEventsIcon sx={{ mr: 1, color: '#ffa726' }} />
                                    {item.eventName}
                                </Typography>

                                <Divider sx={{ mb: 2 }} />

                                <Stack spacing={1}>
                                    <Typography><SchoolIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> <strong>Student:</strong> {item.studentName}</Typography>
                                    <Typography><AssignmentIndIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> <strong>Reg. No:</strong> {item.registrationNumber}</Typography>
                                    <Typography><SportsKabaddiIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> <strong>Game:</strong> {item.eventGameName}</Typography>
                                    <Typography><LocationOnIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> <strong>Venue:</strong> {item.eventVenue}</Typography>
                                    <Typography><EventIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> <strong>Date:</strong> {item.eventDate}</Typography>
                                    <Typography><BusinessIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> <strong>Organiser:</strong> {item.eventOrganiser}</Typography>
                                    <Typography><VerifiedIcon sx={{ mr: 1, verticalAlign: 'middle' }} /> <strong>Affiliation:</strong> {item.eventAffiliation}</Typography>
                                    <Typography><EmojiEventsIcon sx={{ mr: 1, verticalAlign: 'middle', color: 'primary.main' }} /> <strong>Position:</strong> {item.position}</Typography>
                                </Stack>

                                {item.certificates && (
                                    <Box mt={3} textAlign="right">
                                        <Button
                                            variant="contained"
                                            color= "primary"
                                            startIcon={<DownloadIcon />}
                                            onClick={() =>
                                                downloadFileDirectly(
                                                    item.pathh,
                                                    item.folder,
                                                    item.certificates
                                                )
                                            }
                                        >
                                            Download Certificate
                                        </Button>
                                    </Box>
                                )}
                            </CardContent>
                        </Card>
                    </Grid>
                ))
    ) : (
      
      <Grid size={{ xs: 12, md: 6 }} >
        <Box
          sx={{
            p: 4,
            width:'100%',
            textAlign: 'center',
           // borderRadius: 3,
            boxShadow: 2,
            backgroundColor: '#fafafa',
            border: '1px dashed #ccc',
          }}
        >
          <Typography
            variant="h6"
            sx={{ color: 'text.secondary', fontWeight: 500 }}
          >
            No Records Found
          </Typography>
        </Box>
      </Grid>
    )}
  </Grid>
</Box>)
};

export default AchievementCards;
